<script setup>
import { ref, watch } from 'vue'
import { useCourseStore } from '../stores/courses'
import { useEnrollmentStore } from '../stores/enrollments'
import { useNotifyStore } from '../stores/notify'
import StateMessage from './StateMessage.vue'

const props = defineProps({ selectedCourse: { type: String, default: '' } })
const courseStore = useCourseStore()
const enrollmentStore = useEnrollmentStore()
const notify = useNotifyStore()

const courseId = ref(props.selectedCourse)

// Keep in sync when a new enrollment is made for another course.
watch(() => props.selectedCourse, (value) => {
  if (value) courseId.value = value
})
watch(courseId, (value) => enrollmentStore.fetchRoster(value), { immediate: true })

async function remove(enrollment) {
  if (!window.confirm(`Remove ${enrollment.student.name} from this course?`)) return
  try {
    const data = await enrollmentStore.unenroll(enrollment._id, courseId.value)
    notify.success(data.message)
  } catch (e) {
    notify.error(e.message)
  }
}
</script>

<template>
  <section class="card" aria-labelledby="roster-heading">
    <h2 id="roster-heading">Course Roster</h2>
    <div class="field">
      <label for="rosterCourse">Select a course</label>
      <select id="rosterCourse" v-model="courseId">
        <option value="">Choose a course&hellip;</option>
        <option v-for="c in courseStore.courses" :key="c._id" :value="c._id">{{ c.courseId }} &ndash; {{ c.name }}</option>
      </select>
    </div>

    <p v-if="!courseId" class="state">Select a course to see its enrolled students.</p>
    <StateMessage v-else :loading="enrollmentStore.loading" :error="enrollmentStore.error" :empty="!enrollmentStore.roster.length" empty-text="No students are enrolled in this course yet.">
      <p class="hint">{{ enrollmentStore.roster.length }} student(s) enrolled</p>
      <div class="table-wrap">
        <table>
          <caption class="sr-only">Enrolled students</caption>
          <thead><tr><th scope="col">Name</th><th scope="col">ID</th><th scope="col">Phone</th><th scope="col">ZIP</th><th scope="col">Action</th></tr></thead>
          <tbody>
            <tr v-for="e in enrollmentStore.roster" :key="e._id">
              <td>{{ e.student.name }}</td>
              <td>{{ e.student.studentId }}</td>
              <td>{{ e.student.phone }}</td>
              <td>{{ e.student.zip }}</td>
              <td><button type="button" class="danger" :aria-label="`Remove ${e.student.name} from course`" @click="remove(e)">Remove</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </StateMessage>
  </section>
</template>

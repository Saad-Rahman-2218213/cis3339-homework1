<script setup>
import { ref } from 'vue'
import { useStudentStore } from '../stores/students'
import { useCourseStore } from '../stores/courses'
import { useEnrollmentStore } from '../stores/enrollments'
import { useNotifyStore } from '../stores/notify'

const emit = defineEmits(['enrolled'])
const studentStore = useStudentStore()
const courseStore = useCourseStore()
const enrollmentStore = useEnrollmentStore()
const notify = useNotifyStore()

const studentId = ref('')
const courseId = ref('')
const error = ref('')
const saving = ref(false)

async function submit() {
  error.value = ''
  if (!studentId.value || !courseId.value) {
    error.value = 'Please select both a student and a course.'
    return
  }
  saving.value = true
  try {
    const data = await enrollmentStore.enroll(studentId.value, courseId.value)
    notify.success(data.message)
    emit('enrolled', courseId.value)
    studentId.value = ''
  } catch (e) {
    notify.error(e.message)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="card" aria-labelledby="enroll-heading">
    <h2 id="enroll-heading">Enroll a Student</h2>
    <form class="grid-form" novalidate @submit.prevent="submit">
      <div class="field">
        <label for="enrollStudent">Student</label>
        <select id="enrollStudent" v-model="studentId">
          <option value="" disabled>Select a student</option>
          <option v-for="s in studentStore.students" :key="s._id" :value="s._id">{{ s.name }} ({{ s.studentId }})</option>
        </select>
      </div>
      <div class="field">
        <label for="enrollCourse">Course</label>
        <select id="enrollCourse" v-model="courseId">
          <option value="" disabled>Select a course</option>
          <option v-for="c in courseStore.courses" :key="c._id" :value="c._id">{{ c.courseId }} &ndash; {{ c.name }}</option>
        </select>
      </div>
      <p v-if="error" class="field-error full-row" role="alert">{{ error }}</p>
      <p v-if="!studentStore.students.length || !courseStore.courses.length" class="hint full-row">
        Add at least one student and one course before enrolling.
      </p>
      <div class="form-actions">
        <button type="submit" :disabled="saving">{{ saving ? 'Enrolling…' : 'Enroll' }}</button>
      </div>
    </form>
  </section>
</template>

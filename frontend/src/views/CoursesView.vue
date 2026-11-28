<script setup>
import { onMounted } from 'vue'
import { useCourseStore } from '../stores/courses'
import { useNotifyStore } from '../stores/notify'
import CourseForm from '../components/CourseForm.vue'
import CourseTable from '../components/CourseTable.vue'
import StateMessage from '../components/StateMessage.vue'

const store = useCourseStore()
const notify = useNotifyStore()

onMounted(() => store.fetchCourses())

async function remove(course) {
  if (!window.confirm(`Delete course ${course.courseId}? Its enrollments will also be removed.`)) return
  try {
    const data = await store.deleteCourse(course._id)
    notify.success(data.message)
  } catch (e) {
    notify.error(e.message)
  }
}
</script>

<template>
  <h1>Courses</h1>
  <CourseForm />
  <section class="card" aria-labelledby="courses-heading">
    <h2 id="courses-heading">All Courses</h2>
    <StateMessage :loading="store.loading" :error="store.error" :empty="!store.courses.length" empty-text="No courses yet. Add one above.">
      <CourseTable :courses="store.courses" @delete="remove" />
    </StateMessage>
  </section>
</template>

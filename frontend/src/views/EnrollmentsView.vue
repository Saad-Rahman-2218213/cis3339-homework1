<script setup>
import { onMounted, ref } from 'vue'
import { useStudentStore } from '../stores/students'
import { useCourseStore } from '../stores/courses'
import EnrollmentForm from '../components/EnrollmentForm.vue'
import EnrollmentRoster from '../components/EnrollmentRoster.vue'

const studentStore = useStudentStore()
const courseStore = useCourseStore()
const rosterCourse = ref('')

onMounted(() => {
  // Always load the full student list (no leftover search filter) for the dropdown.
  studentStore.fetchStudents('')
  courseStore.fetchCourses()
})
</script>

<template>
  <h1>Enrollments</h1>
  <p v-if="studentStore.error || courseStore.error" class="state state-error" role="alert">
    {{ studentStore.error || courseStore.error }}
  </p>
  <EnrollmentForm @enrolled="rosterCourse = $event" />
  <EnrollmentRoster :selected-course="rosterCourse" />
</template>

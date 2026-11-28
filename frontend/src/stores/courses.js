import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api } from '../api'

export const useCourseStore = defineStore('courses', () => {
  const courses = ref([])
  const loading = ref(false)
  const error = ref('')

  async function fetchCourses() {
    loading.value = true
    error.value = ''
    try {
      courses.value = await api('/courses')
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function addCourse(course) {
    const data = await api('/courses', { method: 'POST', body: course })
    await fetchCourses()
    return data
  }

  async function deleteCourse(id) {
    const data = await api(`/courses/${id}`, { method: 'DELETE' })
    await fetchCourses()
    return data
  }

  return { courses, loading, error, fetchCourses, addCourse, deleteCourse }
})

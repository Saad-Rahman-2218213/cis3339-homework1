import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api } from '../api'

export const useEnrollmentStore = defineStore('enrollments', () => {
  const roster = ref([])
  const loading = ref(false)
  const error = ref('')

  async function fetchRoster(courseId) {
    if (!courseId) {
      roster.value = []
      return
    }
    loading.value = true
    error.value = ''
    try {
      roster.value = await api(`/enrollments?course=${encodeURIComponent(courseId)}`)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function enroll(studentId, courseId) {
    const data = await api('/enrollments', { method: 'POST', body: { student: studentId, course: courseId } })
    await fetchRoster(courseId)
    return data
  }

  async function unenroll(enrollmentId, courseId) {
    const data = await api(`/enrollments/${enrollmentId}`, { method: 'DELETE' })
    await fetchRoster(courseId)
    return data
  }

  return { roster, loading, error, fetchRoster, enroll, unenroll }
})

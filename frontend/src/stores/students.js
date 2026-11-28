import { ref } from 'vue'
import { defineStore } from 'pinia'
import { api } from '../api'

export const useStudentStore = defineStore('students', () => {
  const students = ref([])
  const loading = ref(false)
  const error = ref('')
  const searchTerm = ref('')

  async function fetchStudents(term = searchTerm.value) {
    searchTerm.value = term.trim()
    loading.value = true
    error.value = ''
    try {
      const query = searchTerm.value ? `?name=${encodeURIComponent(searchTerm.value)}` : ''
      students.value = await api(`/students${query}`)
    } catch (e) {
      error.value = e.message
    } finally {
      loading.value = false
    }
  }

  async function addStudent(student) {
    const data = await api('/students', { method: 'POST', body: student })
    await fetchStudents()
    return data
  }

  async function deleteStudent(id) {
    const data = await api(`/students/${id}`, { method: 'DELETE' })
    await fetchStudents()
    return data
  }

  return { students, loading, error, searchTerm, fetchStudents, addStudent, deleteStudent }
})

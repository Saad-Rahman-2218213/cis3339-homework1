<script setup>
import { onMounted } from 'vue'
import { useStudentStore } from '../stores/students'
import { useNotifyStore } from '../stores/notify'
import StudentSearch from '../components/StudentSearch.vue'
import StudentForm from '../components/StudentForm.vue'
import StudentTable from '../components/StudentTable.vue'
import StateMessage from '../components/StateMessage.vue'

const store = useStudentStore()
const notify = useNotifyStore()

onMounted(() => store.fetchStudents())

async function remove(student) {
  if (!window.confirm(`Delete student ${student.name}? Their enrollments will also be removed.`)) return
  try {
    const data = await store.deleteStudent(student._id)
    notify.success(data.message)
  } catch (e) {
    notify.error(e.message)
  }
}
</script>

<template>
  <h1>Students</h1>
  <StudentSearch />
  <StudentForm />
  <section class="card" aria-labelledby="students-heading">
    <h2 id="students-heading">{{ store.searchTerm ? `Results for “${store.searchTerm}”` : 'All Students' }}</h2>
    <StateMessage :loading="store.loading" :error="store.error" :empty="!store.students.length"
      :empty-text="store.searchTerm ? 'No students match your search.' : 'No students yet. Add one above.'">
      <StudentTable :students="store.students" @delete="remove" />
    </StateMessage>
  </section>
</template>

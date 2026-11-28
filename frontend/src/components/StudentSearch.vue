<script setup>
import { ref } from 'vue'
import { useStudentStore } from '../stores/students'

const store = useStudentStore()
const term = ref(store.searchTerm)

function search() {
  store.fetchStudents(term.value)
}
function clear() {
  term.value = ''
  store.fetchStudents('')
}
</script>

<template>
  <section class="card" aria-labelledby="search-heading">
    <h2 id="search-heading">Search for a Student</h2>
    <form class="inline-form" @submit.prevent="search">
      <label for="studentName">Student name</label>
      <input id="studentName" v-model="term" type="search" placeholder="e.g. John" />
      <button type="submit">Search</button>
      <button type="button" class="secondary" @click="clear">Show all</button>
    </form>
  </section>
</template>

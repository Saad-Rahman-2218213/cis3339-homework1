<script setup>
const links = [
  { to: '/', label: 'Students' },
  { to: '/courses', label: 'Courses' },
  { to: '/enrollments', label: 'Enrollments' }
]
</script>

<template>
  <header class="site-header">
    <div class="container nav-inner">
      <span class="brand">Student Management</span>
      <nav aria-label="Main navigation">
        <RouterLink v-for="link in links" :key="link.to" :to="link.to">{{ link.label }}</RouterLink>
      </nav>
    </div>
  </header>
</template>

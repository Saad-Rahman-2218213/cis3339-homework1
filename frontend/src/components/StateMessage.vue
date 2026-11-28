<script setup>
// Shows loading / error / empty feedback; the default slot renders when there is data.
defineProps({
  loading: Boolean,
  error: { type: String, default: '' },
  empty: Boolean,
  emptyText: { type: String, default: 'Nothing to show yet.' }
})
</script>

<template>
  <p v-if="loading" class="state" role="status">Loading&hellip;</p>
  <p v-else-if="error" class="state state-error" role="alert">{{ error }}</p>
  <p v-else-if="empty" class="state">{{ emptyText }}</p>
  <slot v-else />
</template>

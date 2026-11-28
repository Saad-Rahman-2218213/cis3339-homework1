<script setup>
import { useNotifyStore } from '../stores/notify'

const notify = useNotifyStore()
</script>

<template>
  <div class="toast-region" aria-live="polite">
    <div v-if="notify.message" :class="['toast', notify.message.type]" :role="notify.message.type === 'error' ? 'alert' : 'status'">
      <span>{{ notify.message.text }}</span>
      <button type="button" class="toast-close" aria-label="Dismiss message" @click="notify.clear()">&times;</button>
    </div>
  </div>
</template>

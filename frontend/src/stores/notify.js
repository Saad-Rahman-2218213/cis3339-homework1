import { ref } from 'vue'
import { defineStore } from 'pinia'

// Global success / error messages shown by ToastMessage.
export const useNotifyStore = defineStore('notify', () => {
  const message = ref(null)
  let timer = null

  function show(type, text) {
    message.value = { type, text }
    clearTimeout(timer)
    timer = setTimeout(clear, 6000)
  }
  function clear() {
    message.value = null
  }
  const success = (text) => show('success', text)
  const error = (text) => show('error', text)

  return { message, success, error, clear }
})

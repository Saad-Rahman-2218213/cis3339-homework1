<script setup>
import { reactive, ref } from 'vue'
import { useStudentStore } from '../stores/students'
import { useNotifyStore } from '../stores/notify'

const store = useStudentStore()
const notify = useNotifyStore()

const form = reactive({ name: '', studentId: '', phone: '', zip: '' })
const errors = reactive({})
const saving = ref(false)

function validate() {
  Object.keys(errors).forEach((key) => delete errors[key])
  if (!form.name.trim()) errors.name = 'Name is required.'
  if (!form.studentId.trim()) errors.studentId = 'Student ID is required.'
  if (!form.phone.trim()) errors.phone = 'Phone number is required.'
  else if (!/^[\d\s().+-]{7,20}$/.test(form.phone.trim())) errors.phone = 'Enter a valid phone number, e.g. 555-1234.'
  if (!form.zip.trim()) errors.zip = 'ZIP code is required.'
  else if (!/^\d{5}(-\d{4})?$/.test(form.zip.trim())) errors.zip = 'ZIP code must be 5 digits.'
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) return
  saving.value = true
  try {
    const data = await store.addStudent({ ...form })
    notify.success(data.message)
    Object.assign(form, { name: '', studentId: '', phone: '', zip: '' })
  } catch (e) {
    notify.error(e.message)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="card" aria-labelledby="add-student-heading">
    <h2 id="add-student-heading">Add a Student</h2>
    <form class="grid-form" novalidate @submit.prevent="submit">
      <div class="field">
        <label for="addName">Name</label>
        <input id="addName" v-model="form.name" type="text" required :aria-invalid="!!errors.name" aria-describedby="addName-err" />
        <p v-if="errors.name" id="addName-err" class="field-error">{{ errors.name }}</p>
      </div>
      <div class="field">
        <label for="addId">Student ID</label>
        <input id="addId" v-model="form.studentId" type="text" inputmode="numeric" required :aria-invalid="!!errors.studentId" aria-describedby="addId-err" />
        <p v-if="errors.studentId" id="addId-err" class="field-error">{{ errors.studentId }}</p>
      </div>
      <div class="field">
        <label for="addPhone">Phone</label>
        <input id="addPhone" v-model="form.phone" type="tel" required :aria-invalid="!!errors.phone" aria-describedby="addPhone-err" />
        <p v-if="errors.phone" id="addPhone-err" class="field-error">{{ errors.phone }}</p>
      </div>
      <div class="field">
        <label for="addZip">ZIP code</label>
        <input id="addZip" v-model="form.zip" type="text" inputmode="numeric" required :aria-invalid="!!errors.zip" aria-describedby="addZip-err" />
        <p v-if="errors.zip" id="addZip-err" class="field-error">{{ errors.zip }}</p>
      </div>
      <div class="form-actions">
        <button type="submit" :disabled="saving">{{ saving ? 'Adding…' : 'Add Student' }}</button>
      </div>
    </form>
  </section>
</template>

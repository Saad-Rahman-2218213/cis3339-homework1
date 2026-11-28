<script setup>
import { reactive, ref } from 'vue'
import { useCourseStore } from '../stores/courses'
import { useNotifyStore } from '../stores/notify'

const store = useCourseStore()
const notify = useNotifyStore()

const form = reactive({ courseId: '', name: '' })
const errors = reactive({})
const saving = ref(false)

function validate() {
  Object.keys(errors).forEach((key) => delete errors[key])
  if (!form.courseId.trim()) errors.courseId = 'Course ID is required.'
  if (!form.name.trim()) errors.name = 'Course name is required.'
  return Object.keys(errors).length === 0
}

async function submit() {
  if (!validate()) return
  saving.value = true
  try {
    const data = await store.addCourse({ ...form })
    notify.success(data.message)
    Object.assign(form, { courseId: '', name: '' })
  } catch (e) {
    notify.error(e.message)
  } finally {
    saving.value = false
  }
}
</script>

<template>
  <section class="card" aria-labelledby="add-course-heading">
    <h2 id="add-course-heading">Add a Course</h2>
    <form class="grid-form" novalidate @submit.prevent="submit">
      <div class="field">
        <label for="courseId">Course ID</label>
        <input id="courseId" v-model="form.courseId" type="text" placeholder="CIS 3339" required :aria-invalid="!!errors.courseId" aria-describedby="courseId-err" />
        <p v-if="errors.courseId" id="courseId-err" class="field-error">{{ errors.courseId }}</p>
      </div>
      <div class="field">
        <label for="courseName">Course name</label>
        <input id="courseName" v-model="form.name" type="text" required :aria-invalid="!!errors.name" aria-describedby="courseName-err" />
        <p v-if="errors.name" id="courseName-err" class="field-error">{{ errors.name }}</p>
      </div>
      <div class="form-actions">
        <button type="submit" :disabled="saving">{{ saving ? 'Adding…' : 'Add Course' }}</button>
      </div>
    </form>
  </section>
</template>

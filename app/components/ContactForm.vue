<template>
  <section id="contact" class="mx-auto max-w-2xl px-4 py-20">
    <h2 class="mb-6 text-2xl font-bold text-gray-900">Contact</h2>
    <form class="flex flex-col gap-4" @submit.prevent="submit">
      <div class="flex flex-col gap-1">
        <label for="contact-name" class="text-sm font-medium text-gray-700">Name</label>
        <input
          id="contact-name"
          v-model="form.name"
          type="text"
          required
          class="rounded-md border border-gray-300 px-3 py-2"
        >
      </div>
      <div class="flex flex-col gap-1">
        <label for="contact-email" class="text-sm font-medium text-gray-700">Email</label>
        <input
          id="contact-email"
          v-model="form.email"
          type="email"
          required
          class="rounded-md border border-gray-300 px-3 py-2"
        >
      </div>
      <div class="flex flex-col gap-1">
        <label for="contact-message" class="text-sm font-medium text-gray-700">Message</label>
        <textarea
          id="contact-message"
          v-model="form.message"
          required
          rows="5"
          class="rounded-md border border-gray-300 px-3 py-2"
        />
      </div>
      <button
        type="submit"
        :disabled="status === 'sending'"
        class="rounded-md bg-blue-600 px-4 py-2 font-medium text-white disabled:opacity-50"
      >
        {{ status === 'sending' ? 'Sending…' : 'Send message' }}
      </button>
      <p v-if="status === 'success'" role="status" class="text-sm text-green-600">
        Message sent. Thank you!
      </p>
      <p v-if="status === 'error'" role="alert" class="text-sm text-red-600">
        {{ errorMessage }}
      </p>
    </form>
  </section>
</template>

<script setup lang="ts">
type Status = 'idle' | 'sending' | 'success' | 'error'

const form = reactive({ name: '', email: '', message: '' })
const status = ref<Status>('idle')
const errorMessage = ref('')

const submit = async () => {
  status.value = 'sending'
  errorMessage.value = ''
  try {
    await globalThis.$fetch('/api/contact', {
      method: 'POST',
      body: { ...form },
    })
    status.value = 'success'
    form.name = ''
    form.email = ''
    form.message = ''
  } catch {
    status.value = 'error'
    errorMessage.value = 'Something went wrong. Please try again later.'
  }
}
</script>

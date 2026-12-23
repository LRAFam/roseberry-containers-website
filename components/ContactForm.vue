<template>
  <form class="contact-form" @submit.prevent="submitForm" :aria-busy="isSubmitting">
    <div class="form-fields">
      <div class="field"><label for="enquiry-name">Name <span>*</span></label><input id="enquiry-name" v-model="form.name" name="name" autocomplete="name" required /></div>
      <div class="field"><label for="enquiry-email">Email <span>*</span></label><input id="enquiry-email" v-model="form.email" name="email" type="email" autocomplete="email" required /></div>
      <div class="field"><label for="enquiry-phone">Phone <span class="optional">(optional)</span></label><input id="enquiry-phone" v-model="form.phone" name="phone" type="tel" autocomplete="tel" /></div>
      <div class="field"><label for="enquiry-subject">Subject <span>*</span></label><input id="enquiry-subject" v-model="form.subject" name="subject" placeholder="e.g. 20ft container hire" required /></div>
      <div class="field field-wide"><label for="enquiry-message">Message <span>*</span></label><textarea id="enquiry-message" v-model="form.message" name="message" rows="5" aria-describedby="message-help" required></textarea><p id="message-help" class="field-help">For a quote, include the container size and delivery postcode if you know them.</p></div>
    </div>
    <div class="form-submit"><button type="submit" :disabled="isSubmitting">{{ isSubmitting ? 'Sending...' : 'Send message' }}<span v-if="!isSubmitting" aria-hidden="true">→</span></button><span class="required-note">* Required fields</span></div>
    <p role="status" aria-live="polite" :class="['form-status', { 'form-error': !submitSuccess }]">{{ submitMessage }}</p>
  </form>
</template>

<script setup lang="ts">
import { trackEvent } from '~/utils/trackEvent'
const config = useRuntimeConfig()
const clientId = config.public.clientId

const form = ref({
  name: '',
  email: '',
  phone: '',
  subject: '',
  message: ''
})

const isSubmitting = ref(false)
const submitMessage = ref('')
const submitSuccess = ref(false)

function readApiError(data: Record<string, unknown>, fallback: string): string {
  return String(data.message ?? data.statusMessage ?? data.error ?? fallback)
}

const submitForm = async () => {
  isSubmitting.value = true
  submitMessage.value = ''

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...form.value, clientId }),
    })

    const data = await res.json().catch(() => ({}))

    if (!res.ok) {
      throw new Error(readApiError(data, 'Submission failed'))
    }

    trackEvent('Enquiry sent', { form: 'Contact' })
    submitSuccess.value = true
    submitMessage.value = "Thank you! We'll get back to you soon."

    form.value = { name: '', email: '', phone: '', subject: '', message: '' }

    setTimeout(() => { submitMessage.value = '' }, 5000)
  } catch (error: any) {
    submitSuccess.value = false
    submitMessage.value = error.message ?? 'Something went wrong. Please try again or call us directly.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.contact-form { color: #173e2c; }
.form-fields { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 22px 20px; }
.field { min-width: 0; }
.field-wide { grid-column: 1 / -1; }
.field label { display: block; font-size: 14px; font-weight: 600; margin-bottom: 8px; }
.optional, .required-note { color: #647061; font-weight: 400; font-size: 12px; }
.field input, .field textarea { width: 100%; min-height: 48px; padding: 12px; border: 1px solid #bac6b5; border-radius: 4px; background: #fff; color: #173e2c; font-size: 16px; transition: border-color 160ms, box-shadow 160ms; }
.field textarea { display: block; resize: vertical; min-height: 136px; }
.field input::placeholder { color: #737b70; font-size: 14px; }
.field input:focus, .field textarea:focus { outline: 2px solid #416b4a; outline-offset: 2px; border-color: #416b4a; }
.field-help { margin-top: 9px; color: #647061; font-size: 12px; line-height: 1.6; }
.form-submit { display: flex; align-items: center; flex-wrap: wrap; gap: 18px; margin-top: 24px; }
.form-submit button { display: inline-flex; align-items: center; justify-content: space-between; gap: 40px; min-height: 48px; padding: 12px 22px; background: #173e2c; color: white; border-radius: 4px; font-size: 14px; font-weight: 600; transition: background-color 180ms, box-shadow 180ms; }
.form-submit button:hover { background: #28553c; box-shadow: 0 4px 12px rgb(20 49 33 / 12%); }
.form-submit button:focus-visible { outline: 2px solid #416b4a; outline-offset: 3px; }
.form-submit button:disabled { opacity: .65; cursor: wait; }
.form-status { color: #245d36; font-size: 14px; line-height: 1.6; }
.form-status:not(:empty) { margin-top: 20px; }
.form-error { color: #a12626; }
@media(max-width: 639px) { .form-fields { grid-template-columns: 1fr; gap: 18px; } .form-submit button { width: 100%; } }
</style>

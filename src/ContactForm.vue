<script setup>
import { nextTick, reactive, ref } from 'vue';

const empty = () => ({ name: '', email: '', phone: '', message: '', website: '' });
const form = reactive(empty());
const errors = ref({});
const status = ref('idle'); // idle | sending | sent
const failure = ref('');
const formEl = ref(null);

const fields = [
  { key: 'name', label: 'Name', type: 'text', autocomplete: 'name', max: 100, required: true },
  { key: 'email', label: 'Email', type: 'email', autocomplete: 'email', max: 254, required: true },
  { key: 'phone', label: 'Phone (optional)', type: 'tel', autocomplete: 'tel', max: 30 },
];

async function submit() {
  status.value = 'sending';
  errors.value = {};
  failure.value = '';
  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    const body = await res.json().catch(() => ({}));
    if (res.ok) {
      Object.assign(form, empty());
      status.value = 'sent';
      return;
    }
    errors.value = body.errors ?? {};
    if (!body.errors) failure.value = body.error ?? 'Something went wrong. Please try again.';
  } catch {
    failure.value = 'Could not reach the server. Check your connection and try again.';
  }
  status.value = 'idle';
  await nextTick();
  formEl.value?.querySelector('[aria-invalid="true"]')?.focus();
}
</script>

<template>
  <div v-if="status === 'sent'" class="success" role="status">
    <p>Thanks, your message has been received.</p>
    <button type="button" class="button" @click="status = 'idle'">Send another</button>
  </div>

  <form v-else ref="formEl" novalidate @submit.prevent="submit">
    <div v-for="field in fields" :key="field.key" class="field">
      <label :for="field.key">{{ field.label }}</label>
      <input
        :id="field.key"
        v-model="form[field.key]"
        :type="field.type"
        :autocomplete="field.autocomplete"
        :maxlength="field.max"
        :required="field.required"
        :aria-invalid="!!errors[field.key]"
        :aria-describedby="errors[field.key] ? `${field.key}-error` : undefined"
      />
      <p v-if="errors[field.key]" :id="`${field.key}-error`" class="error">{{ errors[field.key] }}</p>
    </div>

    <div class="field">
      <label for="message">Message</label>
      <textarea
        id="message"
        v-model="form.message"
        rows="5"
        maxlength="2000"
        required
        :aria-invalid="!!errors.message"
        :aria-describedby="errors.message ? 'message-error' : undefined"
      ></textarea>
      <p v-if="errors.message" id="message-error" class="error">{{ errors.message }}</p>
    </div>

    <div class="hp" aria-hidden="true">
      <label for="website">Website</label>
      <input id="website" v-model="form.website" tabindex="-1" autocomplete="off" />
    </div>

    <p v-if="failure" class="error" role="alert">{{ failure }}</p>
    <button class="button" :disabled="status === 'sending'">
      {{ status === 'sending' ? 'Sending…' : 'Send message' }}
    </button>
  </form>
</template>

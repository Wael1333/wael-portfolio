<template>
  <!-- Hire Me Section -->
  <section id="hire" class="relative w-full py-24 px-4 sm:px-6 flex justify-center">
    <div class="max-w-3xl w-full bg-white/10 backdrop-blur-md p-12 rounded-3xl text-center">
      <h2 class="text-4xl sm:text-5xl font-bold mb-8 text-white">
        Hire Me
      </h2>

      <form @submit.prevent="sendEmail" class="space-y-6">
        <!-- Name -->
        <input
          v-model="name"
          type="text"
          placeholder="Your Name"
          class="w-full p-4 rounded-lg bg-white/20 placeholder-gray-300 text-white focus:outline-none"
          required
        />

        <!-- Email -->
        <input
          v-model="email"
          type="email"
          placeholder="Your Email"
          class="w-full p-4 rounded-lg bg-white/20 placeholder-gray-300 text-white focus:outline-none"
          required
        />

        <!-- Message -->
        <textarea
          v-model="message"
          placeholder="Write your message here..."
          class="w-full p-4 rounded-lg bg-white/20 placeholder-gray-300 text-white focus:outline-none"
          rows="6"
          required
        ></textarea>

      <a
  href="mailto:khalfaouiw3@gmail.com?subject=Hire%20Request"
  target="_blank"
  class="hire-me inline-block px-5 py-2 bg-purple-500 text-white font-semibold rounded-lg shadow-lg transition-all"
>
  Hire Me
</a>


      </form>

      <p v-if="status" class="mt-4 text-center" :class="statusClass">{{ status }}</p>
    </div>
  </section>

  <!-- Footer -->
  <footer class="w-full py-6 text-center text-white backdrop-blur-md bg-white/10 border-t border-white/20">
    <div class="space-y-2">
      <p>© 2026 Wael Khalfaoui. All rights reserved — Owner of this website.</p>
      <p class="flex justify-center items-center space-x-2">
        <!-- LinkedIn icon -->
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-purple-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M4.98 3.5C3.34 3.5 2 4.84 2 6.5S3.34 9.5 4.98 9.5 7.96 8.16 7.96 6.5 6.62 3.5 4.98 3.5zM2 21.5h6v-12H2v12zm7.5-12h5.5v1.8h.1c.77-1.45 2.65-2.98 5.45-2.98 5.83 0 6.9 3.83 6.9 8.81v10.37h-6v-9.21c0-2.2-.04-5.03-3.07-5.03-3.08 0-3.55 2.41-3.55 4.9v9.34h-6v-12z"/>
        </svg>
        <a href="https://linkedin.com/in/wael-khalfaoui13" target="_blank" class="hover:underline">linkedin.com/in/wael-khalfaoui13</a>
      </p>
      <p class="flex justify-center items-center space-x-2">
        <!-- Phone icon -->
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-purple-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M3 5h2l3.6 7.59-1.35 2.45a11.042 11.042 0 005.6 5.6l2.45-1.35L19 19v2a1 1 0 01-1 1c-10.493 0-19-8.507-19-19a1 1 0 011-1z"/>
        </svg>
        <a href="tel:+4915153403967" class="hover:underline">+49 151 5340 3967</a>
      </p>
    </div>
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import emailjs from '@emailjs/browser'

const name = ref('')
const email = ref('')
const message = ref('')
const status = ref('')
const statusClass = ref('text-green-400')

// EmailJS configuration — replace with your own
const serviceID = 'YOUR_SERVICE_ID'    
const templateID = 'YOUR_TEMPLATE_ID'  
const publicKey = 'YOUR_PUBLIC_KEY'    

function sendEmail() {
  if (!name.value || !email.value || !message.value) {
    status.value = "Please fill all fields"
    statusClass.value = "text-red-400"
    return
  }

  const templateParams = {
    from_name: name.value,
    from_email: email.value,
    message: message.value
  }

  emailjs.send(serviceID, templateID, templateParams, publicKey)
    .then(() => {
      status.value = "Message sent successfully!"
      statusClass.value = "text-green-400"
      name.value = ''
      email.value = ''
      message.value = ''
    })
    .catch((err) => {
      console.error(err)
      status.value = "Failed to send message. Try again later."
      statusClass.value = "text-red-400"
    })
}
</script>

<style scoped>
/* Floating animation for Hire Me button */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

/* Wiggle on hover */
@keyframes wiggle {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(3deg); }
  50% { transform: rotate(-3deg); }
  75% { transform: rotate(3deg); }
}

.hire-btn {
  animation: float 3s ease-in-out infinite;
  transition: transform 0.2s;
}

.hire-btn:hover {
  animation: wiggle 0.5s ease-in-out infinite;
}
</style>

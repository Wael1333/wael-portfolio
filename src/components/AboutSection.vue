<template>
  <section
    id="about"
    class="relative w-full py-24 px-4 sm:px-6"
    ref="aboutSection"
  >
    <!-- Gradient container with rounded edges and shadow -->
    <div
      class="max-w-4xl mx-auto bg-gradient-to-br from-indigo-900 via-purple-900 to-blue-900 rounded-3xl shadow-2xl p-10 sm:p-16 transform opacity-0 translate-y-12 transition-all duration-700"
      :class="{ 'opacity-100 translate-y-0': visible }"
    >
      <h2 class="text-4xl sm:text-5xl font-bold mb-6 text-white text-center">
        About Me
      </h2>

      <p class="text-lg sm:text-xl text-gray-200 mb-4 text-center leading-relaxed">
        Hi! I'm <span class="text-purple-400 font-semibold">Wael Khalfaoui</span>, a freshly graduated Computer Science professional
        with a Master of Research in Artificial Intelligence. I’m passionate about AI, machine learning, deep learning, LLMs, and
        hybrid modeling approaches combining classical methods with modern AI.
      </p>

      <p class="text-gray-300 mb-6 text-center leading-relaxed">
        I continuously explore new technologies and expand my technical skillset.
        My focus is on creating data-driven solutions and building robust AI systems.
      </p>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-10">
        <div>
          <h3 class="text-2xl font-semibold mb-3 text-purple-400">Education</h3>
          <ul class="text-gray-200 space-y-2 list-disc list-inside">
            <li>
              <strong>2023–2025:</strong> Master of Research in Intelligent Systems and Web,
              University of Jendouba (ISI Kef), Tunisia.
              <span class="block text-gray-400 text-sm mt-1">
                Thesis: Hybrid deep learning for spatio-temporal prediction with classical spatial models.
              </span>
            </li>
            <li>
              <strong>2019–2023:</strong> BSc Computer Science, University of Jendouba (ISI Kef), Tunisia.
              <span class="block text-gray-400 text-sm mt-1">
                Final-year project: Decentralized NFT marketplace with blockchain integration.
              </span>
            </li>
          </ul>
        </div>

        <div>
          <h3 class="text-2xl font-semibold mb-3 text-purple-400">Experience</h3>
          <ul class="text-gray-200 space-y-2 list-disc list-inside">
            <li>
              <strong>2024–2025:</strong> Research Assistant (Machine Learning), ISI Kef
              <span class="block text-gray-400 text-sm mt-1">
                Developed and evaluated spatio-temporal prediction models (CA-Markov, ConvLSTM) and hybrid modeling strategies.
              </span>
            </li>
            <li>
              <strong>2019–2024:</strong> Freelance Full-Stack & Web3 Developer
              <span class="block text-gray-400 text-sm mt-1">
                Built responsive web apps and decentralized applications (NFT platforms) using Vue.js, React, TypeScript, Node.js, and Ethereum.
              </span>
            </li>
          </ul>
        </div>
      </div>

      
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const aboutSection = ref(null)
const visible = ref(false)

onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      visible.value = entry.isIntersecting
    },
    { threshold: 0.2 } // triggers when 20% visible
  )
  if (aboutSection.value) observer.observe(aboutSection.value)
})
</script>

<style scoped>
/* Smooth fade & slide animation handled by Tailwind classes with transition-all */
</style>

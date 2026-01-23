<template>
  <section
    id="skills"
    class="relative w-full py-24 px-4 sm:px-6"
    ref="skillsSection"
  >
    <div
      class="max-w-5xl mx-auto transform opacity-0 translate-y-12 transition-all duration-700"
      :class="{ 'opacity-100 translate-y-0': visible }"
    >

      <h2 class="text-4xl sm:text-5xl font-bold mb-12 text-white text-center">
        My Skills
      </h2>

      <!-- Technical Skills Container -->
      <div class="p-8 rounded-3xl bg-white/10 backdrop-blur-sm mb-12">
        <h3 class="text-3xl font-semibold mb-8 text-white text-center">
          Technical Skills
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-12">
          <div v-for="(skill, i) in technicalSkills" :key="skill.name" class="flex flex-col">
            <p class="text-white font-semibold mb-4 text-lg sm:text-xl">{{ skill.name }}</p>
            <div class="flex space-x-3">
              <span
                v-for="n in 4"
                :key="n"
                :class="[
                  'w-6 h-6 sm:w-8 sm:h-8 rounded-full transition-colors duration-500',
                  (animatedTechnical[i] >= n) ? 'bg-purple-500' : 'bg-gray-700'
                ]"
              ></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Languages Container -->
      <div class="p-8 rounded-3xl bg-white/10 backdrop-blur-sm mb-12">
        <h3 class="text-3xl font-semibold mb-8 text-white text-center">
          Languages
        </h3>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-12">
          <div v-for="(lang, i) in languages" :key="lang.name" class="flex flex-col">
            <p class="text-white font-semibold mb-4 text-lg sm:text-xl">{{ lang.name }}</p>
            <div class="flex space-x-3 justify-center">
              <span
                v-for="n in 3"
                :key="n"
                :class="[
                  'w-6 h-6 sm:w-8 sm:h-8 rounded-full transition-colors duration-500',
                  (animatedLanguages[i] >= n) ? 'bg-purple-500' : 'bg-gray-700'
                ]"
              ></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Publications Container -->
      <div class="p-8 rounded-3xl bg-white/10 backdrop-blur-sm">
        <h3 class="text-3xl font-semibold text-purple-300 mb-6 text-center">Publications</h3>
        <ul class="list-disc list-inside text-white text-lg sm:text-xl space-y-2">
          <li v-for="(pub, index) in publications" :key="index">{{ pub }}</li>
          <a href="https://ieeexplore.ieee.org/xpl/conhome/11297961/proceeding" target="_blank" class="text-purple-400 hover:underline ml-2">
        View on IEEE
      </a>
        </ul>
        
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const skillsSection = ref(null)
const visible = ref(false)

// Technical skills with 1–4 pips
const technicalSkills = [
  { name: 'Python', level: 4 },
  { name: 'SQL (basic)', level: 2 },
  { name: 'Bash', level: 2 },
  { name: 'Git', level: 3 },
  { name: 'TensorFlow', level: 4 },
  { name: 'Keras', level: 4 },
  { name: 'CNN', level: 3 },
  { name: 'RNN', level: 3 },
  { name: 'ConvLSTM', level: 4 },
  { name: 'BERT', level: 3 },
  { name: 'Word2Vec', level: 3 },
  { name: 'Sentiment Analysis', level: 3 },
  { name: 'Fine-Tuning Workflows', level: 3 },
  { name: 'pandas', level: 4 },
  { name: 'NumPy', level: 4 },
  { name: 'scikit-learn', level: 4 },
  { name: 'Google Earth Engine', level: 3 },
  { name: 'Raster Data Processing', level: 3 },
  { name: 'Power BI (basic)', level: 2 },
  { name: 'React', level: 3 },
  { name: 'Vue.js', level: 3 },
  { name: 'TypeScript', level: 3 },
  { name: 'Node.js', level: 3 },
  { name: 'REST APIs', level: 3 },
]

const animatedTechnical = ref(technicalSkills.map(() => 0))

// Languages with 1–3 pips
const languages = [
  { name: 'Arabic', level: 3 },
  { name: 'English', level: 3 },
  { name: 'French', level: 2 },
  { name: 'German', level: 1 },
]
const animatedLanguages = ref(languages.map(() => 0))

// Publications
const publications = [
  'Accepted (IEEE, 2025): MIC-LSTM A Hybrid Spatio-Temporal Deep Learning Model.',
  'Presented at the 2025 International Conference on Networking and Advanced Systems (ICNAS).'
]

// Intersection Observer for fade-in + pip animation
onMounted(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        visible.value = true
        animateTechnicalPips()
        animateLanguagePips()
      } else {
        visible.value = false
        animatedTechnical.value = technicalSkills.map(() => 0)
        animatedLanguages.value = languages.map(() => 0)
      }
    },
    { threshold: 0.2 }
  )

  if (skillsSection.value) observer.observe(skillsSection.value)
})

// Animate technical skills pips
function animateTechnicalPips() {
  technicalSkills.forEach((skill, i) => {
    for (let n = 1; n <= skill.level; n++) {
      setTimeout(() => {
        animatedTechnical.value[i] = n
      }, n * 300 + i * 200)
    }
  })
}

// Animate language pips
function animateLanguagePips() {
  languages.forEach((lang, i) => {
    for (let n = 1; n <= lang.level; n++) {
      setTimeout(() => {
        animatedLanguages.value[i] = n
      }, n * 300 + i * 200)
    }
  })
}
</script>

<style scoped>
/* Fade + slide handled by Tailwind, pip transitions handled in classes */
</style>

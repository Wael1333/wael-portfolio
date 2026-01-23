<template>
  <section
    id="projects"
    class="relative w-full py-24 px-4 sm:px-6"
    ref="sectionRef"
  >
    <div class="max-w-5xl mx-auto space-y-12">
      <h2 class="text-4xl sm:text-5xl font-bold mb-12 text-white text-center">
        Experience & Projects
      </h2>

      <!-- Cards -->
      <div
        v-for="(item, i) in items"
        :key="i"
        class="bg-white/10 backdrop-blur-sm p-8 rounded-3xl transform opacity-0 translate-y-12 transition-all duration-700"
        :class="{ 'opacity-100 translate-y-0': visible[i] }"
        :data-index="i"
      >
        <!-- Title -->
        <h3 class="text-2xl sm:text-3xl md:text-4xl font-semibold text-purple-400 mb-3">{{ item.title }}</h3>

        <!-- Duration / Subtitle -->
        <p v-if="item.duration" class="text-gray-200 text-lg sm:text-xl mb-3">
          <strong>{{ item.duration }}</strong> – {{ item.subtitle }}
        </p>
        <p v-else class="text-gray-200 text-lg sm:text-xl mb-3">{{ item.subtitle }}</p>

        <!-- Tasks -->
        <ul class="list-disc list-inside text-gray-300 text-base sm:text-lg space-y-1">
          <li v-for="(task, t) in item.tasks" :key="t">{{ task }}</li>
        </ul>
      </div>

    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'

const sectionRef = ref(null)

// Combine experiences and projects
const items = [
  {
    title: "Research Assistant (Machine Learning)",
    duration: "2024–2025",
    subtitle: "ISI Kef, University of Jendouba, Tunisia",
    tasks: [
      "Development and evaluation of spatio-temporal prediction models using CA-Markov and ConvLSTM architectures.",
      "Design of hybrid modeling strategies combining classical spatial models with deep neural networks.",
      "Focus on improving minority-class prediction through adaptive weighting and fusion strategies.",
      "Large-scale raster and satellite data preprocessing using Google Earth Engine.",
      "End-to-end ML pipeline construction: preprocessing, patch extraction, training, validation, and evaluation.",
      "GPU-accelerated training in Kaggle environments on datasets with millions of pixels.",
      "Evaluation using Accuracy, Kappa coefficient, F1-score, and confusion matrices."
    ]
  },
  {
    title: "Freelance Full-Stack & Web3 Developer",
    duration: "2019–2024",
    subtitle: "Self-Employed",
    tasks: [
      "Development of responsive web applications and decentralized applications (DApps) using Vue.js, React.js, TypeScript, and JavaScript.",
      "Backend development with Node.js and NoSQL databases.",
      "Web3 integration using Ethereum and MetaMask, including wallet-based authentication.",
      "Development of NFT marketplaces supporting minting, deletion, and asset management."
    ]
  },
  {
    title: "Hybrid Deep Learning Framework for Spatio-Temporal Prediction",
    subtitle: "Integration of classical spatial models with deep neural networks to enhance prediction accuracy.",
    tasks: [
      "Processing and analysis of multi-year satellite datasets with millions of pixels per timestep."
    ]
  },
  {
    title: "Large Language Models & NLP Projects",
    subtitle: "Development and experimentation with Large Language Models (LLMs), including finetuning workflows.",
    tasks: [
      "Implementation of sentiment analysis pipelines using BERT and Word2Vec embeddings.",
      "Text preprocessing, tokenization, embedding extraction, and model evaluation using Python-based NLP libraries."
    ]
  },
  {
    title: "GPT-Based Chatbot (Python, FastAPI)",
    subtitle: "Development of a modular chatbot system based on large language models.",
    tasks: [
      "Implementation of structured prompt logic and evaluation mechanisms."
    ]
  },
  {
    title: "Data Analysis & Visualization",
    subtitle: "Basic data analysis and reporting using SQL.",
    tasks: [
      "Creation of simple dashboards and visual reports using Power BI."
    ]
  },
  {
    title: "Decentralized NFT Platform",
    subtitle: "Development of an NFT marketplace with Ethereum integration and MetaMask authentication.",
    tasks: [
      "Fully responsive frontend and NoSQL-based backend architecture."
    ]
  }
]

// Track visibility of each card
const visible = ref(items.map(() => false))

onMounted(() => {
  nextTick(() => {
    const cards = sectionRef.value.querySelectorAll('[data-index]')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const index = Number(entry.target.dataset.index)
          if (entry.isIntersecting) {
            visible.value[index] = true
          } else {
            visible.value[index] = false // reset on scroll up
          }
        })
      },
      { threshold: 0.2 }
    )
    cards.forEach(card => observer.observe(card))
  })
})
</script>

<style scoped>
/* Tailwind handles fade + slide animation */
</style>

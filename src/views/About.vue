<template>
  <div class="relative font-sans text-gray-100 overflow-x-hidden min-h-screen">

    <!-- Background gradient -->
    <div id="bg-animation" class="fixed top-0 left-0 w-full h-full -z-50"></div>

    <!-- Navbar -->
    <header class="fixed w-full z-50 backdrop-blur-md bg-white/20 shadow-md border-b border-gray-200">
      <nav class="container mx-auto flex justify-between items-center py-4 px-6">
        <div class="text-2xl font-bold tracking-wide">Wael Khalfaoui</div>
        <ul class="hidden md:flex space-x-6 font-medium text-white">
          <li><router-link to="/" class="nav-link">Home</router-link></li>
          <li><router-link to="/about" class="nav-link">About</router-link></li>
          <li><router-link to="/projects" class="nav-link">Projects</router-link></li>
          <li><router-link to="/skills" class="nav-link">Skills</router-link></li>
          <li><router-link to="/contact" class="nav-link">Contact</router-link></li>
        </ul>
        <!-- Mobile Hamburger -->
        <button @click="menuOpen = !menuOpen" class="md:hidden text-white focus:outline-none">
          <svg v-if="!menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </nav>

      <!-- Mobile menu -->
      <div v-if="menuOpen" class="md:hidden bg-white/20 backdrop-blur-sm">
        <ul class="flex flex-col space-y-4 py-4 px-6 text-white">
          <li><router-link @click="menuOpen=false" to="/" class="nav-link">Home</router-link></li>
          <li><router-link @click="menuOpen=false" to="/about" class="nav-link">About</router-link></li>
          <li><router-link @click="menuOpen=false" to="/projects" class="nav-link">Projects</router-link></li>
          <li><router-link @click="menuOpen=false" to="/skills" class="nav-link">Skills</router-link></li>
          <li><router-link @click="menuOpen=false" to="/contact" class="nav-link">Contact</router-link></li>
        </ul>
      </div>
    </header>

    <!-- Hero Section -->
    <section class="relative flex flex-col justify-center items-center h-screen pt-24 text-center px-4">
      <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold animate-fadeIn">About Me</h1>
      <p class="mt-4 text-lg sm:text-xl md:text-2xl max-w-xl animate-fadeIn delay-200">
        I'm Wael Khalfaoui, a Computer Science professional and AI researcher passionate about machine learning, deep learning, LLMs, and hybrid modeling.
      </p>
    </section>

    <!-- About Content -->
    <section class="container mx-auto py-24 px-4 sm:px-6">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">

        <!-- Profile / Education / Experience -->
        <div class="space-y-12">

          <!-- Profile -->
          <div>
            <h2 class="text-3xl sm:text-4xl font-bold mb-4">Profile</h2>
            <p class="text-gray-200 text-base sm:text-lg">
              Greetings, I’m Wael, a freshly graduated Computer Science professional with a Master of Research in Artificial Intelligence. 
              I am highly passionate about AI and data-driven systems, with a strong curiosity for exploring new technologies and continuously expanding my technical skill set.
            </p>
          </div>

          <!-- Education -->
          <div>
            <h2 class="text-3xl sm:text-4xl font-bold mb-4">Education</h2>
            <ul class="space-y-2 text-gray-200">
              <li>
                <span class="font-semibold">2023–2025:</span> Master of Research in Intelligent Systems and Web, University of Jendouba (ISI Kef), Tunisia.
                <br>
                Thesis: Hybrid deep learning approach for spatio-temporal prediction using Python, TensorFlow/Keras, and Google Earth Engine.
              </li>
              <li>
                <span class="font-semibold">2019–2023:</span> Bachelors Degree in Computer Science (Software Engineering), University of Jendouba (ISI Kef), Tunisia.
                <br>
                Final-year project: Fully decentralized web application (NFT marketplace) with blockchain integration.
              </li>
            </ul>
          </div>

          <!-- Experience -->
          <div>
            <h2 class="text-3xl sm:text-4xl font-bold mb-4">Experience</h2>
            <ul class="space-y-2 text-gray-200">
              <li>
                <span class="font-semibold">2024–2025:</span> Research Assistant, ISI Kef, University of Jendouba, Tunisia.
                <ul class="list-disc ml-5 mt-1">
                  <li>Developed spatio-temporal prediction models using CA-Markov and ConvLSTM.</li>
                  <li>Designed hybrid modeling strategies combining classical spatial models with neural networks.</li>
                  <li>Large-scale raster & satellite data preprocessing using Google Earth Engine.</li>
                  <li>End-to-end ML pipeline: preprocessing, patch extraction, training, validation, evaluation.</li>
                </ul>
              </li>
              <li>
                <span class="font-semibold">2019–2024:</span> Freelance Full-Stack & Web3 Developer, Self-Employed.
                <ul class="list-disc ml-5 mt-1">
                  <li>Developed responsive web and decentralized apps (Vue.js, React.js, Node.js, TypeScript).</li>
                  <li>Web3 integration with Ethereum & MetaMask, NFT marketplace development.</li>
                </ul>
              </li>
            </ul>
          </div>

        </div>

        <!-- Skills / Projects Summary -->
        <div class="space-y-12">

          <!-- Skills -->
          <div>
            <h2 class="text-3xl sm:text-4xl font-bold mb-4">Technical Skills</h2>
            <ul class="text-gray-200 space-y-2">
              <li><span class="font-semibold">Programming:</span> Python, SQL, Bash, Git</li>
              <li><span class="font-semibold">Deep Learning:</span> TensorFlow, Keras, CNN, RNN, ConvLSTM</li>
              <li><span class="font-semibold">NLP & LLMs:</span> BERT, Word2Vec, sentiment analysis, fine-tuning workflows</li>
              <li><span class="font-semibold">Data Analysis:</span> pandas, NumPy, scikit-learn</li>
              <li><span class="font-semibold">Geospatial Analysis:</span> Google Earth Engine, raster data processing</li>
              <li><span class="font-semibold">Web Development:</span> Vue.js, React.js, TypeScript, Node.js, REST APIs</li>
              <li><span class="font-semibold">Visualization:</span> Power BI (basic)</li>
            </ul>
          </div>

          <!-- Languages -->
          <div>
            <h2 class="text-3xl sm:text-4xl font-bold mb-4">Languages</h2>
            <ul class="text-gray-200 space-y-1">
              <li>Arabic: Native</li>
              <li>English: C1</li>
              <li>French: Advanced</li>
              <li>German: A2</li>
            </ul>
          </div>

        </div>

      </div>
    </section>

  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const menuOpen = ref(false)

// Background gradient animation
onMounted(() => {
  const bg = document.getElementById('bg-animation')
  document.addEventListener('mousemove', e => {
    const x = e.clientX / window.innerWidth
    const y = e.clientY / window.innerHeight
    if(bg) bg.style.background = `radial-gradient(circle at ${x*100}% ${y*100}%, rgba(75,0,130,0.8), rgba(148,0,211,0.6))`
  })
})
</script>

<style>
/* Animations */
@keyframes fadeIn { from { opacity:0; transform:translateY(20px);} to { opacity:1; transform:translateY(0);} }
.animate-fadeIn { animation: fadeIn 1s ease forwards; }
.delay-200 { animation-delay:0.2s; }

/* Navbar hover underline */
.nav-link { position: relative; }
.nav-link::after { content:''; position:absolute; left:0; bottom:-2px; width:0; height:2px; background-color:#a855f7; transition:width 0.3s;}
.nav-link:hover::after{ width:100%;}

/* Background gradient */
#bg-animation { position:fixed; top:0; left:0; width:100%; height:100%; z-index:-50; transition:background 0.05s linear; background: radial-gradient(circle at 50% 50%, rgba(75,0,130,0.8), rgba(148,0,211,0.6)); }
</style>

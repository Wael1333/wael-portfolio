<template>
  <section
    id="home"
    class="relative h-screen w-full flex flex-col md:flex-row items-center justify-center px-6 md:px-24 overflow-hidden"
  >
    <!-- Navbar -->
    <header class="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/20 shadow-md border-b border-white/30">
      <nav class="container mx-auto flex justify-between items-center py-4 px-6">
        <div class="text-2xl font-bold tracking-wide text-white">
          WK
        </div>
        <ul class="hidden md:flex space-x-6 font-medium text-white">
          <li><a href="#home" class="nav-link">Home</a></li>
          <li><a href="#about" class="nav-link">About</a></li>
          <li><a href="#projects" class="nav-link">Projects</a></li>
          <li><a href="#skills" class="nav-link">Skills</a></li>
          <li><a href="#contact" class="nav-link">Contact</a></li>
        </ul>
        <button @click="menuOpen = !menuOpen" class="md:hidden text-white focus:outline-none">
          <svg v-if="!menuOpen" class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/>
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>
      </nav>
      <div v-if="menuOpen" class="md:hidden bg-white/10 backdrop-blur-sm">
        <ul class="flex flex-col space-y-4 py-4 px-6 text-white">
          <li><a @click="menuOpen=false" href="#home" class="nav-link">Home</a></li>
          <li><a @click="menuOpen=false" href="#about" class="nav-link">About</a></li>
          <li><a @click="menuOpen=false" href="#projects" class="nav-link">Projects</a></li>
          <li><a @click="menuOpen=false" href="#skills" class="nav-link">Skills</a></li>
          <li><a @click="menuOpen=false" href="#contact" class="nav-link">Contact</a></li>
        </ul>
      </div>
    </header>

   <!-- Left Side: Text -->
<div class="flex-1 flex flex-col justify-center items-start space-y-4 md:space-y-6 mt-28 md:mt-0">
  <h1 class="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight">
    Hi, I’m <span class="text-purple-400">Wael</span>, <br />
    Your Data Scientist / Software Engineer
  </h1>

  <p class="text-lg md:text-xl text-white/80">
    Wanna know more about me?
  </p>

  <!-- Buttons -->
  <div
    class="mt-4 md:mt-6 flex flex-wrap gap-4
           justify-center md:justify-start"
  >

  <!-- Learn More -->
    <a
      href="#about"
      class="w-full sm:w-auto
             px-6 py-3
             bg-purple-500
             text-white
             rounded-lg
             shadow-lg
             text-center
             hover:bg-purple-600
             transition-all transform hover:scale-105"
    >
      Learn More
    </a>
    
    <!-- View CV -->
    <a
      href="/Wael_Khalfaoui_CV.pdf"
      download
      class="w-full sm:w-auto
             px-6 py-3
             border border-purple-400/60
             backdrop-blur-md bg-white/5
             text-purple-200
             rounded-lg
             text-center
             hover:bg-purple-500 hover:text-white
             transition-all"
    >
      View CV
    </a>

    
  </div>
</div>


   <!-- Right Side: Picture -->
<div class="flex-1 flex justify-center items-center mt-12 md:mt-0 relative">
  <!-- Big wavy shape behind the picture -->
  <svg
    class="absolute -top-32 -left-32 w-[400px] md:w-[600px] h-[160px] md:h-[240px] opacity-40 -z-10"
    viewBox="0 0 200 80"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0,40 Q50,0 100,40 T200,40 L200,0 L0,0 Z"
      fill="url(#gradient)"
    />
    <defs>
      <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f472b6" />
        <stop offset="100%" stop-color="#a78bfa" />
      </linearGradient>
    </defs>
  </svg>

  <!-- Circular masked picture -->
  <div class="relative w-72 h-72 md:w-96 md:h-96 rounded-full overflow-hidden border-4 border-purple-500 shadow-2xl">
    <img
      :src="pic"
      alt="Wael"
      class="w-full h-full object-cover object-top"
    />
    <!-- Bottom gradient to crop lower part -->
    <div class="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#1e1b4d] to-transparent"></div>
        <!-- Bottom gradient to crop lower part -->
        <div class="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-[#1e1b4d] to-transparent"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import pic from '../assets/pic.jpg'

const menuOpen = ref(false)
</script>

<style scoped>
.nav-link {
  position: relative;
}
.nav-link::after {
  content:'';
  position:absolute;
  left:0;
  bottom:-2px;
  width:0;
  height:2px;
  background-color:#d8b4fe;
  transition:width 0.3s;
}
.nav-link:hover::after {
  width:100%;
}

img:hover {
  transform: scale(1.03);
  transition: transform 0.3s ease;
}

@media (max-width: 768px) {
  h1 {
    font-size: 2.5rem;
  }
  p {
    font-size: 1rem;
  }
}
</style>

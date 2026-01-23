<template>
 
 <!-- Mouse-follow animated circles -->
<div id="bg-cursor" class="pointer-events-none fixed w-32 h-32 rounded-full opacity-40 bg-purple-400 blur-3xl z-10"></div>
<div id="bg-cursor2" class="pointer-events-none fixed w-20 h-20 rounded-full opacity-30 bg-pink-400 blur-2xl z-10"></div>
<div id="bg-cursor3" class="pointer-events-none fixed w-40 h-40 rounded-full opacity-25 bg-indigo-500 blur-4xl z-10"></div>

<div
    class="relative font-sans text-white min-h-screen overflow-x-hidden"
    style="background: linear-gradient(135deg, #4c1d95, #6d28d9, #312e81);"
  >
  
  
    <HeroSection />
    <AboutSection />
    <ProjectsSection />
    <SkillsSection />
    <ContactSection />
  </div>
</template>

<script setup>
import HeroSection from '../components/HeroSection.vue'
import AboutSection from '../components/AboutSection.vue'
import ProjectsSection from '../components/ProjectsSection.vue'
import SkillsSection from '../components/SkillsSection.vue'
import ContactSection from '../components/ContactSection.vue'
import { onMounted } from 'vue'

onMounted(() => {
  const cursor1 = document.getElementById('bg-cursor')
  const cursor2 = document.getElementById('bg-cursor2')
  const cursor3 = document.getElementById('bg-cursor3')

  let mouseX = window.innerWidth / 2
  let mouseY = window.innerHeight / 2
  let posX1 = mouseX, posY1 = mouseY
  let posX2 = mouseX, posY2 = mouseY
  let posX3 = mouseX, posY3 = mouseY

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX
    mouseY = e.clientY
  })

  function animate() {
    // Smooth follow for each circle
    posX1 += (mouseX - posX1) * 0.25
    posY1 += (mouseY - posY1) * 0.25
    cursor1.style.transform = `translate3d(${posX1 - 64}px, ${posY1 - 64}px, 0)`

    posX2 += (mouseX - posX2) * 0.2
    posY2 += (mouseY - posY2) * 0.2
    cursor2.style.transform = `translate3d(${posX2 - 40}px, ${posY2 - 40}px, 0)`

    posX3 += (mouseX - posX3) * 0.15
    posY3 += (mouseY - posY3) * 0.15
    cursor3.style.transform = `translate3d(${posX3 - 80}px, ${posY3 - 80}px, 0)`

    requestAnimationFrame(animate)
  }
  animate()
})

</script>

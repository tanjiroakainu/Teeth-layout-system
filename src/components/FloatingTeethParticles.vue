<template>
  <div
    class="fixed inset-0 pointer-events-none overflow-hidden z-[1]"
    aria-hidden="true"
  >
    <div
      v-for="(p, i) in particles"
      :key="i"
      class="absolute text-scarlet-400/90"
      :style="{
        left: p.x + '%',
        top: p.y + '%',
        width: p.size + 'px',
        height: p.size + 'px',
        opacity: p.opacity,
        animationDelay: p.delay + 's',
        animationDuration: p.duration + 's',
      }"
    >
      <!-- Tooth silhouette: rounded crown -->
      <svg viewBox="0 0 20 24" class="w-full h-full drop-shadow-[0_0_6px_rgba(220,38,38,0.3)]" fill="currentColor">
        <path d="M10 1c-2 0-4 1.5-4 4v3c0 3-1.5 6-3 8-.4.5-.4 1.2 0 1.6.3.3.8.4 1.2.4h1.2c.4 0 .8-.2 1-.5.6-.8.9-1.8.9-2.8V7c0-1.2.5-2 1.2-2.5.4-.3.9-.5 1.4-.5.5 0 1 .2 1.4.5.7.5 1.2 1.3 1.2 2.5v7.2c0 1 .3 2 .9 2.8.2.3.6.5 1 .5h1.2c.4 0 .9-.1 1.2-.4.4-.4.4-1.1 0-1.6-1.5-2-3-5-3-8V5c0-2.5-1.8-4-4-4z" />
      </svg>
    </div>
  </div>
</template>

<script setup lang="ts">
const PARTICLE_COUNT = 36

const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  x: (i * 6 + (i % 5) * 13) % 94,
  y: (i * 11 + (i % 7) * 9) % 90,
  size: 16 + (i % 6) * 5 + (i % 2) * 4,
  opacity: 0.2 + (i % 4) * 0.06,
  delay: (i * 0.35 + (i % 4) * 0.8) % 5,
  duration: 7 + (i % 4) + (i % 3) * 2,
}))
</script>

<style scoped>
@keyframes float-teeth {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  25% { transform: translate(6px, -10px) rotate(3deg); }
  50% { transform: translate(-4px, -6px) rotate(-2deg); }
  75% { transform: translate(8px, 6px) rotate(2deg); }
}

div > div {
  animation: float-teeth ease-in-out infinite;
}
</style>

<template>
  <div ref="statsSection" class="w-full max-w-5xl mx-auto px-4 py-6">
    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <div 
        v-for="stat in stats" 
        :key="stat.id" 
        class="bg-brand-purple/60 border border-brand-gold/30 p-6 rounded-card text-center relative overflow-hidden transition-all duration-300 hover:border-brand-gold/60 hover:-translate-y-1 shadow-md"
      >
        <!-- Background Glow -->
        <div class="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-brand-gold/5 blur-xl"></div>

        <h3 class="font-serif font-bold text-3xl md:text-5xl text-brand-gold mb-2 tabular-nums">
          {{ stat.currentValue }}{{ stat.suffix }}
        </h3>
        <p class="text-[10px] md:text-xs font-bold tracking-wider uppercase text-brand-cream/80">
          {{ stat.label }}
        </p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted, onUnmounted } from 'vue';

export default {
  name: 'StatisticsWidget',
  props: {
    theme: {
      type: String,
      default: 'light'
    }
  },
  setup() {
    const statsSection = ref(null);
    const hasAnimated = ref(false);

    const stats = ref([
      { id: 1, label: 'Years Experience', targetValue: 25, currentValue: 0, suffix: '+' },
      { id: 2, label: 'Clients Guided', targetValue: 15000, currentValue: 0, suffix: '+' },
      { id: 3, label: 'Success Rate', targetValue: 99, currentValue: 0, suffix: '%' },
      { id: 4, label: 'Avg Response Time', targetValue: 30, currentValue: 0, suffix: ' min.' }
    ]);

    let observer = null;

    const animateCounters = () => {
      if (hasAnimated.value) return;
      hasAnimated.value = true;

      stats.value.forEach(stat => {
        const duration = 2000;
        const steps = 50;
        const stepTime = duration / steps;
        const increment = stat.targetValue / steps;
        let step = 0;

        const timer = setInterval(() => {
          step++;
          if (step >= steps) {
            stat.currentValue = stat.targetValue;
            clearInterval(timer);
          } else {
            stat.currentValue = Math.floor(increment * step);
          }
        }, stepTime);
      });
    };

    onMounted(() => {
      if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
        observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              animateCounters();
              if (observer && statsSection.value) {
                observer.unobserve(statsSection.value);
              }
            }
          });
        }, { threshold: 0.1 });

        if (statsSection.value) {
          observer.observe(statsSection.value);
        }
      } else {
        animateCounters();
      }
    });

    onUnmounted(() => {
      if (observer && statsSection.value) {
        observer.disconnect();
      }
    });

    return {
      statsSection,
      stats
    };
  }
};
</script>

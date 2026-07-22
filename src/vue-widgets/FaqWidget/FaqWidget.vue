<template>
  <div class="w-full max-w-4xl mx-auto px-4 py-6">
    <!-- Controls Block -->
    <div class="mb-10 flex flex-col md:flex-row gap-6 justify-between items-center">
      <!-- Search Input -->
      <div class="relative w-full md:w-80">
        <input 
          v-model="searchQuery" 
          type="text" 
          placeholder="Search questions..." 
          class="w-full px-5 py-3.5 pl-12 rounded-full border focus:outline-none focus:ring-2 focus:ring-brand-gold transition-all duration-300 font-medium"
          :class="theme === 'dark'
            ? 'bg-brand-purple-dark/60 border-brand-gold/45 text-brand-cream placeholder-brand-cream/50 focus:border-brand-gold'
            : 'bg-brand-cream-dark/30 border-brand-purple/30 text-brand-purple placeholder-brand-purple/50 focus:border-brand-purple'"
        />
        <span class="absolute left-4 top-1/2 -translate-y-1/2 text-brand-gold text-lg">🔍</span>
      </div>

      <!-- Categories Filter Chips -->
      <div class="flex flex-wrap gap-2 justify-center">
        <button 
          v-for="cat in categories" 
          :key="cat" 
          @click="selectCategory(cat)"
          class="px-4 py-2 rounded-full border text-xs md:text-sm font-bold transition-all duration-300 cursor-pointer shadow-sm"
          :class="selectedCategory === cat 
            ? 'bg-brand-gold text-brand-purple border-brand-gold shadow-md' 
            : (theme === 'dark' 
                ? 'border-brand-gold/25 bg-transparent text-brand-cream-dark hover:border-brand-gold' 
                : 'border-brand-purple/20 bg-transparent text-brand-purple hover:border-brand-gold')"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <!-- Accordion List -->
    <div v-if="filteredFaqs.length > 0" class="space-y-4">
      <div 
        v-for="faq in filteredFaqs" 
        :key="faq.id" 
        class="border rounded-card overflow-hidden transition-all duration-300"
        :class="theme === 'dark'
          ? (activeFaqId === faq.id ? 'bg-brand-purple/30 border-brand-gold/70' : 'bg-brand-purple-dark/30 border-brand-gold/20')
          : (activeFaqId === faq.id ? 'bg-brand-cream-dark/40 border-brand-purple/60' : 'bg-brand-cream/60 border-brand-gold/30')"
      >
        <!-- Header Button -->
        <button 
          @click="toggleFaq(faq.id)" 
          class="w-full px-6 py-5 flex justify-between items-center text-left focus:outline-none cursor-pointer"
        >
          <span 
            class="font-serif font-bold text-base md:text-lg pr-4"
            :class="theme === 'dark' ? 'text-brand-gold' : 'text-brand-purple'"
          >
            {{ faq.question }}
          </span>
          <span 
            class="text-brand-gold font-bold text-2xl transition-transform duration-300 select-none flex-shrink-0"
            :style="{ transform: activeFaqId === faq.id ? 'rotate(45deg)' : 'rotate(0deg)' }"
          >
            +
          </span>
        </button>

        <!-- Content Panel -->
        <div 
          class="overflow-hidden transition-all duration-500"
          :style="{ maxHeight: activeFaqId === faq.id ? '300px' : '0px' }"
        >
          <div 
            class="px-6 pb-6 pt-2 text-sm md:text-base leading-relaxed border-t border-brand-gold/15"
            :class="theme === 'dark' ? 'text-brand-cream-dark' : 'text-gray-800'"
          >
            {{ faq.answer }}
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-else class="text-center py-16">
      <p 
        class="font-serif italic text-lg"
        :class="theme === 'dark' ? 'text-brand-cream-dark/70' : 'text-gray-600'"
      >
        No questions match your query. Try searching another phrase.
      </p>
    </div>
  </div>
</template>

<script>
import { ref, computed } from 'vue';

export default {
  name: 'FaqWidget',
  props: {
    faqData: {
      type: Array,
      required: true
    },
    theme: {
      type: String,
      default: 'light'
    }
  },
  setup(props) {
    const activeFaqId = ref(null);
    const searchQuery = ref('');
    const selectedCategory = ref('All');

    const categories = ['All', 'General', 'The Consultation Process', 'Services & Remedies', 'Privacy & Trust', 'Payments'];

    const selectCategory = (cat) => {
      selectedCategory.value = cat;
      activeFaqId.value = null; // Reset open accordion
    };

    const toggleFaq = (id) => {
      activeFaqId.value = activeFaqId.value === id ? null : id;
    };

    const filteredFaqs = computed(() => {
      return props.faqData.filter(faq => {
        const matchesCategory = selectedCategory.value === 'All' || faq.category === selectedCategory.value;
        const matchesSearch = faq.question.toLowerCase().includes(searchQuery.value.toLowerCase()) || 
                              faq.answer.toLowerCase().includes(searchQuery.value.toLowerCase());
        return matchesCategory && matchesSearch;
      });
    });

    return {
      activeFaqId,
      searchQuery,
      selectedCategory,
      categories,
      selectCategory,
      toggleFaq,
      filteredFaqs
    };
  }
};
</script>

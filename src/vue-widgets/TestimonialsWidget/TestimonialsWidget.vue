<template>
  <div class="relative w-full max-w-6xl mx-auto px-4 py-6 group">
    <!-- Swiper Container -->
    <div ref="swiperRef" class="swiper overflow-hidden relative pb-12">
      <div class="swiper-wrapper">
        <div 
          v-for="item in testimonials" 
          :key="item.id" 
          class="swiper-slide h-auto"
        >
          <div 
            class="p-6 rounded-card border flex flex-col justify-between h-full min-h-[250px] relative overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md"
            :class="theme === 'dark'
              ? 'bg-brand-purple/40 border-brand-gold/30 hover:border-brand-gold/60'
              : 'bg-brand-cream/60 border-brand-purple/20 hover:border-brand-purple/50'"
          >
            <!-- Background glow -->
            <div class="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-brand-gold/5 blur-2xl"></div>
            
            <div>
              <!-- Rating Stars -->
              <div class="flex gap-1 text-brand-gold mb-4">
                <span v-for="star in item.rating" :key="star" class="text-lg">★</span>
              </div>
              <!-- Quote -->
              <p 
                class="font-serif italic text-base leading-relaxed mb-6"
                :class="theme === 'dark' ? 'text-brand-cream-dark' : 'text-gray-800'"
              >
                "{{ item.quote }}"
              </p>
            </div>

            <!-- Author Info -->
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-brand-purple text-brand-gold flex items-center justify-center font-serif font-bold border border-brand-gold/30">
                {{ item.imagePlaceholder }}
              </div>
              <div>
                <h4 
                  class="font-serif font-bold text-sm"
                  :class="theme === 'dark' ? 'text-brand-gold' : 'text-brand-purple'"
                >
                  {{ item.name }}
                </h4>
                <p class="text-[10px] text-brand-orange uppercase tracking-wider font-semibold">{{ item.service }} • {{ item.location }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Custom styled Pagination dots -->
      <div class="custom-pagination absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2 z-10"></div>
    </div>

    <!-- Custom styled Navigation buttons (visible on hover) -->
    <button 
      class="custom-prev absolute left-[-15px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-brand-gold/30 bg-brand-cream dark:bg-brand-purple-dark text-brand-gold flex items-center justify-center font-bold hover:bg-brand-gold hover:text-brand-purple transition-all duration-300 shadow-md opacity-0 group-hover:opacity-100 z-20 cursor-pointer"
      aria-label="Previous slide"
    >
      ‹
    </button>
    <button 
      class="custom-next absolute right-[-15px] top-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-brand-gold/30 bg-brand-cream dark:bg-brand-purple-dark text-brand-gold flex items-center justify-center font-bold hover:bg-brand-gold hover:text-brand-purple transition-all duration-300 shadow-md opacity-0 group-hover:opacity-100 z-20 cursor-pointer"
      aria-label="Next slide"
    >
      ›
    </button>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue';
import Swiper from 'swiper';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

export default {
  name: 'TestimonialsWidget',
  props: {
    testimonialsData: {
      type: Array,
      required: true
    },
    theme: {
      type: String,
      default: 'light'
    }
  },
  setup(props) {
    const swiperRef = ref(null);
    const testimonials = ref(props.testimonialsData);

    onMounted(() => {
      if (swiperRef.value) {
        new Swiper(swiperRef.value, {
          modules: [Navigation, Pagination, Autoplay],
          slidesPerView: 1,
          spaceBetween: 24,
          autoplay: {
            delay: 5000,
            disableOnInteraction: false,
            pauseOnMouseEnter: true
          },
          pagination: {
            el: '.custom-pagination',
            clickable: true,
            bulletClass: 'w-2.5 h-2.5 rounded-full bg-brand-purple/20 dark:bg-brand-cream/20 cursor-pointer transition-all duration-300',
            bulletActiveClass: '!bg-brand-gold !w-6'
          },
          navigation: {
            nextEl: '.custom-next',
            prevEl: '.custom-prev'
          },
          breakpoints: {
            768: {
              slidesPerView: 2
            },
            1024: {
              slidesPerView: 3
            }
          }
        });
      }
    });

    return {
      swiperRef,
      testimonials
    };
  }
};
</script>

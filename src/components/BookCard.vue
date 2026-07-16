<script setup>
import { computed } from 'vue'

const props = defineProps({
  book: { type: Object, required: true },
})

const emit = defineEmits(['click'])

const discountPercent = computed(() => {
  if (!props.book.originalPrice) return null
  return Math.round((1 - props.book.price / props.book.originalPrice) * 100)
})

function getWhatsAppMessage(book) {
  const text = `Halo, saya tertarik dengan buku *${book.title}* (${book.author}). Apakah masih tersedia?`
  return `https://wa.me/6281234567890?text=${encodeURIComponent(text)}`
}

const stars = computed(() => {
  const full = Math.floor(props.book.rating)
  const half = props.book.rating % 1 >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return { full, half, empty }
})
</script>

<template>
  <div class="card-book group relative flex cursor-pointer flex-col" @click="emit('click', book.id)">
    <!-- Badges -->
    <badge-new v-if="book.isNew" />
    <badge-limited v-if="book.isLimited">Stok Terbatas</badge-limited>

    <!-- Cover Image -->
    <div class="relative aspect-[5/7] overflow-hidden bg-navy-100">
      <img
        :src="book.cover"
        :alt="book.title"
        class="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        loading="lazy"
      />
      <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 transition group-hover:opacity-100"></div>
    </div>

    <!-- Info -->
    <div class="flex flex-1 flex-col gap-1.5 p-4">
      <!-- Category tag -->
      <span class="text-xs font-semibold uppercase tracking-wider text-amber-600">{{ book.category }}</span>

      <!-- Title -->
      <h3 class="font-display text-base font-bold leading-tight text-navy-800 line-clamp-2 group-hover:text-amber-700 transition-colors">
        {{ book.title }}
      </h3>

      <!-- Author -->
      <p class="text-sm text-navy-500">{{ book.author }}</p>

      <!-- Rating + Sold -->
      <div class="mt-1 flex items-center gap-2 text-xs text-navy-500">
        <div class="flex items-center gap-0.5 text-amber-500">
          <svg v-for="i in stars.full" :key="'f'+i" class="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <svg v-if="stars.half" class="h-3.5 w-3.5 fill-current" viewBox="0 0 20 20"><defs><linearGradient id="half"><stop offset="50%" stop-color="currentColor"/><stop offset="50%" stop-color="#D1D5DB"/></linearGradient></defs><path fill="url(#half)" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          <svg v-for="i in stars.empty" :key="'e'+i" class="h-3.5 w-3.5 fill-gray-300" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
        </div>
        <span>{{ book.rating }}</span>
        <span class="text-navy-300">•</span>
        <span class="font-medium text-navy-600">{{ book.soldCount.toLocaleString() }} terjual</span>
      </div>

      <!-- Price -->
      <div class="mt-auto flex items-baseline gap-2 pt-2">
        <span class="font-display text-xl font-bold text-navy-900">Rp{{ book.price.toLocaleString() }}</span>
        <span v-if="book.originalPrice" class="text-sm text-gray-400 line-through">Rp{{ book.originalPrice.toLocaleString() }}</span>
        <span v-if="discountPercent" class="rounded bg-red-100 px-1.5 py-0.5 text-xs font-bold text-red-600">-{{ discountPercent }}%</span>
      </div>
    </div>
  </div>
</template>

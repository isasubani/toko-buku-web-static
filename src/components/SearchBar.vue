<script setup>
import { ref } from 'vue'

const props = defineProps({
  categories: { type: Array, required: true },
  activeCategory: { type: String, default: 'Semua' },
  searchQuery: { type: String, default: '' },
})

const emit = defineEmits(['update:activeCategory', 'update:searchQuery'])

const localSearch = ref(props.searchQuery)

function selectCategory(cat) {
  emit('update:activeCategory', cat)
}

function onSearchInput() {
  emit('update:searchQuery', localSearch.value)
}
</script>

<template>
  <div class="space-y-4">
    <!-- Search Bar -->
    <div class="relative mx-auto max-w-xl">
      <svg class="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
      <input
        v-model="localSearch"
        @input="onSearchInput"
        type="text"
        placeholder="Cari judul buku, penulis, atau kategori..."
        class="w-full rounded-xl border-2 border-navy-200 bg-white py-3.5 pl-12 pr-4 text-sm text-navy-800 placeholder-navy-400 shadow-sm outline-none transition focus:border-amber-500 focus:shadow-md"
      />
      <button
        v-if="localSearch"
        @click="localSearch = ''; onSearchInput()"
        class="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-navy-400 hover:bg-navy-100 hover:text-navy-600"
      >
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Category Filters -->
    <div class="flex flex-wrap justify-center gap-2">
      <button
        v-for="cat in categories"
        :key="cat"
        @click="selectCategory(cat)"
        class="rounded-full px-4 py-2 text-sm font-medium transition-all duration-200"
        :class="activeCategory === cat
          ? 'bg-navy-900 text-white shadow-md'
          : 'bg-white text-navy-600 ring-1 ring-navy-200 hover:bg-navy-50 hover:ring-amber-400'"
      >
        {{ cat }}
      </button>
    </div>
  </div>
</template>

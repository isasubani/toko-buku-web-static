<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const isMenuOpen = ref(false)
const searchQuery = ref('')

const navLinks = [
  { label: 'Beranda', path: '/' },
  { label: 'Katalog', path: '/#katalog' },
]

const emit = defineEmits(['search'])

function doSearch() {
  if (searchQuery.value.trim()) {
    router.push('/')
    setTimeout(() => {
      emit('search', searchQuery.value.trim())
    }, 100)
  }
}

function toggleMenu() {
  isMenuOpen.value = !isMenuOpen.value
}

function goHome() {
  searchQuery.value = ''
  router.push('/')
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-navy-700/20 bg-navy-900 shadow-lg">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
      <!-- Logo -->
      <button @click="goHome" class="flex items-center gap-2 text-white hover:opacity-90">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 font-display text-xl font-bold text-white shadow">
          B
        </div>
        <span class="font-display text-xl font-bold text-white">Book Catalog</span>
      </button>

      <!-- Desktop Nav -->
      <nav class="hidden items-center gap-6 md:flex">
        <router-link
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="text-sm font-medium text-navy-200 transition hover:text-amber-400"
          active-class="text-amber-400"
        >
          {{ link.label }}
        </router-link>
        <div class="relative ml-4">
          <input
            v-model="searchQuery"
            @keyup.enter="doSearch"
            type="text"
            placeholder="Cari buku..."
            class="w-48 rounded-lg bg-navy-800/50 px-4 py-2 pl-10 text-sm text-white placeholder-navy-400 outline-none ring-1 ring-navy-600 transition focus:ring-amber-500 lg:w-56"
          />
          <svg class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </nav>

      <!-- Mobile Hamburger -->
      <button @click="toggleMenu" class="text-white md:hidden">
        <svg class="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="border-t border-navy-700/30 bg-navy-800 px-4 py-4 md:hidden">
      <div class="mb-4">
        <div class="relative">
          <input
            v-model="searchQuery"
            @keyup.enter="isMenuOpen = false; doSearch()"
            type="text"
            placeholder="Cari buku..."
            class="w-full rounded-lg bg-navy-700/50 px-4 py-2.5 pl-10 text-sm text-white placeholder-navy-400 outline-none ring-1 ring-navy-600 transition focus:ring-amber-500"
          />
          <svg class="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>
      <nav class="flex flex-col gap-3">
        <router-link
          v-for="link in navLinks"
          :key="link.path"
          :to="link.path"
          class="text-sm font-medium text-navy-200 transition hover:text-amber-400"
          @click="isMenuOpen = false"
        >
          {{ link.label }}
        </router-link>
      </nav>
    </div>
  </header>
</template>

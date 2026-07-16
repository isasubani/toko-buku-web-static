<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import SearchBar from '../components/SearchBar.vue'
import BookCard from '../components/BookCard.vue'
import Testimonial from '../components/Testimonial.vue'
import books, { categories } from '../data/books.js'

const router = useRouter()
const activeCategory = ref('Semua')
const searchQuery = ref('')

const filteredBooks = computed(() => {
  return books.filter((book) => {
    const matchCategory = activeCategory.value === 'Semua' || book.category === activeCategory.value
    const query = searchQuery.value.toLowerCase().trim()
    const matchSearch =
      !query ||
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query) ||
      book.category.toLowerCase().includes(query)
    return matchCategory && matchSearch
  })
})

function goToDetail(id) {
  router.push(`/book/${id}`)
}

function handleSearchFromNav(q) {
  searchQuery.value = q
  document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div>
    <!-- ============ HERO ============ -->
    <section class="relative overflow-hidden bg-navy-900">
      <!-- Decorative circles -->
      <div class="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl"></div>
      <div class="pointer-events-none absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-amber-500/5 blur-3xl"></div>

      <div class="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div class="mx-auto max-w-3xl text-center">
          <!-- Badge -->
          <div class="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-500/20 px-4 py-1.5 text-sm font-medium text-amber-400">
            <span class="h-2 w-2 rounded-full bg-amber-400 animate-pulse"></span>
            <span>1.500+ buku terjual bulan ini</span>
          </div>

          <h1 class="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Temukan Buku
            <span class="text-amber-400">Favoritmu</span>
          </h1>
          <p class="mt-4 text-lg leading-relaxed text-navy-300 sm:text-xl">
            Jelajahi koleksi buku terbaik. Dari novel hingga self-development —
            pesan langsung via WhatsApp, tanpa ribet.
          </p>

          <!-- CTA Buttons -->
          <div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a href="#katalog" class="btn-accent rounded-xl px-8 py-3.5 text-base shadow-lg">
              <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              Lihat Katalog
            </a>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-wa rounded-xl px-8 py-3.5 text-base"
            >
              <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat Admin
            </a>
          </div>

          <!-- Stats -->
          <div class="mt-12 grid grid-cols-3 gap-6 border-t border-navy-700/40 pt-8">
            <div>
              <p class="font-display text-2xl font-bold text-white sm:text-3xl">1.500+</p>
              <p class="mt-1 text-xs text-navy-400 sm:text-sm">Buku Terjual</p>
            </div>
            <div>
              <p class="font-display text-2xl font-bold text-white sm:text-3xl">500+</p>
              <p class="mt-1 text-xs text-navy-400 sm:text-sm">Pembeli Puas</p>
            </div>
            <div>
              <p class="font-display text-2xl font-bold text-white sm:text-3xl">8</p>
              <p class="mt-1 text-xs text-navy-400 sm:text-sm">Koleksi Buku</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ CATALOG ============ -->
    <section id="katalog" class="py-12 sm:py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="text-center">
          <span class="text-sm font-semibold uppercase tracking-widest text-amber-600">Katalog</span>
          <h2 class="section-heading mt-1">Jelajahi Koleksi Buku</h2>
          <p class="mt-2 text-navy-500">Temukan buku yang kamu cari dengan mudah</p>
        </div>

        <!-- Search + Filters -->
        <div class="mt-8">
          <SearchBar
            :categories="categories"
            v-model:activeCategory="activeCategory"
            v-model:searchQuery="searchQuery"
          />
        </div>

        <!-- Empty State -->
        <div v-if="filteredBooks.length === 0" class="mt-12 text-center">
          <svg class="mx-auto h-16 w-16 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <p class="mt-4 text-lg font-semibold text-navy-600">Buku tidak ditemukan</p>
          <p class="mt-1 text-sm text-navy-400">Coba ubah kata kunci atau pilih kategori lain</p>
          <button
            @click="activeCategory = 'Semua'; searchQuery = ''"
            class="mt-4 text-sm font-semibold text-amber-600 hover:text-amber-700 underline underline-offset-2"
          >
            Reset filter
          </button>
        </div>

        <!-- Book Grid -->
        <div v-else class="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          <BookCard
            v-for="book in filteredBooks"
            :key="book.id"
            :book="book"
            @click="goToDetail"
          />
        </div>
      </div>
    </section>

    <!-- ============ HOW TO ORDER ============ -->
    <section class="bg-white py-16">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 class="section-heading text-center">Cara Pesan</h2>
        <p class="mt-2 text-center text-navy-500">3 langkah mudah, langsung jadi!</p>

        <div class="mt-10 grid gap-8 md:grid-cols-3">
          <div class="text-center">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-100 text-xl font-bold text-navy-700">1</div>
            <h3 class="mt-4 font-display text-lg font-bold text-navy-800">Pilih Buku</h3>
            <p class="mt-2 text-sm text-navy-500">Jelajahi katalog dan pilih buku yang kamu suka</p>
          </div>
          <div class="text-center">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-100 text-xl font-bold text-navy-700">2</div>
            <h3 class="mt-4 font-display text-lg font-bold text-navy-800">Klik "Pesan"</h3>
            <p class="mt-2 text-sm text-navy-500">Klik tombol Pesan, otomatis terhubung ke WhatsApp</p>
          </div>
          <div class="text-center">
            <div class="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-navy-100 text-xl font-bold text-navy-700">3</div>
            <h3 class="mt-4 font-display text-lg font-bold text-navy-800">Konfirmasi</h3>
            <p class="mt-2 text-sm text-navy-500">Admin akan konfirmasi stok & pengiriman lewat chat</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============ TESTIMONIALS ============ -->
    <Testimonial />
  </div>
</template>

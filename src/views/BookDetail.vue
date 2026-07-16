<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import books from '../data/books.js'

const route = useRoute()
const router = useRouter()

const book = computed(() => books.find((b) => b.id === Number(route.params.id)))

const similarBooks = computed(() => {
  if (!book.value) return []
  return books
    .filter((b) => b.id !== book.value.id && b.category === book.value.category)
    .slice(0, 3)
})

const discountPercent = computed(() => {
  if (!book.value?.originalPrice) return null
  return Math.round((1 - book.value.price / book.value.originalPrice) * 100)
})

const stars = computed(() => {
  if (!book.value) return { full: 0, half: 0, empty: 5 }
  const full = Math.floor(book.value.rating)
  const half = book.value.rating % 1 >= 0.5 ? 1 : 0
  const empty = 5 - full - half
  return { full, half, empty }
})

function getWhatsAppMessage() {
  if (!book.value) return '#'
  const text = `Halo, saya tertarik dengan buku%0A📖 *${book.value.title}*%0A✍️ ${book.value.author}%0A💰 Rp${book.value.price.toLocaleString()}%0A%0AApakah masih tersedia?`
  return `https://wa.me/6281234567890?text=${text}`
}

function goToDetail(id) {
  router.push(`/book/${id}`)
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function back() {
  router.push('/')
}

// 404 handler
const notFound = computed(() => !book.value)
</script>

<template>
  <!-- 404 State -->
  <div v-if="notFound" class="flex flex-col items-center justify-center py-24 text-center">
    <svg class="h-20 w-20 text-navy-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"/>
    </svg>
    <h2 class="mt-4 font-display text-2xl font-bold text-navy-700">Buku Tidak Ditemukan</h2>
    <p class="mt-2 text-navy-500">Halaman yang kamu cari tidak tersedia</p>
    <button @click="back" class="btn-accent mt-6">Kembali ke Katalog</button>
  </div>

  <!-- Book Detail -->
  <div v-else class="py-8 sm:py-12">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <!-- Breadcrumb -->
      <button @click="back" class="mb-6 inline-flex items-center gap-1 text-sm font-medium text-navy-500 hover:text-navy-700 transition-colors">
        <svg class="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/></svg>
        Kembali ke Katalog
      </button>

      <div class="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <!-- Left: Cover -->
        <div class="relative mx-auto max-w-sm lg:max-w-full">
          <div
            class="relative aspect-[5/7] overflow-hidden rounded-2xl shadow-xl"
          >
            <img
              :src="book.cover"
              :alt="book.title"
              class="h-full w-full object-cover"
            />
          </div>

          <!-- Badges on cover -->
          <badge-new v-if="book.isNew" class="absolute top-4 left-4 text-sm px-4 py-1.5" />
          <badge-limited v-if="book.isLimited" class="absolute top-4 right-4 text-sm px-4 py-1.5" />
        </div>

        <!-- Right: Info -->
        <div class="flex flex-col gap-4">
          <!-- Category -->
          <span class="text-sm font-semibold uppercase tracking-widest text-amber-600">{{ book.category }}</span>

          <!-- Title -->
          <h1 class="font-display text-3xl font-bold leading-tight text-navy-900 sm:text-4xl">{{ book.title }}</h1>

          <!-- Author -->
          <p class="text-lg text-navy-500">oleh <span class="font-semibold text-navy-700">{{ book.author }}</span></p>

          <!-- Rating + Sold -->
          <div class="flex flex-wrap items-center gap-3">
            <div class="flex items-center gap-0.5 text-amber-500">
              <svg v-for="i in stars.full" :key="'f'+i" class="h-5 w-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <svg v-if="stars.half" class="h-5 w-5 fill-current" viewBox="0 0 20 20"><path fill="currentColor" d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <svg v-for="i in stars.empty" :key="'e'+i" class="h-5 w-5 fill-gray-300" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            </div>
            <span class="font-semibold text-navy-700">{{ book.rating }}</span>
            <span class="text-navy-300">•</span>
            <span class="font-medium text-navy-600">{{ book.soldCount.toLocaleString() }} buku terjual</span>
          </div>

          <!-- Price -->
          <div class="flex items-baseline gap-3 border-y border-navy-100 py-4">
            <span class="font-display text-3xl font-bold text-navy-900">Rp{{ book.price.toLocaleString() }}</span>
            <span v-if="book.originalPrice" class="text-lg text-gray-400 line-through">Rp{{ book.originalPrice.toLocaleString() }}</span>
            <span v-if="discountPercent" class="rounded-lg bg-red-100 px-3 py-1 text-sm font-bold text-red-600">Hemat {{ discountPercent }}%</span>
          </div>

          <!-- Stock -->
          <div class="flex items-center gap-2 text-sm">
            <svg v-if="book.stock > 5" class="h-4 w-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
            <svg v-else class="h-4 w-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01"/></svg>
            <span v-if="book.stock > 5" class="text-emerald-700 font-medium">Stok tersedia</span>
            <span v-else class="text-amber-700 font-medium">Sisa {{ book.stock }} buku — segera pesan!</span>
          </div>

          <!-- Description -->
          <div>
            <h3 class="font-display text-lg font-bold text-navy-800">Tentang Buku Ini</h3>
            <p class="mt-2 leading-relaxed text-navy-600">{{ book.description }}</p>
          </div>

          <!-- Benefits -->
          <div>
            <h3 class="font-display text-lg font-bold text-navy-800">Kenapa Buku Ini Layak Dibaca?</h3>
            <ul class="mt-2 space-y-2">
              <li v-for="(benefit, i) in book.benefits" :key="i" class="flex items-start gap-2">
                <svg class="mt-0.5 h-5 w-5 flex-shrink-0 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                <span class="text-sm text-navy-600">{{ benefit }}</span>
              </li>
            </ul>
          </div>

          <!-- CTA -->
          <div class="mt-4 space-y-3">
            <a
              :href="getWhatsAppMessage()"
              target="_blank"
              rel="noopener noreferrer"
              class="btn-wa flex w-full items-center justify-center gap-3 rounded-xl py-4 text-base shadow-lg hover:shadow-xl transition-all"
            >
              <svg class="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span class="font-bold">Pesan via WhatsApp</span>
            </a>
            <p class="text-center text-xs text-navy-400">Kamu akan diarahkan ke WhatsApp. Admin akan merespon cepat!</p>
          </div>
        </div>
      </div>

      <!-- ============ CROSS-SELL ============ -->
      <div v-if="similarBooks.length > 0" class="mt-16 border-t border-navy-100 pt-10">
        <h2 class="section-heading">Buku Serupa</h2>
        <p class="mt-1 text-navy-500">Mungkin kamu juga suka buku-buku ini</p>

        <div class="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div
            v-for="similar in similarBooks"
            :key="similar.id"
            @click="goToDetail(similar.id)"
            class="card-book group flex cursor-pointer gap-4 p-3"
          >
            <div class="aspect-[5/7] w-24 flex-shrink-0 overflow-hidden rounded-lg bg-navy-100 sm:w-28">
              <img
                :src="similar.cover"
                :alt="similar.title"
                class="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
            <div class="flex flex-col justify-center gap-1">
              <span class="text-xs font-semibold uppercase tracking-wider text-amber-600">{{ similar.category }}</span>
              <h3 class="font-display text-sm font-bold leading-tight text-navy-800 line-clamp-2 group-hover:text-amber-700">{{ similar.title }}</h3>
              <p class="text-xs text-navy-500">{{ similar.author }}</p>
              <p class="font-display text-base font-bold text-navy-900">Rp{{ similar.price.toLocaleString() }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const testimonials = [
  {
    name: 'Sari Dewi',
    text: 'Bukunya original, packing rapi banget. Udah 3x beli di sini, selalu puas!',
    rating: 5,
  },
  {
    name: 'Andi Pratama',
    text: 'Prosesnya gampang, tinggal klik WA langsung chat. Besoknya udah sampai.',
    rating: 5,
  },
  {
    name: 'Rina Wijaya',
    text: 'Koleksi bukunya lengkap banget, dapet rekomendasi bagus dari katalognya.',
    rating: 5,
  },
]
</script>

<template>
  <section class="bg-white py-16">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h2 class="section-heading text-center">Apa Kata Pembeli?</h2>
      <p class="mt-2 text-center text-navy-500">Lebih dari 1.500+ pelanggan sudah percaya belanja di sini</p>

      <div class="mt-10 grid gap-6 md:grid-cols-3">
        <div
          v-for="(item, i) in testimonials"
          :key="i"
          class="rounded-xl border border-navy-100 bg-cream-50 p-6 shadow-sm"
        >
          <div class="flex gap-1 text-amber-500">
            <svg v-for="s in item.rating" :key="s" class="h-5 w-5 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
          </div>
          <p class="mt-3 text-sm leading-relaxed text-navy-700 italic">"{{ item.text }}"</p>
          <p class="mt-3 text-xs font-semibold text-navy-500">— {{ item.name }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

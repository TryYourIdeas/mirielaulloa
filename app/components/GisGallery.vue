<template>
  <section id="gis" class="mx-auto max-w-5xl px-4 py-20">
    <h2 class="mb-8 text-2xl font-bold text-gray-900">GIS Works</h2>
    <div class="relative overflow-hidden rounded-lg border border-gray-200">
      <img
        :src="images[activeIndex].src"
        :alt="images[activeIndex].alt"
        class="h-80 w-full object-cover"
      >
      <p class="bg-gray-50 px-4 py-2 text-sm text-gray-600">
        {{ images[activeIndex].caption }}
      </p>
    </div>
    <div class="mt-4 flex justify-center gap-2">
      <button
        v-for="(image, index) in images"
        :key="image.src"
        type="button"
        class="h-2.5 w-2.5 rounded-full"
        :class="index === activeIndex ? 'bg-blue-600' : 'bg-gray-300'"
        :aria-label="`Show image ${index + 1}`"
        :aria-current="index === activeIndex"
        @click="activeIndex = index"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
interface GisImage {
  src: string
  alt: string
  caption: string
}

const images: GisImage[] = Array.from({ length: 6 }, (_, i) => ({
  src: `https://placehold.co/800x400?text=GIS+Map+${i + 1}`,
  alt: `Placeholder GIS map ${i + 1}`,
  caption: `Placeholder caption for map ${i + 1}`,
}))

const activeIndex = ref(0)
</script>

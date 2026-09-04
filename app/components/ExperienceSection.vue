<template>
  <section id="experience" class="mx-auto max-w-5xl px-4 py-20">
    <h2 class="mb-4 text-2xl font-bold text-gray-900">Experience</h2>
    <p class="mb-6 max-w-2xl text-gray-600">
      Placeholder professional summary: geologist and GIS specialist with experience in
      mineral mapping and geospatial data analysis.
    </p>
    <ul class="flex flex-wrap gap-2">
      <li
        v-for="skill in skills"
        :key="skill"
        class="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700"
      >
        {{ skill }}
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
const skills = ['QGIS', 'Micromine', 'Excel', 'Geological Mapping', 'Remote Sensing']
</script>

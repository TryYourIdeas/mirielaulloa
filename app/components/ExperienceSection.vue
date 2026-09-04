<template>
  <section id="experience" class="mx-auto max-w-5xl px-4 py-20">
    <h2 class="mb-4 text-2xl font-bold text-gray-900">Experience</h2>
    <p class="mb-6 max-w-2xl text-gray-600">
      Geologist, Master of Science, and GIS specialist with experience mapping geological
      and mineral resources; preparing and updating geological and mining plans; and
      compiling, standardizing, and analyzing technical data with GIS.
    </p>
    <ul class="mb-6 flex flex-wrap gap-2">
      <li
        v-for="skill in skills"
        :key="skill"
        class="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700"
      >
        {{ skill }}
      </li>
    </ul>
    <div class="max-w-2xl space-y-3 text-gray-600">
      <h3 class="font-semibold text-gray-900">Freelancer Geologist</h3>
      <p>
        <a href="https://spatialnode.net/mirielaus" target="_blank" rel="noopener" class="text-blue-600 hover:underline">
          Digital Maps Creation
        </a>
      </p>
      <h3 class="font-semibold text-gray-900">Chief of Applied Geology Department, Sernageomin (Chile)</h3>
      <ul class="list-disc space-y-1 pl-5">
        <li>
          <a href="https://twitter.com/sernageomin/status/834416367130517506" target="_blank" rel="noopener" class="text-blue-600 hover:underline">
            Natural disaster management: Chile
          </a>
        </li>
        <li>
          <a href="https://www.sernageomin.cl/sernageomin-visita-guyana-para-desarrollar-proyecto-de-cartografia-geoquimica-y-metalogenesis/" target="_blank" rel="noopener" class="text-blue-600 hover:underline">
            Technical assistance for geological mapping: Guyana
          </a>
        </li>
      </ul>
      <ul class="list-disc space-y-1 pl-5">
        <li>Geological mapping of granites and associated mineralizations (IGP)</li>
        <li>Mineralogical and petrological characterization (IGP)</li>
        <li>Geological map of Cuba at scale 1:100,000 (IGP)</li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
const skills = ['QGIS', 'Excel', 'Access', 'Micromine', 'Geosciences ANALYST']
</script>

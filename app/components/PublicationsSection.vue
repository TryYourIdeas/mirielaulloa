<template>
  <section id="publications" class="bg-gray-50 px-4 py-20">
    <div class="mx-auto max-w-5xl">
      <h2 class="mb-6 text-2xl font-bold text-gray-900">Publications</h2>
      <ul class="space-y-3">
        <li v-for="pub in publications" :key="pub.title">
          <a :href="pub.url" target="_blank" rel="noopener" class="font-medium text-blue-600 hover:underline">
            {{ pub.title }}
          </a>
          <span class="text-sm text-gray-500"> &mdash; {{ pub.venue }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Publication {
  title: string
  venue: string
  url: string
}

const publications: Publication[] = [
  {
    title: 'Database Structure for Metallogenic Mining Forms',
    venue: 'Sernageomin',
    url: 'https://biblioteca.sernageomin.cl/opac/datafiles/12993_v4_S13_024.pdf',
  },
  {
    title: 'Main Features of Chilean Mineral Deposit Database',
    venue: 'Sernageomin',
    url: 'https://biblioteca.sernageomin.cl/opac/datafiles/14127_pp_972_974.pdf',
  },
  {
    title: 'Implementing a GIS Solution for Registering Mineral Deposits in Chile',
    venue: 'Sernageomin',
    url: 'https://biblioteca.sernageomin.cl/opac/datafiles/14905_v2_pp_141_144.pdf',
  },
  {
    title: 'Product Owner for a GIS for Geological Exploration: Chile',
    venue: 'Sernageomin',
    url: 'https://www.comisionminera.com/documentacion/category/102-de-la-exploracion-de-minerales-al-estudio-de-perfil-o-diagnostico-22-nov?download=952:4-sistema-informacion-sigex-m-ulloa-sernageomin',
  },
  {
    title: 'The La Unión Au ± Cu Prospect, Camagüey District, Cuba: Fluid Inclusion and Stable Isotope Evidence for Ore-Forming Processes',
    venue: 'Mineralium Deposita',
    url: 'https://link.springer.com/article/10.1007/s00126-010-0313-8',
  },
]
</script>

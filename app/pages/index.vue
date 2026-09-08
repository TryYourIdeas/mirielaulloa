<script setup lang="ts">
import { onMounted } from "vue";
import { useI18n } from "../composables/useI18n";

const { applyStoredPreference } = useI18n();

onMounted(() => {
  applyStoredPreference();
});
</script>

<template>
  <div class="min-h-screen">
    <Topbar />
    <main>
      <!-- Página 1 — Portada / presentación -->
      <Hero />
      <!-- Página 2 — Capacidad principal: IA + Geología + Exploración Mineral -->
      <AiSection />
      <!-- Páginas 3–6 — SIG, geoprocesamiento, mapas y trayectoria -->
      <Ways />
      <Areas />
      <Maps />
      <Journey />
      <!-- Herramientas — inmediatamente antes de la página de contacto -->
      <Tools />
      <Contact />
    </main>
    <WhatsAppFloat />
  </div>
</template>

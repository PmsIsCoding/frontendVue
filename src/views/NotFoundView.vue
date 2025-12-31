<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 p-4">
    <div class="text-center">
      <h1 class="text-9xl font-bold text-gray-300">404</h1>
      <h2 class="text-3xl font-bold text-gray-800 mt-4 mb-2">Page non trouvée</h2>
      <p class="text-gray-600 mb-8">La page que vous recherchez n'existe pas.</p>
      <Button
        label="Retour à l'accueil"
        icon="pi pi-home"
        @click="$router.push('/')"
      />
    </div>
  </div>
</template>

<script setup>
import Button from 'primevue/button'
</script>

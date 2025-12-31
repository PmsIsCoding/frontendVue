<script setup>
import { RouterView } from 'vue-router'
import { onMounted } from 'vue'
import Toast from 'primevue/toast'
import ConfirmDialog from 'primevue/confirmdialog'
import '@/utils/axios' // Initialiser les intercepteurs Axios

onMounted(() => {
  console.log('CommerceHub App initialized')
})
</script>

<template>
  <Toast position="top-right" />
  <ConfirmDialog />
  <RouterView />
</template>

<style>
/* Global styles are in style.css */
</style>

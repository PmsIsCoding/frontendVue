<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-100 p-4">
    <div class="w-full max-w-md">
      <!-- Logo -->
      <div class="text-center mb-8">
        <div class="inline-flex items-center justify-center w-16 h-16 bg-blue-600 rounded-lg mb-4">
          <i class="pi pi-shopping-cart text-white text-3xl"></i>
        </div>
        <h1 class="text-2xl font-bold text-gray-900">CommerceHub</h1>
        <p class="text-gray-600 mt-1">Système de Gestion Commercial</p>
      </div>

      <!-- Login Card -->
      <div class="bg-white rounded-lg shadow-md p-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-6">Connexion</h2>

        <!-- Message d'erreur -->
        <div v-if="errorMessage" class="mb-4 p-3 bg-red-50 border border-red-200 rounded text-red-700 text-sm">
          {{ errorMessage }}
        </div>

        <!-- Formulaire -->
        <form @submit.prevent="handleSubmit" class="space-y-4">
          <!-- Identifiant -->
          <div>
            <label for="identifiant" class="block text-sm font-medium text-gray-700 mb-1">
              Identifiant
            </label>
            <InputText
              id="identifiant"
              v-model="credentials.identifiant"
              placeholder="Votre identifiant"
              class="w-full"
              :disabled="loading"
              required
            />
          </div>

          <!-- Mot de passe -->
          <div>
            <label for="motdepasse" class="block text-sm font-medium text-gray-700 mb-1">
              Mot de passe
            </label>
            <Password
              id="motdepasse"
              v-model="credentials.motdepasse"
              placeholder="Votre mot de passe"
              :feedback="false"
              toggleMask
              class="w-full"
              :disabled="loading"
              required
            />
          </div>

          <!-- Se souvenir -->
          <div class="flex items-center justify-between">
            <div class="flex items-center">
              <Checkbox v-model="rememberMe" inputId="remember" :binary="true" />
              <label for="remember" class="ml-2 text-sm text-gray-600 cursor-pointer">
                Se souvenir de moi
              </label>
            </div>
          </div>

          <!-- Bouton de connexion -->
          <Button
            type="submit"
            label="Se connecter"
            icon="pi pi-sign-in"
            class="w-full"
            :loading="loading"
            :disabled="loading"
          />
        </form>
      </div>

      <!-- Footer -->
      <div class="text-center mt-6">
        <p class="text-sm text-gray-600">© 2025 CommerceHub</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import InputText from 'primevue/inputtext'
import Password from 'primevue/password'
import Button from 'primevue/button'
import Checkbox from 'primevue/checkbox'

const router = useRouter()
const authStore = useAuthStore()

// State
const credentials = ref({
  identifiant: '',
  motdepasse: ''
})

const rememberMe = ref(false)
const loading = ref(false)
const errorMessage = ref('')

// Methods
const handleSubmit = async () => {
  errorMessage.value = ''
  loading.value = true

  try {
    await authStore.login(credentials.value)
    
    // Redirection selon le rôle
    const userRole = authStore.userRole
    
    if (userRole === 'CAISSIER') {
      // Rediriger les caissiers vers la page de vente
      router.push({ name: 'POSVente' })
    } else {
      // Autres rôles vers le dashboard
      router.push({ name: 'Dashboard' })
    }
  } catch (error) {
    errorMessage.value = error.message || 'Erreur lors de la connexion'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
/* Styles personnalisés si nécessaire */
</style>

<template>
  <DashboardLayout>
    <!-- Welcome -->
    <div class="mb-6">
      <h2 class="text-2xl font-bold text-gray-900">Bienvenue{{ authStore.userName ? ', ' + authStore.userName : '' }}</h2>
      <p class="text-gray-600 mt-1">{{ authStore.userRole || 'Utilisateur' }}</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-chart-line text-blue-600 text-xl"></i>
            </div>
            <span class="text-sm font-medium text-green-600 flex items-center gap-1">
              <i class="pi pi-arrow-up text-xs"></i>
              12.5%
            </span>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">3,782</h3>
          <p class="text-sm text-gray-600 mt-1">Ventes du mois</p>
        </div>

        <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-dollar text-green-600 text-xl"></i>
            </div>
            <span class="text-sm font-medium text-green-600 flex items-center gap-1">
              <i class="pi pi-arrow-up text-xs"></i>
              8.2%
            </span>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">$45,230</h3>
          <p class="text-sm text-gray-600 mt-1">Revenus du mois</p>
        </div>

        <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-box text-purple-600 text-xl"></i>
            </div>
            <span class="text-sm font-medium text-yellow-600 flex items-center gap-1">
              <i class="pi pi-minus text-xs"></i>
              2.4%
            </span>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">892</h3>
          <p class="text-sm text-gray-600 mt-1">Produits en stock</p>
        </div>

        <div class="bg-white rounded-lg shadow p-6 hover:shadow-lg transition">
          <div class="flex items-center justify-between mb-4">
            <div class="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-users text-yellow-600 text-xl"></i>
            </div>
            <span class="text-sm font-medium text-green-600 flex items-center gap-1">
              <i class="pi pi-arrow-up text-xs"></i>
              5.7%
            </span>
          </div>
          <h3 class="text-2xl font-bold text-gray-900">1,325</h3>
          <p class="text-sm text-gray-600 mt-1">Clients actifs</p>
        </div>
      </div>      <!-- Charts Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <!-- Ventes Chart -->
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Ventes Mensuelles</h3>
          <div class="h-64 flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg">
            <div class="text-center text-gray-500">
              <i class="pi pi-chart-bar text-4xl mb-2"></i>
              <p class="text-sm">Graphique à venir</p>
            </div>
          </div>
        </div>

        <!-- Top Produits -->
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Produits Populaires</h3>
          <div class="space-y-4">
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <i class="pi pi-box text-blue-600"></i>
                </div>
                <div>
                  <p class="font-medium text-gray-900">Produit A</p>
                  <p class="text-sm text-gray-500">345 ventes</p>
                </div>
              </div>
              <span class="text-green-600 font-semibold">+23%</span>
            </div>
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <i class="pi pi-box text-green-600"></i>
                </div>
                <div>
                  <p class="font-medium text-gray-900">Produit B</p>
                  <p class="text-sm text-gray-500">298 ventes</p>
                </div>
              </div>
              <span class="text-green-600 font-semibold">+18%</span>
            </div>
            <div class="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <i class="pi pi-box text-purple-600"></i>
                </div>
                <div>
                  <p class="font-medium text-gray-900">Produit C</p>
                  <p class="text-sm text-gray-500">267 ventes</p>
                </div>
              </div>
              <span class="text-green-600 font-semibold">+15%</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Actions Rapides & Info -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Actions Rapides -->
        <div class="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Actions Rapides</h3>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button class="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition">
              <i class="pi pi-plus-circle text-3xl text-blue-600"></i>
              <span class="text-sm font-medium text-gray-900">Nouvelle Vente</span>
            </button>
            <button class="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:border-green-500 hover:bg-green-50 transition">
              <i class="pi pi-box text-3xl text-green-600"></i>
              <span class="text-sm font-medium text-gray-900">Ajouter Produit</span>
            </button>
            <button class="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition">
              <i class="pi pi-user-plus text-3xl text-purple-600"></i>
              <span class="text-sm font-medium text-gray-900">Nouveau Client</span>
            </button>
            <button class="flex flex-col items-center gap-2 p-4 border border-gray-200 rounded-lg hover:border-yellow-500 hover:bg-yellow-50 transition">
              <i class="pi pi-file text-3xl text-yellow-600"></i>
              <span class="text-sm font-medium text-gray-900">Rapport</span>
            </button>
          </div>
        </div>

        <!-- Info Utilisateur -->
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">Mon Compte</h3>
          <div class="space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <i class="pi pi-user text-blue-600"></i>
              </div>
              <div>
                <p class="text-xs text-gray-500">Rôle</p>
                <p class="text-sm font-medium text-gray-900">{{ authStore.userRole }}</p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <i class="pi pi-envelope text-green-600"></i>
              </div>
              <div>
                <p class="text-xs text-gray-500">Email</p>
                <p class="text-sm font-medium text-gray-900 truncate">{{ authStore.userEmail }}</p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <i class="pi pi-shield text-purple-600"></i>
              </div>
              <div>
                <p class="text-xs text-gray-500">Permissions</p>
                <p class="text-sm font-medium text-gray-900">{{ authStore.permissions?.length || 0 }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import DashboardLayout from '@/layouts/DashboardLayout.vue'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = () => {
  authStore.logout()
  router.push({ name: 'Login' })
}
</script>

<style scoped>
/* Styles personnalisés si nécessaire */
</style>

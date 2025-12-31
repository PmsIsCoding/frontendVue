<template>
  <div class="flex h-screen overflow-hidden bg-gray-100">
    <!-- Sidebar -->
    <aside
      class="fixed left-0 top-0 z-50 h-screen w-64 bg-white shadow-lg transition-transform duration-300 ease-in-out lg:translate-x-0 flex flex-col"
      :class="{ '-translate-x-full': !sidebarOpen, 'translate-x-0': sidebarOpen }"
    >
      <!-- Logo -->
      <div class="px-6 py-4 border-b flex-shrink-0">
        <h1 class="text-xl font-bold text-blue-600">CommerceHub</h1>
        <p class="text-xs text-gray-500">{{ authStore.userRole }}</p>
        <button
          class="absolute top-4 right-5 lg:hidden text-gray-600"
          @click="sidebarOpen = false"
        >
          <i class="pi pi-times text-lg"></i>
        </button>
      </div>

      <!-- Nav Menu -->
      <nav class="flex-1 overflow-y-auto p-4 scrollbar-thin" id="sidebar-nav" ref="sidebarNav">
        <!-- Dashboard -->
        <router-link
          to="/dashboard"
          class="sidebar-link flex items-center gap-2 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition mb-1"
          active-class="bg-blue-600 text-white hover:bg-blue-700"
          @click="handleNavClick"
        >
          <i class="pi pi-chart-line text-sm"></i>
          <span class="text-sm">Dashboard</span>
        </router-link>

        <!-- System -->
        <div class="mb-1">
          <button
            @click="toggleSubmenu('system')"
            class="sidebar-link flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            <div class="flex items-center gap-2">
              <i class="pi pi-cog text-sm"></i>
              <span class="text-sm">System</span>
            </div>
            <i class="pi pi-chevron-down text-xs transition-transform" :class="{ 'rotate-180': openMenus.system }"></i>
          </button>
          <div v-if="openMenus.system" class="ml-6 mt-1 space-y-1">
            <router-link to="/system/utilisateurs" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Utilisateurs</span>
            </router-link>
            <router-link to="/system/securite" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Sécurité</span>
            </router-link>
            <router-link to="/system/clients" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Clients</span>
            </router-link>
            <router-link to="/system/collaborateurs" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Collaborateurs</span>
            </router-link>
          </div>
        </div>

        <!-- POS -->
        <div class="mb-1">
          <button
            @click="toggleSubmenu('pos')"
            class="sidebar-link flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            <div class="flex items-center gap-2">
              <i class="pi pi-shopping-cart text-sm"></i>
              <span class="text-sm">Point de Vente</span>
            </div>
            <i class="pi pi-chevron-down text-xs transition-transform" :class="{ 'rotate-180': openMenus.pos }"></i>
          </button>
          <div v-if="openMenus.pos" class="ml-6 mt-1 space-y-1">
            <router-link to="/pos/infrastructure" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Infrastructure</span>
            </router-link>
            <router-link to="/pos/historique-ventes" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Historique Ventes</span>
            </router-link>
            <router-link to="/pos/retours" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Retours</span>
            </router-link>
          </div>
        </div>

        <!-- Inventory -->
        <div class="mb-1">
          <button
            @click="toggleSubmenu('inventory')"
            class="sidebar-link flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            <div class="flex items-center gap-2">
              <i class="pi pi-box text-sm"></i>
              <span class="text-sm">Inventaire</span>
            </div>
            <i class="pi pi-chevron-down text-xs transition-transform" :class="{ 'rotate-180': openMenus.inventory }"></i>
          </button>
          <div v-if="openMenus.inventory" class="ml-6 mt-1 space-y-1">
            <router-link to="/inventory/catalogues" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Catalogues & Familles</span>
            </router-link>
            <router-link to="/inventory/produits" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Produits</span>
            </router-link>
            <router-link to="/inventory/stocks" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Stocks & Lots</span>
            </router-link>
            <router-link to="/inventory/articles" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Articles</span>
            </router-link>
            <router-link to="/inventory/promotions" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Promotions</span>
            </router-link>
          </div>
        </div>

        <!-- HR -->
        <!-- <div class="mb-1">
          <button
            @click="toggleSubmenu('hr')"
            class="sidebar-link flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            <div class="flex items-center gap-2">
              <i class="pi pi-id-card text-sm"></i>
              <span class="text-sm">Ressources Humaines</span>
            </div>
            <i class="pi pi-chevron-down text-xs transition-transform" :class="{ 'rotate-180': openMenus.hr }"></i>
          </button>
          <div v-if="openMenus.hr" class="ml-6 mt-1 space-y-1">
            <router-link to="/hr/personnel" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Personnel</span>
            </router-link>
            <router-link to="/hr/contrats" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Contrats</span>
            </router-link>
            <router-link to="/hr/remuneration" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Rémunération</span>
            </router-link>
            <router-link to="/hr/conges" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Congés</span>
            </router-link>
            <router-link to="/hr/penalites" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Pénalités</span>
            </router-link>
          </div>
        </div> -->

        <!-- Finance -->
        <!-- <div class="mb-1">
          <button
            @click="toggleSubmenu('finance')"
            class="sidebar-link flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition"
          >
            <div class="flex items-center gap-2">
              <i class="pi pi-wallet text-sm"></i>
              <span class="text-sm">Finance</span>
            </div>
            <i class="pi pi-chevron-down text-xs transition-transform" :class="{ 'rotate-180': openMenus.finance }"></i>
          </button>
          <div v-if="openMenus.finance" class="ml-6 mt-1 space-y-1">
            <router-link to="/finance/transactions" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Transactions</span>
            </router-link>
            <router-link to="/finance/rapports" class="sidebar-link flex items-center gap-2 px-3 py-2 rounded-lg text-xs text-gray-600 hover:bg-gray-100 transition" @click="handleNavClick">
              <i class="pi pi-circle text-[8px]"></i>
              <span>Rapports Financiers</span>
            </router-link>
          </div>
        </div> -->

        <!-- Mon Profil -->
        <router-link
          to="/profile"
          class="sidebar-link flex items-center gap-2 px-3 py-2.5 rounded-lg text-gray-700 hover:bg-gray-100 transition mt-3 border-t pt-3"
          active-class="bg-blue-600 text-white hover:bg-blue-700"
          @click="handleNavClick"
        >
          <i class="pi pi-user-circle text-sm"></i>
          <span class="text-sm">Mon Profil</span>
        </router-link>
      </nav>

      <!-- User Profile -->
      <div class="p-4 border-t flex-shrink-0">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
            <span>{{ getInitials(authStore.userName) }}</span>
          </div>
          <div class="flex-1">
            <p class="text-sm font-semibold text-gray-800">{{ authStore.userName }}</p>
            <p class="text-xs text-gray-500">{{ authStore.userEmail }}</p>
          </div>
          <button @click="handleLogout" class="text-gray-400 hover:text-red-600 transition" title="Déconnexion">
            <i class="pi pi-sign-out"></i>
          </button>
        </div>
      </div>
    </aside>

    <!-- Main Content Area -->
    <div class="relative flex flex-1 flex-col overflow-y-auto overflow-x-hidden lg:ml-64">
      <!-- Header -->
      <header class="sticky top-0 z-40 flex w-full bg-white shadow-sm">
        <div class="flex flex-grow items-center justify-between px-4 py-4 shadow-2 md:px-6 2xl:px-11">
          <!-- Hamburger Toggle -->
          <div class="flex items-center gap-2 sm:gap-4 lg:hidden">
            <button
              class="z-50 block rounded-sm border border-gray-200 bg-white p-1.5 shadow-sm lg:hidden"
              @click="sidebarOpen = !sidebarOpen"
            >
              <i class="pi pi-bars text-xl"></i>
            </button>
          </div>

          <!-- Search Bar (Hidden on mobile) -->
          <div class="hidden sm:block">
            <div class="relative">
              <button class="absolute left-0 top-1/2 -translate-y-1/2 pl-4">
                <i class="pi pi-search text-gray-400"></i>
              </button>
              <input
                type="text"
                placeholder="Rechercher..."
                class="w-full bg-transparent pl-12 pr-4 py-2 focus:outline-none xl:w-96 border border-gray-200 rounded-md"
              />
            </div>
          </div>

          <div class="flex items-center gap-3 2xsm:gap-7">
            <!-- Notifications -->
            <button
              class="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50"
            >
              <i class="pi pi-bell text-xl"></i>
              <span class="absolute -top-0.5 -right-0.5 z-1 h-2 w-2 rounded-full bg-red-500">
                <span class="absolute -z-1 inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
              </span>
            </button>

            <!-- Messages -->
            <button
              class="relative flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 hover:bg-gray-50"
            >
              <i class="pi pi-envelope text-xl"></i>
              <span class="absolute -top-0.5 -right-0.5 z-1 h-2 w-2 rounded-full bg-red-500"></span>
            </button>

            <!-- User Area -->
            <div class="relative">
              <button
                @click="dropdownOpen = !dropdownOpen"
                class="flex items-center gap-4"
              >
                <span class="hidden text-right lg:block">
                  <span class="block text-sm font-medium text-gray-900">{{ authStore.userName }}</span>
                  <span class="block text-xs text-gray-500">{{ authStore.userRole }}</span>
                </span>

                <span class="h-12 w-12 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold">
                  {{ getInitials(authStore.userName) }}
                </span>

                <i class="pi pi-chevron-down text-sm hidden sm:block" :class="{ 'rotate-180': dropdownOpen }"></i>
              </button>

              <!-- Dropdown Menu -->
              <div
                v-if="dropdownOpen"
                class="absolute right-0 mt-4 flex w-62.5 flex-col rounded-sm border border-gray-200 bg-white shadow-lg"
              >
                <ul class="flex flex-col overflow-y-auto border-b border-gray-200 py-2">
                  <li>
                    <router-link
                      to="/profile"
                      class="flex items-center gap-3.5 px-6 py-3 text-sm font-medium hover:bg-gray-50"
                      @click="dropdownOpen = false"
                    >
                      <i class="pi pi-user"></i>
                      Mon Profil
                    </router-link>
                  </li>
                  <li>
                    <router-link
                      to="/settings"
                      class="flex items-center gap-3.5 px-6 py-3 text-sm font-medium hover:bg-gray-50"
                      @click="dropdownOpen = false"
                    >
                      <i class="pi pi-cog"></i>
                      Paramètres
                    </router-link>
                  </li>
                </ul>
                <button
                  @click="handleLogout"
                  class="flex items-center gap-3.5 px-6 py-3 text-sm font-medium hover:bg-gray-50"
                >
                  <i class="pi pi-sign-out"></i>
                  Déconnexion
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="mx-auto max-w-screen-2xl p-4 md:p-6 2xl:p-10">
        <slot />
      </main>
    </div>
  </div>

  <!-- Overlay for mobile -->
  <div
    v-if="sidebarOpen"
    @click="sidebarOpen = false"
    class="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden"
  ></div>
</template>

<script setup>
import { ref, onMounted, watch, nextTick } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

const sidebarOpen = ref(false)
const dropdownOpen = ref(false)
const sidebarNav = ref(null)

// Charger l'état des menus depuis localStorage ou utiliser les valeurs par défaut
const loadMenuState = () => {
  const savedState = localStorage.getItem('sidebarMenuState')
  if (savedState) {
    try {
      return JSON.parse(savedState)
    } catch (e) {
      console.error('Error loading menu state:', e)
    }
  }
  // État par défaut : tous les menus ouverts
  return {
    system: true,
    pos: true,
    inventory: true,
    hr: true,
    finance: true
  }
}

const openMenus = ref(loadMenuState())

// Sauvegarder l'état des menus dans localStorage à chaque changement
watch(openMenus, (newState) => {
  localStorage.setItem('sidebarMenuState', JSON.stringify(newState))
}, { deep: true })

// Sauvegarder et restaurer la position de scroll de la sidebar
const saveScrollPosition = () => {
  if (sidebarNav.value) {
    localStorage.setItem('sidebarScrollPosition', sidebarNav.value.scrollTop.toString())
  }
}

const restoreScrollPosition = () => {
  const savedPosition = localStorage.getItem('sidebarScrollPosition')
  if (savedPosition && sidebarNav.value) {
    nextTick(() => {
      sidebarNav.value.scrollTop = parseInt(savedPosition)
    })
  }
}

// Charger l'état au montage du composant
onMounted(() => {
  openMenus.value = loadMenuState()
  restoreScrollPosition()
  
  // Sauvegarder la position de scroll périodiquement
  if (sidebarNav.value) {
    sidebarNav.value.addEventListener('scroll', saveScrollPosition, { passive: true })
  }
})

const toggleSubmenu = (menu) => {
  saveScrollPosition()
  openMenus.value[menu] = !openMenus.value[menu]
  // Restaurer la position après que le DOM soit mis à jour
  nextTick(() => {
    restoreScrollPosition()
  })
}

const hasPermission = (permissions) => {
  if (!permissions) return true
  
  const userPermissions = authStore.permissions || []
  
  // Super admin a accès à tout
  if (userPermissions.includes('*')) return true
  
  // Si c'est un tableau de permissions
  if (Array.isArray(permissions)) {
    return permissions.some(perm => userPermissions.includes(perm))
  }
  
  // Sinon vérifier la permission unique
  return userPermissions.includes(permissions)
}

const getInitials = (name) => {
  if (!name) return 'U'
  const parts = name.split(' ')
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase()
  }
  return name.substring(0, 2).toUpperCase()
}

const handleLogout = () => {
  // Nettoyer le localStorage
  localStorage.removeItem('sidebarMenuState')
  authStore.logout()
  dropdownOpen.value = false
  router.push({ name: 'Login' })
}

// Gérer le clic sur un lien de navigation
const handleNavClick = () => {
  saveScrollPosition()
  // Fermer la sidebar seulement sur mobile
  if (window.innerWidth < 1024) {
    sidebarOpen.value = false
  }
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const toggleDropdown = () => {
  dropdownOpen.value = !dropdownOpen.value
}
</script>

<style scoped>
.sidebar-link.router-link-active {
  background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%);
  color: white;
}

.sidebar-link:hover:not(.router-link-active) {
  background: #f3f4f6;
}
</style>

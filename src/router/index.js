import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/login'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/auth/LoginView.vue'),
      meta: { requiresAuth: false, title: 'Connexion' }
    },
    {
      path: '/dashboard',
      name: 'Dashboard',
      component: () => import('@/views/dashboard/DashboardView.vue'),
      meta: { requiresAuth: true, title: 'Tableau de bord' }
    },
    // System routes
    {
      path: '/system/utilisateurs',
      name: 'SystemUtilisateurs',
      component: () => import('@/views/system/UtilisateursView.vue'),
      meta: { requiresAuth: true, title: 'Gestion des Utilisateurs' }
    },
    {
      path: '/system/securite',
      name: 'SystemSecurite',
      component: () => import('@/views/system/SecuriteView.vue'),
      meta: { requiresAuth: true, title: 'Gestion de la Sécurité' }
    },
    {
      path: '/system/clients',
      name: 'SystemClients',
      component: () => import('@/views/system/ClientsView.vue'),
      meta: { requiresAuth: true, title: 'Gestion des Clients' }
    },
    {
      path: '/system/collaborateurs',
      name: 'SystemCollaborateurs',
      component: () => import('@/views/system/CollaborateursUnifiedView.vue'),
      meta: { requiresAuth: true, title: 'Gestion des Collaborateurs' }
    },
    {
      path: '/system/societes',
      name: 'SystemSocietes',
      component: () => import('@/views/system/CollaborateursUnifiedView.vue'),
      meta: { requiresAuth: true, title: 'Gestion des Sociétés' }
    },
    // Inventory routes (catégorie avec sous-pages)
    {
      path: '/inventory/catalogues',
      name: 'InventoryCatalogues',
      component: () => import('@/views/inventory/CataloguesView.vue'),
      meta: { requiresAuth: true, title: 'Catalogues & Familles - Inventaire' }
    },
    {
      path: '/inventory/produits',
      name: 'InventoryProduits',
      component: () => import('@/views/inventory/ProduitsView.vue'),
      meta: { requiresAuth: true, title: 'Produits - Inventaire' }
    },
    {
      path: '/inventory/stocks',
      name: 'InventoryStocks',
      component: () => import('@/views/inventory/StocksLotsView.vue'),
      meta: { requiresAuth: true, title: 'Stocks & Lots - Inventaire' }
    },
    {
      path: '/inventory/promotions',
      name: 'InventoryPromotions',
      component: () => import('@/views/inventory/PromotionsView.vue'),
      meta: { requiresAuth: true, title: 'Promotions - Inventaire' }
    },
    {
      path: '/inventory/articles',
      name: 'InventoryArticles',
      component: () => import('@/views/inventory/ArticlesView.vue'),
      meta: { requiresAuth: true, title: 'Articles - Inventaire' }
    },
    {
      path: '/inventory/gestion',
      name: 'InventoryGestion',
      component: () => import('@/views/inventory/InventoryView.vue'),
      meta: { requiresAuth: true, title: 'Gestion - Inventaire (Legacy)' }
    },
    // Redirect /inventory to catalogues
    {
      path: '/inventory',
      redirect: '/inventory/catalogues'
    },
    // POS routes (Point de Vente)
    {
      path: '/pos/vente',
      name: 'POSVente',
      component: () => import('@/views/pos/VenteView.vue'),
      meta: { requiresAuth: true, title: 'Point de Vente' }
    },
    {
      path: '/pos/historique-ventes',
      name: 'POSHistoriqueVentes',
      component: () => import('@/views/pos/HistoriqueVentesView.vue'),
      meta: { requiresAuth: true, title: 'Statistiques des Ventes' }
    },
    {
      path: '/pos/retours',
      name: 'POSRetours',
      component: () => import('@/views/pos/RetoursView.vue'),
      meta: { requiresAuth: true, title: 'Retours Produits' }
    },
    {
      path: '/pos/boutiques',
      name: 'POSBoutiques',
      component: () => import('@/views/pos/BoutiquesView.vue'),
      meta: { requiresAuth: true, title: 'Gestion des Boutiques' }
    },
    {
      path: '/pos/infrastructure',
      name: 'POSInfrastructure',
      component: () => import('@/views/pos/InfrastructureView.vue'),
      meta: { requiresAuth: true, title: 'Infrastructure POS' }
    },
    // Redirect /pos to vente
    {
      path: '/pos',
      redirect: '/pos/vente'
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { requiresAuth: false, title: '404 - Page non trouvée' }
    }
  ]
})

// Navigation guards
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  
  // Mettre à jour le titre de la page
  document.title = to.meta.title ? `${to.meta.title} - CommerceHub` : 'CommerceHub'
  
  if (requiresAuth && !authStore.isAuthenticated) {
    // Rediriger vers login si authentification requise
    next({ name: 'Login', query: { redirect: to.fullPath } })
  } else if (to.name === 'Login' && authStore.isAuthenticated) {
    // Rediriger selon le rôle si déjà connecté
    const userRole = authStore.userRole
    if (userRole === 'CAISSIER') {
      next({ name: 'POSVente' })
    } else {
      next({ name: 'Dashboard' })
    }
  } else {
    next()
  }
})

export default router

<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Top Header avec profil et déconnexion -->
    <header class="bg-white shadow-sm border-b sticky top-0 z-40">
      <div class="max-w-7xl mx-auto px-6 py-4">
        <div class="flex items-center justify-between">
          <!-- Logo et titre -->
          <div class="flex items-center gap-4">
            <div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <i class="pi pi-shopping-cart text-white text-xl"></i>
            </div>
            <div>
              <h1 class="text-xl font-bold text-gray-900">Point de Vente</h1>
              <p class="text-xs text-gray-500">{{ authStore.userRole || 'Caissier' }}</p>
            </div>
          </div>

          <!-- Profil et actions -->
          <div class="flex items-center gap-4">
            <!-- Informations de la caisse -->
            <div v-if="caisseInfo" class="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2">
              <div class="text-xs text-blue-600 font-medium">
                <div><i class="pi pi-shop mr-1"></i>{{ caisseInfo.nomBoutique || 'Boutique' }}</div>
                <div class="mt-1"><i class="pi pi-inbox mr-1"></i>Caisse #{{ caisseInfo.idCaisse }}</div>
              </div>
            </div>

            <!-- Profil utilisateur -->
            <div class="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg">
              <div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold">
                <span>{{ getInitials(authStore.userName) }}</span>
              </div>
              <div class="hidden sm:block">
                <p class="text-sm font-semibold text-gray-800">{{ authStore.userName || 'Utilisateur' }}</p>
                <p class="text-xs text-gray-500">{{ authStore.userRole || 'Caissier' }}</p>
              </div>
            </div>

            <!-- Bouton déconnexion -->
            <button 
              @click="handleLogout" 
              class="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              title="Déconnexion"
            >
              <i class="pi pi-sign-out"></i>
              <span class="hidden sm:inline text-sm font-medium">Déconnexion</span>
            </button>
          </div>
        </div>
      </div>
    </header>

    <!-- Contenu principal -->
    <div class="max-w-7xl mx-auto p-6">
      <!-- Interface de vente directe -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Sélection des articles -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Barre de recherche -->
          <div class="bg-white rounded-lg shadow-md p-4">
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Rechercher un article par nom, code QR..."
                class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                @input="rechercherArticles"
              >
              <svg class="w-5 h-5 absolute left-3 top-2.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>

          <!-- Liste des articles -->
          <div class="bg-white rounded-lg shadow-md p-6">
            <h3 class="text-lg font-semibold mb-4">Articles Disponibles</h3>
            <div v-if="loading" class="text-center py-8">
              <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
            <div v-else-if="articlesFiltres.length === 0" class="text-center py-8 text-gray-500">
              Aucun article trouvé
            </div>
            <div v-else class="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto">
              <div
                v-for="article in articlesFiltres"
                :key="article.id"
                @click="ajouterArticle(article)"
                class="border border-gray-200 rounded-lg p-4 hover:border-blue-500 hover:shadow-md transition-all cursor-pointer"
              >
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                    <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  </div>
                  <div class="flex-1">
                    <p class="font-medium text-gray-900">{{ getArticleDesignation(article) }}</p>
                    <p class="text-sm text-gray-600">{{ getArticlePrix(article) }} FCFA</p>
                    <p class="text-xs text-gray-500">Stock: {{ article.quantitedisponible || 0 }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Panier -->
        <div class="space-y-6">
          <div class="bg-white rounded-lg shadow-md p-6 sticky top-6">
            <h3 class="text-lg font-semibold mb-4">Panier</h3>
            
            <!-- Liste des articles du panier -->
            <div v-if="panier.length === 0" class="text-center py-8 text-gray-500">
              <svg class="w-12 h-12 mx-auto mb-2 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              Panier vide
            </div>
            <div v-else class="space-y-3 max-h-64 overflow-y-auto mb-4">
              <div
                v-for="(item, index) in panier"
                :key="index"
                class="flex items-center gap-2 p-2 border border-gray-200 rounded"
              >
                <div class="flex-1">
                  <p class="text-sm font-medium">{{ getArticleDesignation(item.article) }}</p>
                  <p class="text-xs text-gray-600">{{ item.prixunitaire }} FCFA</p>
                </div>
                <div class="flex items-center gap-2">
                  <button
                    @click="diminuerQuantite(index)"
                    class="w-6 h-6 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    -
                  </button>
                  <span class="w-8 text-center text-sm">{{ item.quantite }}</span>
                  <button
                    @click="augmenterQuantite(index)"
                    class="w-6 h-6 bg-gray-200 rounded hover:bg-gray-300"
                  >
                    +
                  </button>
                  <button
                    @click="retirerArticle(index)"
                    class="ml-2 text-red-600 hover:text-red-800"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <!-- Sélection du client -->
            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">Client</label>
              <select
                v-model="clientSelectionne"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                <option :value="null">Client anonyme</option>
                <option v-for="client in clients" :key="client.id" :value="client.id">
                  {{ client.nom }} {{ client.prenom }}
                </option>
              </select>
            </div>

            <!-- Total -->
            <div class="border-t border-gray-200 pt-4 mb-4">
              <div class="flex justify-between text-lg font-semibold">
                <span>Total</span>
                <span>{{ montantTotal }} FCFA</span>
              </div>
            </div>

            <!-- Actions -->
            <div class="space-y-2">
              <button
                @click="validerVente"
                :disabled="panier.length === 0 || processing"
                class="w-full px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
              >
                {{ processing ? 'Traitement...' : 'Valider la Vente' }}
              </button>
              <button
                @click="viderPanier"
                :disabled="panier.length === 0"
                class="w-full px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                Vider le Panier
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import posService from '@/services/pos/posService'
import articleService from '@/services/inventory/articleService'
import clientService from '@/services/system/clientService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, handleError } = useNotification()
const { confirmAction } = useConfirmDialog()
const authStore = useAuthStore()
const router = useRouter()

const loading = ref(false)
const processing = ref(false)
const searchQuery = ref('')

// Récupérer les informations de caisse depuis le store
const caisseInfo = computed(() => authStore.caisseSession)

// Fonction pour obtenir les initiales
const getInitials = (name) => {
  if (!name) return 'U'
  const parts = name.trim().split(' ')
  if (parts.length === 1) return parts[0][0].toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

// Déconnexion
const handleLogout = async () => {
  const confirmed = await confirmAction({
    message: 'Voulez-vous vraiment vous déconnecter ?',
    header: 'Déconnexion',
    icon: 'pi pi-sign-out'
  })
  
  if (confirmed) {
    authStore.logout()
    router.push({ name: 'Login' })
  }
}

// Articles et panier
const articles = ref([])
const panier = ref([])
const clients = ref([])
const clientSelectionne = ref(null)

const articlesFiltres = computed(() => {
  if (!searchQuery.value) return articles.value
  const query = searchQuery.value.toLowerCase()
  return articles.value.filter(a => {
    const designation = a.designation || a.produit?.designation || ''
    const qrcode = a.qrcode || ''
    return designation.toLowerCase().includes(query) || qrcode.toLowerCase().includes(query)
  })
})

const montantTotal = computed(() => {
  return panier.value.reduce((sum, item) => sum + (item.quantite * item.prixunitaire), 0).toFixed(2)
})

const chargerDonnees = async () => {
  loading.value = true
  try {
    // Utiliser le nouvel endpoint POS pour les articles disponibles
    const [articlesRes, clientsRes] = await Promise.all([
      posService.getArticlesDisponibles().catch(() => ({ data: [] })),
      clientService.getAll().catch(() => ({ data: [] }))
    ])
    
    console.log('Articles chargés:', articlesRes.data)
    articles.value = articlesRes.data || []
    clients.value = clientsRes.data || []
  } catch (error) {
    console.error('Erreur chargement:', error)
    // Fallback sur articleService si posService échoue
    try {
      const articlesRes = await articleService.getAll()
      // Filtrer les articles avec stock > 0
      articles.value = (articlesRes.data || []).filter(a => 
        a.quantitedisponible && a.quantitedisponible > 0
      )
    } catch (e) {
      console.error('Fallback aussi échoué:', e)
    }
  } finally {
    loading.value = false
  }
}

const getArticleDesignation = (article) => {
  // Le nom peut être dans designation ou dans produit.designation
  return article.designation || article.produit?.designation || 'Article #' + article.id
}

const getArticlePrix = (article) => {
  // Le prix peut être prixvente ou prixunitaire
  return article.prixvente || article.prixunitaire || 0
}

const ajouterArticle = (article) => {
  const index = panier.value.findIndex(item => item.article.id === article.id)
  const prix = getArticlePrix(article)
  
  if (index >= 0) {
    // Vérifier le stock avant d'augmenter
    if (panier.value[index].quantite < (article.quantitedisponible || 0)) {
      panier.value[index].quantite++
    }
  } else {
    panier.value.push({
      article,
      quantite: 1,
      prixunitaire: prix
    })
  }
}

const augmenterQuantite = (index) => {
  const item = panier.value[index]
  if (item.quantite < (item.article.quantitedisponible || 999)) {
    item.quantite++
  }
}

const diminuerQuantite = (index) => {
  if (panier.value[index].quantite > 1) {
    panier.value[index].quantite--
  } else {
    retirerArticle(index)
  }
}

const retirerArticle = (index) => {
  panier.value.splice(index, 1)
}

const viderPanier = async () => {
  const confirmed = await confirmAction({
    message: 'Voulez-vous vraiment vider le panier ?',
    header: 'Vider le panier',
    icon: 'pi pi-shopping-cart'
  })
  
  if (confirmed) {
    panier.value = []
    clientSelectionne.value = null
  }
}

const rechercherArticles = () => {
  // La recherche est gérée par le computed articlesFiltres
}

const validerVente = async () => {
  if (panier.value.length === 0) return
  
  processing.value = true
  try {
    // Construire les données pour le nouvel endpoint
    const venteData = {
      idClient: clientSelectionne.value,
      idConnexion: caisseInfo.value?.idConnexion || null,
      idCaisse: caisseInfo.value?.idCaisse || null,
      montantTotal: parseFloat(montantTotal.value),
      modePaiement: 'ESPECES',
      details: panier.value.map(item => ({
        idArticle: item.article.id,
        quantite: item.quantite,
        prixUnitaire: item.prixunitaire,
        prixTotal: item.quantite * item.prixunitaire
      }))
    }
    
    console.log('Envoi vente:', venteData)
    const response = await posService.enregistrerVente(venteData)
    console.log('Réponse:', response.data)
    
    success('Vente validée avec succès ! N° ' + (response.data.idVente || ''))
    panier.value = []
    clientSelectionne.value = null
    
    // Recharger les articles pour mettre à jour le stock
    await chargerDonnees()
  } catch (err) {
    console.error('Erreur vente:', err)
    handleError(err, 'Erreur lors de la validation de la vente')
  } finally {
    processing.value = false
  }
}

onMounted(() => {
  chargerDonnees()
})
</script>

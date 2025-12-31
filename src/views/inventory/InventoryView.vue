<template>
  <DashboardLayout>
    <div class="max-w-7xl mx-auto space-y-8 pb-12">
      
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Création d'Inventaire Complet</h1>
          <p class="text-sm text-gray-600 mt-2">Remplissez les informations en cascade pour créer un article complet avec ses variétés</p>
        </div>
        <button
          v-if="createdArticle"
          @click="resetAll"
          class="px-4 py-2 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 shadow-sm hover:shadow-md transition-all duration-200 font-medium"
        >
          <i class="pi pi-refresh mr-2"></i>
          Nouveau
        </button>
      </div>

      <!-- Message de succès -->
      <div v-if="createdArticle" class="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl p-8 text-center shadow-2xl">
        <i class="pi pi-check-circle text-6xl text-green-600 mb-4 animate-pulse"></i>
        <h3 class="text-2xl font-bold text-green-900 mb-2">🎉 Article créé avec succès !</h3>
        <div class="text-green-700 space-y-1">
          <p class="text-lg">
            <strong>Article #{{ createdArticle.id }}</strong> créé avec <strong>{{ createdVarietesCount }} variété(s)</strong>
          </p>
          <p class="text-sm">
            Prix de vente: <strong>{{ formatCurrency(createdArticle.prixvente) }}</strong>
          </p>
        </div>
        <button
          @click="resetAll"
          class="mt-6 px-8 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white text-lg rounded-lg hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-xl transition-all duration-200 font-medium"
        >
          <i class="pi pi-plus mr-2"></i>
          Créer un autre article
        </button>
      </div>

      <!-- Formulaire en cascade -->
      <div v-else class="space-y-6">
        
        <!-- Section 1: Catalogue, Famille, Produit -->
        <CatalogueSection
          :catalogues="catalogues"
          :familles="familles"
          :produits="produits"
          :selected-catalogue-id="selectedCatalogueId"
          :selected-famille-id="selectedFamilleId"
          :selected-produit-id="selectedProduitId"
          @update:catalogueId="selectedCatalogueId = $event"
          @update:familleId="selectedFamilleId = $event"
          @update:produitId="selectedProduitId = $event"
          @reload="loadAll"
        />

        <!-- Section 2: Stock & Lot -->
        <StockLotSection
          :stocks="stocks"
          :lots="lots"
          :produits="produits"
          :produit-id="selectedProduitId"
          :selected-stock-id="selectedStockId"
          :selected-lot-id="selectedLotId"
          @update:stockId="selectedStockId = $event"
          @update:lotId="selectedLotId = $event"
          @reload="loadAll"
        />

        <!-- Section 3: Article & Variétés (2 étapes) -->
        <ArticleSection
          :lot-id="selectedLotId"
          :lots="lots"
          :promotions="promotions"
          :type-varietes="typeVarietes"
          @success="onArticleCreated"
          @reload="loadAll"
        />

        <!-- Section 4: Info Promotions disponibles -->
        <div class="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-200 p-6 hover:shadow-2xl transition-shadow duration-300">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h2 class="text-xl font-bold text-gray-900 flex items-center">
                <span class="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-500 to-red-600 text-white font-bold mr-3 shadow-md">💰</span>
                Promotions disponibles
              </h2>
              <p class="text-sm text-gray-600 mt-1 ml-13">{{ promotions.length }} promotion(s) active(s) à appliquer lors de la création d'article</p>
            </div>
            <button
              @click="showPromotionModal = true"
              class="px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 shadow-sm hover:shadow-md transition-all duration-200 font-medium"
            >
              <i class="pi pi-plus text-sm mr-1"></i>
              Nouvelle promotion
            </button>
          </div>

          <div v-if="promotions.length === 0" class="text-center py-8 text-gray-500">
            <i class="pi pi-percentage text-4xl mb-2"></i>
            <p>Aucune promotion active</p>
          </div>

          <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="promo in promotions"
              :key="promo.id"
              class="border rounded-lg p-4 hover:shadow-md transition"
            >
              <div class="flex items-start justify-between mb-2">
                <h4 class="font-semibold text-gray-900">{{ promo.titrepromotion }}</h4>
                <span class="px-3 py-1 bg-red-100 text-red-700 text-lg font-bold rounded">
                  -{{ promo.pourcentagereduction }}%
                </span>
              </div>
              <p class="text-sm text-gray-600 mb-2">{{ promo.description || 'Aucune description' }}</p>
              <div class="text-xs text-gray-500 space-y-1">
                <p><strong>Code:</strong> {{ promo.codepromo || 'N/A' }}</p>
                <p><strong>Période:</strong> {{ formatDate(promo.datedebut) }} → {{ formatDate(promo.datefin) }}</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Modal Promotion -->
      <div v-if="showPromotionModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg">
          <h3 class="text-lg font-bold mb-4">Nouvelle Promotion</h3>
          <div class="space-y-4">
            <input
              v-model="promotionForm.titrepromotion"
              type="text"
              placeholder="Titre *"
              class="w-full px-3 py-2 border rounded-lg"
              required
            />
            <input
              v-model="promotionForm.codepromo"
              type="text"
              placeholder="Code promo"
              class="w-full px-3 py-2 border rounded-lg"
            />
            <textarea
              v-model="promotionForm.description"
              placeholder="Description"
              rows="2"
              class="w-full px-3 py-2 border rounded-lg"
            ></textarea>
            <input
              v-model.number="promotionForm.pourcentagereduction"
              type="number"
              step="0.01"
              placeholder="Réduction (%) *"
              class="w-full px-3 py-2 border rounded-lg"
              required
            />
            <div class="grid grid-cols-2 gap-3">
              <input
                v-model="promotionForm.datedebut"
                type="date"
                class="px-3 py-2 border rounded-lg"
                required
              />
              <input
                v-model="promotionForm.datefin"
                type="date"
                class="px-3 py-2 border rounded-lg"
                required
              />
            </div>
            <input
              v-model.number="promotionForm.nombreutilisationsmax"
              type="number"
              placeholder="Nombre d'utilisations max (optionnel)"
              class="w-full px-3 py-2 border rounded-lg"
            />
          </div>
          <div class="flex gap-3 mt-6">
            <button
              @click="showPromotionModal = false"
              class="flex-1 px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
            >
              Annuler
            </button>
            <button
              @click="createPromotion"
              :disabled="!promotionForm.titrepromotion || !promotionForm.pourcentagereduction || loading"
              class="flex-1 px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 shadow-md hover:shadow-lg disabled:opacity-50 transition-all duration-200 font-medium"
            >
              Créer
            </button>
          </div>
        </div>
      </div>

    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import CatalogueSection from '@/components/inventory/CatalogueSection.vue'
import StockLotSection from '@/components/inventory/StockLotSection.vue'
import ArticleSection from '@/components/inventory/ArticleSection.vue'

import catalogueService from '@/services/inventory/catalogueService'
import familleService from '@/services/inventory/familleService'
import produitService from '@/services/inventory/produitService'
import stockService from '@/services/inventory/stockService'
import lotService from '@/services/inventory/lotService'
import articleService from '@/services/inventory/articleService'
import varieteService from '@/services/inventory/varieteService'
import typeVarieteService from '@/services/inventory/typeVarieteService'
import promotionService from '@/services/inventory/promotionService'
import { useNotification } from '@/composables/useNotification'

const { error: showError, handleError } = useNotification()

// État global
const loading = ref(false)

// Données
const catalogues = ref([])
const familles = ref([])
const produits = ref([])
const stocks = ref([])
const lots = ref([])
const articles = ref([])
const varietes = ref([])
const typeVarietes = ref([])
const promotions = ref([])

// Sélections pour le formulaire en cascade
const selectedCatalogueId = ref('')
const selectedFamilleId = ref('')
const selectedProduitId = ref('')
const selectedStockId = ref('')
const selectedLotId = ref('')

// Article créé
const createdArticle = ref(null)
const createdVarietesCount = ref(0)

// Promotion modal
const showPromotionModal = ref(false)
const promotionForm = ref({
  titrepromotion: '',
  codepromo: '',
  description: '',
  pourcentagereduction: 0,
  datedebut: '',
  datefin: '',
  nombreutilisationsmax: null
})

// Fonctions utilitaires
const formatCurrency = (amount) => {
  if (!amount) return '0 FCFA'
  return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'
}

const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('fr-FR')
}

// Charger toutes les données
const loadAll = async () => {
  try {
    loading.value = true
    console.log('[InventoryView] Chargement des données...')
    
    const [
      catRes,
      famRes,
      prodRes,
      stockRes,
      lotRes,
      artRes,
      varRes,
      typeVarRes,
      promoRes
    ] = await Promise.all([
      catalogueService.getAll(),
      familleService.getAll(),
      produitService.getAll(),
      stockService.getAll(),
      lotService.getAll(),
      articleService.getAll(),
      varieteService.getAll(),
      typeVarieteService.getAll(),
      promotionService.getAll()
    ])

    catalogues.value = catRes.data || []
    familles.value = famRes.data || []
    produits.value = prodRes.data || []
    stocks.value = stockRes.data || []
    lots.value = lotRes.data || []
    articles.value = artRes.data || []
    varietes.value = varRes.data || []
    typeVarietes.value = typeVarRes.data || []
    promotions.value = promoRes.data || []
    
    console.log('[InventoryView] Données chargées avec succès', {
      catalogues: catalogues.value.length,
      familles: familles.value.length,
      produits: produits.value.length,
      stocks: stocks.value.length,
      lots: lots.value.length,
      articles: articles.value.length,
      varietes: varietes.value.length,
      typeVarietes: typeVarietes.value.length,
      promotions: promotions.value.length
    })
    
    // Debug: Afficher le détail des familles
    if (familles.value.length > 0) {
      console.log('[InventoryView] Détail des familles:', familles.value.map(f => ({
        id: f.id,
        label: f.label,
        catalogueId: f.catalogue?.id,
        catalogue: f.catalogue
      })))
    }
  } catch (error) {
    console.error('[InventoryView] Erreur chargement:', error)
    console.error('[InventoryView] Détails:', {
      message: error.message,
      response: error.response?.data,
      status: error.response?.status
    })
    
    // Message d'erreur plus détaillé
    let errorMsg = 'Erreur lors du chargement des données.\n\n'
    
    if (error.response) {
      errorMsg += `Code: ${error.response.status}\n`
      errorMsg += `Message: ${error.response.data?.message || error.message}\n\n`
      errorMsg += 'Vérifiez que le serveur backend est démarré.'
    } else if (error.request) {
      errorMsg += 'Le serveur ne répond pas.\n\n'
      errorMsg += 'Vérifiez que :\n'
      errorMsg += '1. Le backend est démarré (port 8080)\n'
      errorMsg += '2. La base de données est accessible\n'
      errorMsg += '3. Vous êtes connecté (token valide)'
    } else {
      errorMsg += error.message
    }
    
    showError(errorMsg)
  } finally {
    loading.value = false
  }
}

// Créer une promotion
const createPromotion = async () => {
  try {
    loading.value = true
    await promotionService.create({
      ...promotionForm.value,
      nombreutilisationsactuel: 0
    })
    promotionForm.value = {
      titrepromotion: '',
      codepromo: '',
      description: '',
      pourcentagereduction: 0,
      datedebut: '',
      datefin: '',
      nombreutilisationsmax: null
    }
    showPromotionModal.value = false
    await loadAll()
  } catch (error) {
    handleError(error, 'Erreur lors de la création de la promotion')
  } finally {
    loading.value = false
  }
}

// Callback après création d'article
const onArticleCreated = (data) => {
  createdArticle.value = data.article
  createdVarietesCount.value = data.varietesCount
  loadAll()
}

// Réinitialiser tout
const resetAll = () => {
  createdArticle.value = null
  createdVarietesCount.value = 0
  selectedCatalogueId.value = ''
  selectedFamilleId.value = ''
  selectedProduitId.value = ''
  selectedStockId.value = ''
  selectedLotId.value = ''
}

onMounted(() => {
  loadAll()
})
</script>

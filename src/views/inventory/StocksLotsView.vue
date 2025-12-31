<template>
  <DashboardLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Stocks & Lots</h1>
          <p class="text-sm text-gray-600 mt-1">Gestion des stocks et des lots d'articles</p>
        </div>
        <div class="flex gap-2">
          <button 
            @click="openStockModal"
            class="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            <i class="pi pi-plus"></i>
            <span>Nouveau Stock</span>
          </button>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Stocks</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ stocks.length }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-warehouse text-2xl text-purple-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Lots Actifs</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ totalLots }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-inbox text-2xl text-blue-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Articles en Stock</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ totalArticles }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-box text-2xl text-green-600"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="flex justify-center py-12">
        <i class="pi pi-spin pi-spinner text-4xl text-purple-600"></i>
      </div>

      <!-- Stocks List -->
      <div v-else class="space-y-6">
        <div v-if="stocks.length === 0" class="bg-white rounded-lg shadow-lg p-12 text-center">
          <i class="pi pi-warehouse text-6xl text-gray-300 mb-4"></i>
          <h3 class="text-lg font-semibold text-gray-600">Aucun stock</h3>
          <p class="text-gray-500 mt-2">Créez votre premier stock pour commencer</p>
          <button 
            @click="openStockModal"
            class="mt-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Créer un stock
          </button>
        </div>

        <!-- Stocks grouped by Month/Year -->
        <div 
          v-for="group in stocksByPeriod" 
          :key="group.period"
          class="space-y-3"
        >
          <!-- Period Header -->
          <div 
            @click="togglePeriod(group.period)"
            class="flex items-center gap-3 cursor-pointer group"
          >
            <div class="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg shadow-md hover:shadow-lg transition">
              <i :class="[
                'text-sm transition-transform',
                expandedPeriods.includes(group.period) ? 'pi pi-chevron-down' : 'pi pi-chevron-right'
              ]"></i>
              <i class="pi pi-calendar"></i>
              <span class="font-semibold">{{ group.periodLabel }}</span>
              <span class="ml-2 px-2 py-0.5 bg-white/20 rounded-full text-xs">
                {{ group.stocks.length }} stock{{ group.stocks.length > 1 ? 's' : '' }}
              </span>
            </div>
            <div class="flex-1 h-px bg-gradient-to-r from-purple-200 to-transparent"></div>
          </div>

          <!-- Stocks in this period -->
          <div v-if="expandedPeriods.includes(group.period)" class="space-y-3 ml-4">
            <div 
              v-for="stock in group.stocks" 
              :key="stock.id" 
              class="bg-white rounded-lg shadow-lg"
            >
              <!-- Stock Header -->
          <div 
            @click="toggleStock(stock.id)"
            class="p-6 bg-gradient-to-r from-purple-50 to-blue-50 border-b cursor-pointer hover:from-purple-100 hover:to-blue-100 transition rounded-t-lg"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-4">
                <i :class="[
                  'text-gray-600 text-lg transition-transform',
                  expandedStocks.includes(stock.id) ? 'pi pi-chevron-down' : 'pi pi-chevron-right'
                ]"></i>
                <div class="w-14 h-14 bg-purple-600 rounded-lg flex items-center justify-center">
                  <i class="pi pi-warehouse text-2xl text-white"></i>
                </div>
                <div>
                  <h2 class="text-xl font-bold text-gray-900">{{ stock.designation }}</h2>
                  <p class="text-sm text-gray-600 mt-1">
                    <span v-if="stock.boutique" class="mr-3">
                      <i class="pi pi-shop mr-1"></i>{{ stock.boutique.nom }}
                    </span>
                    <span class="mr-3">
                      <i class="pi pi-calendar mr-1"></i>{{ formatDate(stock.datecreation) }}
                    </span>
                    <span>
                      <i class="pi pi-inbox mr-1"></i>{{ stockLots[stock.id]?.length || 0 }} lots
                    </span>
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-3">
                <span :class="[
                  'px-3 py-1 text-xs rounded-full font-medium',
                  stock.etat ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                ]">
                  {{ stock.etat ? 'Actif' : 'Inactif' }}
                </span>
                <button 
                  @click.stop="editStock(stock)"
                  class="p-2 hover:bg-white/50 rounded transition"
                >
                  <i class="pi pi-pencil text-gray-600"></i>
                </button>
                <button 
                  @click.stop="deleteStock(stock)"
                  class="p-2 hover:bg-white/50 rounded transition"
                >
                  <i class="pi pi-trash text-red-600"></i>
                </button>
              </div>
            </div>
          </div>

          <!-- Stock Lots (expanded) -->
          <div v-if="expandedStocks.includes(stock.id)" class="p-6 space-y-3">
            <!-- Loading lots -->
            <div v-if="loadingLots[stock.id]" class="text-center py-4">
              <i class="pi pi-spin pi-spinner text-2xl text-blue-600"></i>
            </div>

            <!-- Lots list -->
            <template v-else>
              <div 
                v-for="lot in stockLots[stock.id]" 
                :key="lot.id"
                class="border border-gray-200 rounded-lg hover:shadow-md transition"
              >
                <div class="p-4 bg-gray-50 flex items-center justify-between">
                  <div class="flex items-center gap-3">
                    <i class="pi pi-inbox text-blue-600 text-xl"></i>
                    <div>
                      <h3 class="font-semibold text-gray-900">{{ lot.libelle || 'Lot #' + lot.id }}</h3>
                      <p class="text-xs text-gray-500 mt-1">
                        <span v-if="lot.article" class="mr-3">
                          Article: {{ getArticleLabel(lot.article) }}
                        </span>
                        <span class="mr-3">
                          <i class="pi pi-box mr-1"></i>Qté: {{ lot.quantitedisponible || 0 }}/{{ lot.quantite || 0 }}
                        </span>
                        <span>
                          <i class="pi pi-calendar mr-1"></i>{{ formatDate(lot.datecreation) }}
                        </span>
                      </p>
                    </div>
                  </div>
                  <div class="flex items-center gap-3">
                    <span :class="[
                      'px-3 py-1 text-xs rounded-full font-medium',
                      lot.statut ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    ]">
                      {{ lot.statut ? 'Actif' : 'Inactif' }}
                    </span>
                    <button 
                      @click="editLot(lot, stock)"
                      class="p-2 hover:bg-gray-200 rounded transition"
                    >
                      <i class="pi pi-pencil text-gray-600"></i>
                    </button>
                    <button 
                      @click="deleteLot(lot)"
                      class="p-2 hover:bg-gray-200 rounded transition"
                    >
                      <i class="pi pi-trash text-red-600"></i>
                    </button>
                  </div>
                </div>
              </div>

              <!-- Empty state -->
              <div v-if="!stockLots[stock.id]?.length" class="text-center py-6 text-gray-500">
                <i class="pi pi-inbox text-3xl mb-2"></i>
                <p>Aucun lot dans ce stock</p>
              </div>
            </template>

            <!-- Add Lot Button -->
            <button 
              @click="openLotModal(stock)"
              class="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition"
            >
              <i class="pi pi-plus mr-2"></i>
              Ajouter un lot à ce stock
            </button>
          </div>
        </div>
          </div>
        </div>
      </div>

      <!-- Stock Modal -->
      <div v-if="showStockModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4">
          <div class="p-6 border-b">
            <h2 class="text-xl font-bold text-gray-900">
              {{ editingStock ? 'Modifier le stock' : 'Nouveau stock' }}
            </h2>
          </div>
          <form @submit.prevent="saveStock" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Désignation *</label>
              <input 
                v-model="stockForm.designation"
                type="text" 
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: Stock Principal"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Boutique</label>
              <select 
                v-model="stockForm.boutiqueId"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
              >
                <option :value="null">-- Aucune boutique --</option>
                <option v-for="b in boutiques" :key="b.id" :value="b.id">{{ b.nom }}</option>
              </select>
            </div>

            <div class="flex items-center gap-3">
              <input 
                type="checkbox" 
                id="stockEtat"
                v-model="stockForm.etat"
                class="w-4 h-4 text-purple-600 rounded"
              />
              <label for="stockEtat" class="text-sm text-gray-700">Stock actif</label>
            </div>

            <div class="flex justify-end gap-3 pt-4">
              <button 
                type="button"
                @click="showStockModal = false"
                class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Annuler
              </button>
              <button 
                type="submit"
                :disabled="savingStock"
                class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
              >
                <i v-if="savingStock" class="pi pi-spin pi-spinner mr-2"></i>
                {{ editingStock ? 'Modifier' : 'Créer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Lot Modal -->
      <div v-if="showLotModal" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
          <div class="p-6 border-b">
            <h2 class="text-xl font-bold text-gray-900">
              {{ editingLot ? 'Modifier le lot' : 'Nouveau lot' }}
            </h2>
            <p class="text-sm text-gray-600 mt-1">
              Stock: {{ selectedStock?.designation }}
            </p>
          </div>
          <form @submit.prevent="saveLot" class="p-6 space-y-4 overflow-y-auto flex-1">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Libellé</label>
              <input 
                v-model="lotForm.libelle"
                type="text" 
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Lot Janvier 2024"
              />
            </div>

            <!-- Article Selection with Search -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Article *</label>
              
              <!-- Selected Article Display -->
              <div v-if="selectedArticle" class="mb-3 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-center gap-3">
                <div v-if="getArticleImage(selectedArticle)" class="w-16 h-16 flex-shrink-0">
                  <img 
                    :src="getArticleImageUrl(selectedArticle)" 
                    :alt="getArticleLabel(selectedArticle)"
                    class="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <div v-else class="w-16 h-16 flex-shrink-0 bg-gray-200 rounded-lg flex items-center justify-center">
                  <i class="pi pi-image text-gray-400 text-xl"></i>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="font-medium text-gray-900 truncate">{{ getArticleLabel(selectedArticle) }}</p>
                  <p class="text-sm text-green-600 font-medium" v-if="selectedArticle.prixvente">
                    {{ selectedArticle.prixvente.toLocaleString('fr-FR') }} FCFA
                  </p>
                  <!-- Variétés badges -->
                  <div v-if="selectedArticle.varietes?.length" class="flex flex-wrap gap-1 mt-1">
                    <span 
                      v-for="v in selectedArticle.varietes" 
                      :key="v.id"
                      :style="{ backgroundColor: getVarieteColor(v), color: getContrastColor(getVarieteColor(v)) }"
                      class="text-xs px-2 py-0.5 rounded-full"
                    >
                      {{ v.valeur }}
                    </span>
                  </div>
                </div>
                <!-- QR Code -->
                <div v-if="selectedArticle.qrcode" class="flex-shrink-0">
                  <img 
                    :src="`https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=${encodeURIComponent(selectedArticle.qrcode)}`"
                    alt="QR"
                    class="w-12 h-12 border border-gray-200 rounded"
                  />
                </div>
                <button 
                  type="button" 
                  @click="clearSelectedArticle"
                  class="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <i class="pi pi-times"></i>
                </button>
              </div>

              <!-- Search Input -->
              <div v-if="!selectedArticle" class="relative">
                <div class="relative">
                  <i class="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
                  <input 
                    v-model="articleSearchQuery"
                    type="text" 
                    class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="Rechercher un article par nom, variété ou QR code..."
                    @focus="showArticleDropdown = true"
                  />
                  <button 
                    v-if="articleSearchQuery"
                    type="button"
                    @click="articleSearchQuery = ''"
                    class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <i class="pi pi-times-circle"></i>
                  </button>
                </div>

                <!-- Articles Dropdown -->
                <div 
                  v-if="showArticleDropdown && filteredArticles.length > 0"
                  class="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-64 overflow-y-auto"
                >
                  <div 
                    v-for="article in filteredArticles" 
                    :key="article.id"
                    @click="selectArticle(article)"
                    class="p-3 hover:bg-gray-50 cursor-pointer border-b last:border-b-0 flex items-center gap-3"
                  >
                    <div v-if="getArticleImage(article)" class="w-12 h-12 flex-shrink-0">
                      <img 
                        :src="getArticleImageUrl(article)" 
                        :alt="getArticleLabel(article)"
                        class="w-full h-full object-cover rounded-lg"
                      />
                    </div>
                    <div v-else class="w-12 h-12 flex-shrink-0 bg-gray-100 rounded-lg flex items-center justify-center">
                      <i class="pi pi-image text-gray-400"></i>
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="font-medium text-gray-900 truncate">{{ getArticleLabel(article) }}</p>
                      <div class="flex items-center gap-2 mt-1">
                        <span v-if="article.prixvente" class="text-sm text-green-600 font-medium">{{ article.prixvente.toLocaleString('fr-FR') }} FCFA</span>
                      </div>
                      <!-- Variétés badges -->
                      <div v-if="article.varietes?.length" class="flex flex-wrap gap-1 mt-1">
                        <span 
                          v-for="v in article.varietes.slice(0, 3)" 
                          :key="v.id"
                          :style="{ backgroundColor: getVarieteColor(v), color: getContrastColor(getVarieteColor(v)) }"
                          class="text-xs px-2 py-0.5 rounded-full"
                        >
                          {{ v.valeur }}
                        </span>
                        <span v-if="article.varietes.length > 3" class="text-xs text-gray-500">
                          +{{ article.varietes.length - 3 }}
                        </span>
                      </div>
                    </div>
                    <!-- QR Code mini -->
                    <div v-if="article.qrcode" class="flex-shrink-0">
                      <img 
                        :src="`https://api.qrserver.com/v1/create-qr-code/?size=40x40&data=${encodeURIComponent(article.qrcode)}`"
                        alt="QR"
                        class="w-10 h-10 border border-gray-200 rounded"
                      />
                    </div>
                  </div>
                </div>

                <!-- No results -->
                <div 
                  v-if="showArticleDropdown && articleSearchQuery && filteredArticles.length === 0"
                  class="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg p-4 text-center text-gray-500"
                >
                  <i class="pi pi-search text-2xl mb-2 block"></i>
                  Aucun article trouvé
                </div>
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Quantité totale *</label>
              <input 
                v-model.number="lotForm.quantite"
                type="number" 
                min="1"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="100"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                v-model="lotForm.description"
                rows="2"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Description optionnelle..."
              ></textarea>
            </div>

            <div class="flex items-center gap-3">
              <input 
                type="checkbox" 
                id="lotStatut"
                v-model="lotForm.statut"
                class="w-4 h-4 text-blue-600 rounded"
              />
              <label for="lotStatut" class="text-sm text-gray-700">Lot actif</label>
            </div>

            <div class="flex justify-end gap-3 pt-4">
              <button 
                type="button"
                @click="showLotModal = false"
                class="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Annuler
              </button>
              <button 
                type="submit"
                :disabled="savingLot || !lotForm.articleId"
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                <i v-if="savingLot" class="pi pi-spin pi-spinner mr-2"></i>
                {{ editingLot ? 'Modifier' : 'Créer' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted, reactive } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import stockService from '@/services/inventory/stockService'
import lotService from '@/services/inventory/lotService'
import articleService from '@/services/inventory/articleService'
import boutiqueService from '@/services/pos/boutiqueService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, error: showError } = useNotification()
const { confirmDelete } = useConfirmDialog()

// State
const loading = ref(true)
const stocks = ref([])
const boutiques = ref([])
const articles = ref([])
const expandedStocks = ref([])
const expandedPeriods = ref([]) // Periods that are expanded (e.g., "2025-01")
const stockLots = reactive({})
const loadingLots = reactive({})

// Stock Modal
const showStockModal = ref(false)
const editingStock = ref(null)
const savingStock = ref(false)
const stockForm = ref({
  designation: '',
  boutiqueId: null,
  etat: true
})

// Lot Modal
const showLotModal = ref(false)
const editingLot = ref(null)
const savingLot = ref(false)
const selectedStock = ref(null)
const articleSearchQuery = ref('')
const showArticleDropdown = ref(false)
const selectedArticle = ref(null)
const lotForm = ref({
  libelle: '',
  articleId: null,
  quantite: null,
  quantitedisponible: null,
  description: '',
  statut: true
})

// Computed
const filteredArticles = computed(() => {
  if (!articleSearchQuery.value) {
    return articles.value.slice(0, 20) // Show first 20 when empty
  }
  const query = articleSearchQuery.value.toLowerCase()
  return articles.value.filter(article => {
    const label = getArticleLabel(article).toLowerCase()
    const qrcode = (article.qrcode || '').toLowerCase()
    const varietes = article.varietes?.map(v => v.valeur.toLowerCase()).join(' ') || ''
    return label.includes(query) || qrcode.includes(query) || varietes.includes(query)
  }).slice(0, 20) // Limit to 20 results
})

// Computed
const sortedStocks = computed(() => {
  return [...stocks.value].sort((a, b) => {
    const dateA = a.datecreation ? new Date(a.datecreation) : new Date(0)
    const dateB = b.datecreation ? new Date(b.datecreation) : new Date(0)
    return dateB - dateA
  })
})

// Grouper les stocks par mois/année
const stocksByPeriod = computed(() => {
  const groups = {}
  const monthNames = ['Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin', 
                      'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre']
  
  sortedStocks.value.forEach(stock => {
    let period, periodLabel
    if (stock.datecreation) {
      const date = new Date(stock.datecreation)
      const year = date.getFullYear()
      const month = date.getMonth()
      period = `${year}-${String(month + 1).padStart(2, '0')}`
      periodLabel = `${monthNames[month]} ${year}`
    } else {
      period = 'sans-date'
      periodLabel = 'Sans date'
    }
    
    if (!groups[period]) {
      groups[period] = {
        period,
        periodLabel,
        stocks: []
      }
    }
    groups[period].stocks.push(stock)
  })
  
  // Trier par période décroissante et retourner en tableau
  return Object.values(groups).sort((a, b) => b.period.localeCompare(a.period))
})

const totalLots = computed(() => {
  return Object.values(stockLots).reduce((sum, lots) => sum + (lots?.length || 0), 0)
})

const totalArticles = computed(() => {
  return Object.values(stockLots).reduce((sum, lots) => {
    return sum + (lots?.reduce((s, lot) => s + (lot.quantitedisponible || 0), 0) || 0)
  }, 0)
})

// Methods
const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

const getArticleLabel = (article) => {
  if (!article) return 'Article inconnu'
  
  // Nom du produit
  const produitNom = article.produit?.designation || article.produit?.nom || 'Produit'
  
  // Variétés (couleur, taille, etc.)
  let varietesPart = ''
  if (article.varietes?.length) {
    const varLabels = article.varietes.map(v => v.valeur).join(' / ')
    varietesPart = ` - ${varLabels}`
  }
  
  return `${produitNom}${varietesPart}`
}

const getArticleImage = (article) => {
  return article?.images?.[0]?.path || null
}

const getArticleImageUrl = (article) => {
  const path = getArticleImage(article)
  if (!path) return null
  // Extraire juste le nom du fichier si c'est un chemin complet
  const filename = path.includes('/') ? path.split('/').pop() : path
  return `http://localhost:8080/backendEJB/api/inventory/images/serve/${filename}`
}

const selectArticle = (article) => {
  selectedArticle.value = article
  lotForm.value.articleId = article.id
  showArticleDropdown.value = false
  articleSearchQuery.value = ''
}

const clearSelectedArticle = () => {
  selectedArticle.value = null
  lotForm.value.articleId = null
}

// Variété color helpers
const getVarieteColor = (variete) => {
  if (!variete?.typeVariete?.nom) return '#e5e7eb'
  const typeName = variete.typeVariete.nom.toLowerCase()
  if (typeName.includes('couleur') || typeName.includes('color')) {
    return variete.valeur || '#e5e7eb'
  }
  // Color for other types based on type
  const colors = {
    'taille': '#8b5cf6',
    'size': '#8b5cf6',
    'pointure': '#3b82f6',
    'matière': '#f59e0b',
    'material': '#f59e0b'
  }
  for (const [key, color] of Object.entries(colors)) {
    if (typeName.includes(key)) return color
  }
  return '#6b7280'
}

const getContrastColor = (hexColor) => {
  if (!hexColor || !hexColor.startsWith('#')) return '#ffffff'
  const r = parseInt(hexColor.slice(1, 3), 16)
  const g = parseInt(hexColor.slice(3, 5), 16)
  const b = parseInt(hexColor.slice(5, 7), 16)
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return luminance > 0.5 ? '#000000' : '#ffffff'
}

// Toggle une période (mois/année) pour montrer/cacher ses stocks
const togglePeriod = (period) => {
  const idx = expandedPeriods.value.indexOf(period)
  if (idx >= 0) {
    expandedPeriods.value.splice(idx, 1)
  } else {
    expandedPeriods.value.push(period)
  }
}

const loadStocks = async () => {
  try {
    loading.value = true
    const res = await stockService.getAll()
    stocks.value = res.data || []
    // Ouvrir automatiquement la période la plus récente
    if (stocksByPeriod.value.length > 0) {
      expandedPeriods.value = [stocksByPeriod.value[0].period]
    }
  } catch (e) {
    console.error('Erreur chargement stocks:', e)
  } finally {
    loading.value = false
  }
}

const loadBoutiques = async () => {
  try {
    const res = await boutiqueService.getAll()
    boutiques.value = res.data || []
  } catch (e) {
    console.error('Erreur chargement boutiques:', e)
  }
}

const loadArticles = async () => {
  try {
    const res = await articleService.getAll()
    articles.value = res.data || []
  } catch (e) {
    console.error('Erreur chargement articles:', e)
  }
}

const loadLotsForStock = async (stockId) => {
  if (stockLots[stockId]) return // Already loaded
  loadingLots[stockId] = true
  try {
    const res = await lotService.getByStock(stockId)
    stockLots[stockId] = res.data || []
  } catch (e) {
    console.error('Erreur chargement lots:', e)
    stockLots[stockId] = []
  } finally {
    loadingLots[stockId] = false
  }
}

const toggleStock = (stockId) => {
  const idx = expandedStocks.value.indexOf(stockId)
  if (idx >= 0) {
    expandedStocks.value.splice(idx, 1)
  } else {
    expandedStocks.value.push(stockId)
    loadLotsForStock(stockId)
  }
}

// Stock CRUD
const openStockModal = () => {
  editingStock.value = null
  stockForm.value = { designation: '', boutiqueId: null, etat: true }
  showStockModal.value = true
}

const editStock = (stock) => {
  editingStock.value = stock
  stockForm.value = {
    designation: stock.designation || '',
    boutiqueId: stock.boutique?.id || null,
    etat: stock.etat ?? true
  }
  showStockModal.value = true
}

const saveStock = async () => {
  savingStock.value = true
  try {
    const data = {
      designation: stockForm.value.designation,
      etat: stockForm.value.etat,
      boutique: stockForm.value.boutiqueId ? { id: stockForm.value.boutiqueId } : null
    }

    if (editingStock.value) {
      data.id = editingStock.value.id
      await stockService.update(editingStock.value.id, data)
    } else {
      await stockService.create(data)
    }

    showStockModal.value = false
    success(editingStock.value ? 'Stock modifié avec succès' : 'Stock créé avec succès')
    await loadStocks()
  } catch (e) {
    console.error('Erreur sauvegarde stock:', e)
    showError('Erreur lors de la sauvegarde du stock')
  } finally {
    savingStock.value = false
  }
}

const deleteStock = async (stock) => {
  const confirmed = await confirmDelete(`Supprimer le stock "${stock.designation}" ?`)
  if (!confirmed) return
  try {
    await stockService.delete(stock.id)
    success('Stock supprimé avec succès')
    await loadStocks()
    delete stockLots[stock.id]
  } catch (e) {
    console.error('Erreur suppression stock:', e)
    const message = e.response?.data?.error || 'Erreur lors de la suppression du stock'
    showError(message)
  }
}

// Lot CRUD
const openLotModal = (stock) => {
  selectedStock.value = stock
  editingLot.value = null
  selectedArticle.value = null
  articleSearchQuery.value = ''
  showArticleDropdown.value = false
  lotForm.value = {
    libelle: '',
    articleId: null,
    quantite: null,
    quantitedisponible: null,
    description: '',
    statut: true
  }
  showLotModal.value = true
}

const editLot = (lot, stock) => {
  selectedStock.value = stock
  editingLot.value = lot
  selectedArticle.value = lot.article || null
  articleSearchQuery.value = ''
  showArticleDropdown.value = false
  lotForm.value = {
    libelle: lot.libelle || '',
    articleId: lot.article?.id || null,
    quantite: lot.quantite,
    quantitedisponible: lot.quantitedisponible,
    description: lot.description || '',
    statut: lot.statut ?? true
  }
  showLotModal.value = true
}

const saveLot = async () => {
  savingLot.value = true
  try {
    const data = {
      libelle: lotForm.value.libelle,
      quantite: lotForm.value.quantite,
      description: lotForm.value.description,
      statut: lotForm.value.statut,
      stock: { id: selectedStock.value.id },
      article: lotForm.value.articleId ? { id: lotForm.value.articleId } : null
    }

    if (editingLot.value) {
      data.id = editingLot.value.id
      // Conserver la quantité disponible existante lors de l'édition
      data.quantitedisponible = editingLot.value.quantitedisponible
      await lotService.update(editingLot.value.id, data)
    } else {
      // À la création, la quantité disponible = quantité totale
      data.quantitedisponible = lotForm.value.quantite
      await lotService.create(data)
    }

    showLotModal.value = false
    success(editingLot.value ? 'Lot modifié avec succès' : 'Lot créé avec succès')
    // Reload lots for this stock
    delete stockLots[selectedStock.value.id]
    await loadLotsForStock(selectedStock.value.id)
  } catch (e) {
    console.error('Erreur sauvegarde lot:', e)
    showError('Erreur lors de la sauvegarde du lot')
  } finally {
    savingLot.value = false
  }
}

const deleteLot = async (lot) => {
  const confirmed = await confirmDelete(`Supprimer le lot "${lot.libelle || 'Lot #' + lot.id}" ?`)
  if (!confirmed) return
  try {
    await lotService.delete(lot.id)
    success('Lot supprimé avec succès')
    // Find the stock and reload its lots
    for (const stockId of Object.keys(stockLots)) {
      const lots = stockLots[stockId]
      const idx = lots?.findIndex(l => l.id === lot.id)
      if (idx >= 0) {
        lots.splice(idx, 1)
        break
      }
    }
  } catch (e) {
    console.error('Erreur suppression lot:', e)
    showError('Erreur lors de la suppression du lot')
  }
}

// Init
onMounted(async () => {
  await Promise.all([loadStocks(), loadBoutiques(), loadArticles()])
})
</script>

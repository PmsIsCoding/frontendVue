<template>
  <DashboardLayout>
    <div class="max-w-7xl mx-auto space-y-6 pb-12">
      
      <!-- Header avec stats -->
      <div class="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-2xl p-8 text-white">
        <div class="flex items-center justify-between mb-6">
          <div>
            <h1 class="text-4xl font-bold mb-2">📦 Articles en Stock</h1>
            <p class="text-indigo-100">Gérez et consultez tous vos articles avec leurs codes QR</p>
          </div>
          <div class="text-right">
            <div class="text-5xl font-bold">{{ articles.length }}</div>
            <div class="text-indigo-200 text-sm">Articles au total</div>
          </div>
        </div>

        <!-- Stats rapides -->
        <div class="grid grid-cols-4 gap-4">
          <div class="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
            <div class="text-3xl font-bold">{{ articlesActifs }}</div>
            <div class="text-indigo-100 text-sm">Actifs</div>
          </div>
          <div class="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
            <div class="text-3xl font-bold">{{ articlesEnPromotion }}</div>
            <div class="text-indigo-100 text-sm">En promotion</div>
          </div>
          <div class="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
            <div class="text-3xl font-bold">{{ formatCurrency(valeurTotale) }}</div>
            <div class="text-indigo-100 text-sm">Valeur totale</div>
          </div>
          <div class="bg-white bg-opacity-20 rounded-xl p-4 backdrop-blur-sm">
            <div class="text-3xl font-bold">{{ articlesExpirant }}</div>
            <div class="text-indigo-100 text-sm">À expirer</div>
          </div>
        </div>
      </div>

      <!-- Filtres avancés -->
      <div class="bg-white rounded-2xl shadow-xl border border-gray-200 p-6">
        <div class="flex items-center justify-between mb-4">
          <h2 class="text-xl font-bold text-gray-900 flex items-center">
            <i class="pi pi-filter text-indigo-600 mr-2"></i>
            Filtres avancés
          </h2>
          <button
            @click="resetFilters"
            class="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition"
          >
            <i class="pi pi-refresh mr-1"></i>
            Réinitialiser
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <!-- Recherche textuelle -->
          <div class="lg:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-1">
              <i class="pi pi-search mr-1"></i>
              Recherche globale
            </label>
            <input
              v-model="filters.search"
              type="text"
              placeholder="Rechercher par ID, prix, QR code..."
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <!-- Filtre par catalogue -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Catalogue</label>
            <select
              v-model="filters.catalogueId"
              @change="onCatalogueChange"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Tous les catalogues</option>
              <option v-for="cat in catalogues" :key="cat.id" :value="cat.id">
                {{ cat.label }}
              </option>
            </select>
          </div>

          <!-- Filtre par famille -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Famille</label>
            <select
              v-model="filters.familleId"
              @change="onFamilleChange"
              :disabled="!filters.catalogueId"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <option value="">Toutes les familles</option>
              <option v-for="fam in filteredFamilles" :key="fam.id" :value="fam.id">
                {{ fam.label }}
              </option>
            </select>
          </div>

          <!-- Filtre par produit -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Produit</label>
            <select
              v-model="filters.produitId"
              :disabled="!filters.familleId"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <option value="">Tous les produits</option>
              <option v-for="prod in filteredProduits" :key="prod.id" :value="prod.id">
                {{ prod.designation }}
              </option>
            </select>
          </div>

          <!-- Filtre par stock -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Stock</label>
            <select
              v-model="filters.stockId"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Tous les stocks</option>
              <option v-for="stock in stocks" :key="stock.id" :value="stock.id">
                {{ stock.designation }}
              </option>
            </select>
          </div>

          <!-- Filtre par promotion -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Promotion</label>
            <select
              v-model="filters.hasPromotion"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Tous</option>
              <option value="oui">Avec promotion</option>
              <option value="non">Sans promotion</option>
            </select>
          </div>

          <!-- Filtre prix min -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Prix min (FCFA)</label>
            <input
              v-model.number="filters.prixMin"
              type="number"
              placeholder="0"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <!-- Filtre prix max -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Prix max (FCFA)</label>
            <input
              v-model.number="filters.prixMax"
              type="number"
              placeholder="Illimité"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <!-- Résultats du filtre -->
        <div class="mt-4 pt-4 border-t border-gray-200">
          <div class="flex items-center justify-between text-sm">
            <span class="text-gray-600">
              <strong class="text-indigo-600">{{ filteredArticles.length }}</strong> article(s) trouvé(s)
            </span>
            <div class="flex gap-2">
              <button
                @click="viewMode = 'grid'"
                :class="['px-3 py-1 rounded-lg transition', viewMode === 'grid' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200']"
              >
                <i class="pi pi-th-large"></i>
              </button>
              <button
                @click="viewMode = 'list'"
                :class="['px-3 py-1 rounded-lg transition', viewMode === 'list' ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200']"
              >
                <i class="pi pi-list"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Liste des articles -->
      <div v-if="loading" class="text-center py-20">
        <i class="pi pi-spin pi-spinner text-4xl text-indigo-600"></i>
        <p class="text-gray-600 mt-4">Chargement des articles...</p>
      </div>

      <div v-else-if="filteredArticles.length === 0" class="bg-white rounded-2xl shadow-xl p-12 text-center">
        <i class="pi pi-inbox text-6xl text-gray-300 mb-4"></i>
        <h3 class="text-xl font-bold text-gray-900 mb-2">Aucun article trouvé</h3>
        <p class="text-gray-600">Essayez de modifier vos filtres ou créez un nouvel article</p>
      </div>

      <!-- Vue grille -->
      <div v-else-if="viewMode === 'grid'" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div
          v-for="article in paginatedArticles"
          :key="article.id"
          class="bg-white rounded-xl shadow border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300"
        >
          <!-- Image de l'article mise en avant -->
          <div class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden">
            <img
              v-if="article.images && article.images.length > 0"
              :src="getImageUrl(article.images[0].path)"
              :alt="getProduitInfo(article)"
              class="w-full h-full object-cover"
              @error="$event.target.style.display='none'"
            />
            <div v-else class="text-center text-gray-400">
              <i class="pi pi-image text-4xl"></i>
              <p class="text-xs mt-1">Pas d'image</p>
            </div>
            
            <!-- QR Code mini en overlay -->
            <div v-if="article.qrcode" class="absolute bottom-2 right-2 bg-white p-1 rounded shadow">
              <img
                :src="`https://api.qrserver.com/v1/create-qr-code/?size=40x40&data=${article.qrcode}`"
                alt="QR"
                class="w-8 h-8"
              />
            </div>

            <!-- Badge statut -->
            <div :class="['absolute top-2 left-2 px-2 py-0.5 rounded text-xs font-medium', article.etat ? 'bg-green-500 text-white' : 'bg-gray-400 text-white']">
              {{ article.etat ? 'Actif' : 'Inactif' }}
            </div>
          </div>

          <!-- Contenu -->
          <div class="p-4">
            <!-- Nom du produit -->
            <h3 class="font-semibold text-gray-900 mb-1 truncate">{{ getProduitInfo(article) }}</h3>
            
            <!-- Variétés -->
            <div v-if="article.varietes && article.varietes.length > 0" class="flex flex-wrap gap-1 mb-3">
              <span
                v-for="v in article.varietes.slice(0, 2)"
                :key="v.id"
                :style="getVarieteStyle(v)"
                class="px-2 py-0.5 rounded text-xs font-medium border"
              >
                {{ v.valeur }}
              </span>
              <span v-if="article.varietes.length > 2" class="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs">
                +{{ article.varietes.length - 2 }}
              </span>
            </div>

            <!-- Prix -->
            <div class="space-y-1 text-sm mb-3">
              <div class="flex justify-between">
                <span class="text-gray-500">Prix achat</span>
                <span class="font-semibold text-gray-800">{{ formatCurrency(article.prixachat) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-500">Prix vente</span>
                <span class="font-bold text-green-600">{{ formatCurrency(article.prixvente) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-gray-500">TVA</span>
                <span class="font-semibold text-gray-800">{{ article.tva ? article.tva + '%' : '-' }}</span>
              </div>
            </div>

            <!-- Actions -->
            <div class="flex gap-2 pt-3 border-t border-gray-100">
              <button
                @click="viewDetails(article)"
                class="flex-1 px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-sm"
              >
                <i class="pi pi-eye mr-1"></i>
                Détails
              </button>
              <button
                @click="downloadQR(article)"
                class="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition text-sm"
                title="Télécharger QR"
              >
                <i class="pi pi-qrcode"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Vue liste -->
      <div v-else class="bg-white rounded-xl shadow border border-gray-200 overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full">
            <thead class="bg-gray-50 border-b">
              <tr>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Image</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Article</th>
                <th class="px-4 py-3 text-left text-sm font-semibold text-gray-700">Variétés</th>
                <th class="px-4 py-3 text-right text-sm font-semibold text-gray-700">Prix achat</th>
                <th class="px-4 py-3 text-right text-sm font-semibold text-gray-700">Prix vente</th>
                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">TVA</th>
                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">QR</th>
                <th class="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              <tr
                v-for="article in paginatedArticles"
                :key="article.id"
                class="hover:bg-gray-50 transition"
              >
                <td class="px-4 py-3">
                  <div class="w-14 h-14 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                    <img
                      v-if="article.images && article.images.length > 0"
                      :src="getImageUrl(article.images[0].path)"
                      alt=""
                      class="w-full h-full object-cover"
                    />
                    <i v-else class="pi pi-image text-gray-300 text-xl"></i>
                  </div>
                </td>
                <td class="px-4 py-3">
                  <div class="font-semibold text-gray-900">{{ getProduitInfo(article) }}</div>
                  <div class="text-xs text-gray-500">ID: {{ article.id }}</div>
                </td>
                <td class="px-4 py-3">
                  <div v-if="article.varietes && article.varietes.length > 0" class="flex flex-wrap gap-1">
                    <span
                      v-for="v in article.varietes.slice(0, 2)"
                      :key="v.id"
                      :style="getVarieteStyle(v)"
                      class="px-2 py-0.5 rounded text-xs font-medium border"
                    >
                      {{ v.valeur }}
                    </span>
                    <span v-if="article.varietes.length > 2" class="text-xs text-gray-400">+{{ article.varietes.length - 2 }}</span>
                  </div>
                  <span v-else class="text-xs text-gray-400">-</span>
                </td>
                <td class="px-4 py-3 text-right">
                  <span class="font-medium text-gray-800">{{ formatCurrency(article.prixachat) }}</span>
                </td>
                <td class="px-4 py-3 text-right">
                  <span class="font-bold text-green-600">{{ formatCurrency(article.prixvente) }}</span>
                </td>
                <td class="px-4 py-3 text-center">
                  <span class="text-gray-700">{{ article.tva ? article.tva + '%' : '-' }}</span>
                </td>
                <td class="px-4 py-3 text-center">
                  <img
                    v-if="article.qrcode"
                    :src="`https://api.qrserver.com/v1/create-qr-code/?size=40x40&data=${article.qrcode}`"
                    alt="QR"
                    class="w-8 h-8 mx-auto rounded"
                  />
                  <span v-else class="text-xs text-gray-400">-</span>
                </td>
                <td class="px-4 py-3 text-center">
                  <div class="flex items-center justify-center gap-1">
                    <button
                      @click="viewDetails(article)"
                      class="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition"
                      title="Détails"
                    >
                      <i class="pi pi-eye"></i>
                    </button>
                    <button
                      @click="downloadQR(article)"
                      class="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition"
                      title="Télécharger QR"
                    >
                      <i class="pi pi-qrcode"></i>
                    </button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Pagination -->
      <div v-if="filteredArticles.length > perPage" class="flex items-center justify-center gap-2">
        <button
          @click="currentPage--"
          :disabled="currentPage === 1"
          class="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-indigo-500 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          <i class="pi pi-chevron-left"></i>
        </button>
        <span class="px-4 py-2 text-gray-700 font-medium">
          Page {{ currentPage }} / {{ totalPages }}
        </span>
        <button
          @click="currentPage++"
          :disabled="currentPage === totalPages"
          class="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-indigo-500 hover:text-indigo-600 disabled:opacity-50 disabled:cursor-not-allowed transition"
        >
          <i class="pi pi-chevron-right"></i>
        </button>
      </div>

      <!-- Modal détails article -->
      <div v-if="selectedArticle" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" @click.self="selectedArticle = null">
        <div class="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
          <!-- Header simple -->
          <div class="p-6 border-b flex items-center justify-between">
            <div>
              <h3 class="text-xl font-bold text-gray-900">{{ getProduitInfo(selectedArticle) }}</h3>
              <p class="text-sm text-gray-500 mt-1">Article #{{ selectedArticle.id }}</p>
            </div>
            <button
              @click="selectedArticle = null"
              class="p-2 hover:bg-gray-100 rounded-lg transition"
            >
              <i class="pi pi-times text-gray-500"></i>
            </button>
          </div>

          <div class="p-6">
            <!-- Image et QR Code côte à côte -->
            <div class="flex gap-6 mb-6">
              <!-- Image principale -->
              <div class="flex-1">
                <div class="aspect-square rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
                  <img
                    v-if="selectedArticle.images && selectedArticle.images.length > 0"
                    :src="getImageUrl(selectedArticle.images[0].path)"
                    alt=""
                    class="w-full h-full object-cover"
                  />
                  <div v-else class="text-center text-gray-400">
                    <i class="pi pi-image text-5xl"></i>
                    <p class="text-sm mt-2">Pas d'image</p>
                  </div>
                </div>
              </div>
              
              <!-- QR Code -->
              <div class="w-40 text-center">
                <img
                  :src="`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${selectedArticle.qrcode || 'ART-' + selectedArticle.id}`"
                  alt="QR Code"
                  class="w-full rounded-lg border"
                />
                <p class="text-xs text-gray-500 mt-2 font-mono">{{ selectedArticle.qrcode || `ART-${selectedArticle.id}` }}</p>
                <button
                  @click="downloadQR(selectedArticle)"
                  class="mt-2 px-3 py-1.5 text-sm text-blue-600 hover:bg-blue-50 rounded-lg transition"
                >
                  <i class="pi pi-download mr-1"></i>
                  Télécharger
                </button>
              </div>
            </div>

            <!-- Variétés -->
            <div v-if="selectedArticle.varietes && selectedArticle.varietes.length > 0" class="mb-6">
              <h4 class="text-sm font-medium text-gray-500 mb-2">Variétés</h4>
              <div class="flex flex-wrap gap-2">
                <span 
                  v-for="v in selectedArticle.varietes" 
                  :key="v.id"
                  :style="getVarieteStyle(v)"
                  class="px-3 py-1.5 rounded-lg text-sm font-medium border"
                >
                  {{ v.typeVariete?.label }}: {{ v.valeur }}
                </span>
              </div>
            </div>

            <!-- Informations prix -->
            <div class="border-t pt-6">
              <h4 class="text-sm font-medium text-gray-500 mb-4">Informations</h4>
              <div class="grid grid-cols-3 gap-6">
                <div class="text-center">
                  <p class="text-xs text-gray-400 uppercase tracking-wide">Prix d'achat</p>
                  <p class="text-2xl font-bold text-gray-800 mt-1">{{ formatCurrency(selectedArticle.prixachat) }}</p>
                </div>
                <div class="text-center">
                  <p class="text-xs text-gray-400 uppercase tracking-wide">Prix de vente</p>
                  <p class="text-2xl font-bold text-green-600 mt-1">{{ formatCurrency(selectedArticle.prixvente) }}</p>
                </div>
                <div class="text-center">
                  <p class="text-xs text-gray-400 uppercase tracking-wide">TVA</p>
                  <p class="text-2xl font-bold text-gray-800 mt-1">{{ selectedArticle.tva ? selectedArticle.tva + '%' : '-' }}</p>
                </div>
              </div>
            </div>

            <!-- Marge calculée -->
            <div class="mt-4 p-4 bg-gray-50 rounded-lg text-center">
              <p class="text-xs text-gray-500">Marge bénéficiaire</p>
              <p class="text-lg font-bold text-green-600">
                {{ formatCurrency(selectedArticle.prixvente - selectedArticle.prixachat) }}
                <span class="text-sm font-normal text-gray-500">
                  ({{ selectedArticle.prixachat ? Math.round((selectedArticle.prixvente - selectedArticle.prixachat) / selectedArticle.prixachat * 100) : 0 }}%)
                </span>
              </p>
            </div>

            <!-- Statut -->
            <div class="mt-4 flex items-center justify-center gap-2 text-sm">
              <span :class="selectedArticle.etat ? 'text-green-600' : 'text-gray-400'">
                <i :class="selectedArticle.etat ? 'pi pi-check-circle' : 'pi pi-times-circle'" class="mr-1"></i>
                {{ selectedArticle.etat ? 'Article actif' : 'Article inactif' }}
              </span>
            </div>
          </div>
        </div>
      </div>

    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import articleService from '@/services/inventory/articleService'
import varieteService from '@/services/inventory/varieteService'
import typeVarieteService from '@/services/inventory/typeVarieteService'
import catalogueService from '@/services/inventory/catalogueService'
import familleService from '@/services/inventory/familleService'
import produitService from '@/services/inventory/produitService'
import stockService from '@/services/inventory/stockService'
import lotService from '@/services/inventory/lotService'
import imageService from '@/services/imageService'
import { useNotification } from '@/composables/useNotification'

const { error: showError } = useNotification()

const loading = ref(true)
const articles = ref([])
const varietes = ref([])
const typeVarietes = ref([])
const catalogues = ref([])
const familles = ref([])
const produits = ref([])
const stocks = ref([])
const lots = ref([])
const articleImages = ref({})

const selectedArticle = ref(null)
const viewMode = ref('grid')
const currentPage = ref(1)
const perPage = 12

const filters = ref({
  search: '',
  catalogueId: '',
  familleId: '',
  produitId: '',
  stockId: '',
  hasPromotion: '',
  prixMin: null,
  prixMax: null
})

// Computed
const articlesActifs = computed(() => articles.value.filter(a => a.statut).length)
const articlesEnPromotion = computed(() => articles.value.filter(a => a.promotion).length)
const valeurTotale = computed(() => articles.value.reduce((sum, a) => sum + (a.prixvente * a.quantitedisponible), 0))
const articlesExpirant = computed(() => {
  const today = new Date()
  const in30Days = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
  return articles.value.filter(a => a.dateexpiration && new Date(a.dateexpiration) <= in30Days).length
})

const filteredFamilles = computed(() => {
  if (!filters.value.catalogueId) return familles.value
  return familles.value.filter(f => f.catalogue?.id == filters.value.catalogueId)
})

const filteredProduits = computed(() => {
  if (!filters.value.familleId) return produits.value
  return produits.value.filter(p => p.famille?.id == filters.value.familleId)
})

const filteredArticles = computed(() => {
  let result = articles.value

  // Recherche textuelle
  if (filters.value.search) {
    const search = filters.value.search.toLowerCase()
    result = result.filter(a =>
      a.id.toString().includes(search) ||
      (a.qrcode && a.qrcode.toLowerCase().includes(search)) ||
      a.prixvente.toString().includes(search)
    )
  }

  // Filtre par catalogue (via lot → produit → famille → catalogue)
  if (filters.value.catalogueId) {
    const famillesFiltered = familles.value.filter(f => f.catalogue?.id == filters.value.catalogueId).map(f => f.id)
    const produitsFiltered = produits.value.filter(p => famillesFiltered.includes(p.famille?.id)).map(p => p.id)
    const lotsFiltered = lots.value.filter(l => produitsFiltered.includes(l.produit?.id)).map(l => l.id)
    result = result.filter(a => lotsFiltered.includes(a.lot?.id))
  }

  // Filtre par famille (via lot → produit → famille)
  if (filters.value.familleId) {
    const produitsFiltered = produits.value.filter(p => p.famille?.id == filters.value.familleId).map(p => p.id)
    const lotsFiltered = lots.value.filter(l => produitsFiltered.includes(l.produit?.id)).map(l => l.id)
    result = result.filter(a => lotsFiltered.includes(a.lot?.id))
  }

  // Filtre par produit (via lot)
  if (filters.value.produitId) {
    const lotsFiltered = lots.value.filter(l => l.produit?.id == filters.value.produitId).map(l => l.id)
    result = result.filter(a => lotsFiltered.includes(a.lot?.id))
  }

  // Filtre par stock (via lot)
  if (filters.value.stockId) {
    const lotsFiltered = lots.value.filter(l => l.stock?.id == filters.value.stockId).map(l => l.id)
    result = result.filter(a => lotsFiltered.includes(a.lot?.id))
  }

  // Filtre promotion
  if (filters.value.hasPromotion === 'oui') {
    result = result.filter(a => a.promotion)
  } else if (filters.value.hasPromotion === 'non') {
    result = result.filter(a => !a.promotion)
  }

  // Filtre prix
  if (filters.value.prixMin) {
    result = result.filter(a => a.prixvente >= filters.value.prixMin)
  }
  if (filters.value.prixMax) {
    result = result.filter(a => a.prixvente <= filters.value.prixMax)
  }

  return result
})

const totalPages = computed(() => Math.ceil(filteredArticles.value.length / perPage))

const paginatedArticles = computed(() => {
  const start = (currentPage.value - 1) * perPage
  return filteredArticles.value.slice(start, start + perPage)
})

// Methods
const loadAll = async () => {
  try {
    loading.value = true
    const [articlesRes, varietesRes, typeVarietesRes, cataloguesRes, famillesRes, produitsRes, stocksRes, lotsRes] = await Promise.all([
      articleService.getAll(),
      varieteService.getAll(),
      typeVarieteService.getAll(),
      catalogueService.getAll(),
      familleService.getAll(),
      produitService.getAll(),
      stockService.getAll(),
      lotService.getAll()
    ])

    articles.value = articlesRes.data
    varietes.value = varietesRes.data
    typeVarietes.value = typeVarietesRes.data
    catalogues.value = cataloguesRes.data
    familles.value = famillesRes.data
    produits.value = produitsRes.data
    stocks.value = stocksRes.data
    lots.value = lotsRes.data

    // Charger les images pour tous les articles
    await loadArticleImages()
  } catch (error) {
    console.error('Erreur chargement:', error)
    showError('Erreur lors du chargement des données')
  } finally {
    loading.value = false
  }
}

const loadArticleImages = async () => {
  try {
    // Charger toutes les images
    const imagesRes = await imageService.getAll()
    const images = imagesRes.data

    // Organiser les images par article
    const imageMap = {}
    images.forEach(img => {
      const articleId = img.article?.id
      if (articleId) {
        if (!imageMap[articleId]) {
          imageMap[articleId] = []
        }
        imageMap[articleId].push(imageService.getImageUrl(img.path))
      }
    })

    articleImages.value = imageMap
  } catch (error) {
    console.error('Erreur chargement images:', error)
  }
}

const getArticleImage = (articleId) => {
  const images = articleImages.value[articleId]
  return images && images.length > 0 ? images[0] : null
}

const getImageUrl = (path) => {
  return imageService.getImageUrl(path)
}

// Style pour les variétés (couleurs pour type couleur, gris pour les autres)
const getVarieteStyle = (variete) => {
  if (!variete?.typeVariete?.label) {
    return { backgroundColor: '#f3f4f6', color: '#374151', borderColor: '#d1d5db' }
  }
  
  const typeName = variete.typeVariete.label.toLowerCase()
  
  // Si c'est un type couleur, utiliser la valeur comme couleur de fond
  if (typeName.includes('couleur') || typeName.includes('color')) {
    const colorValue = variete.valeur?.toLowerCase() || ''
    const colorMap = {
      'rouge': '#ef4444', 'red': '#ef4444',
      'bleu': '#3b82f6', 'blue': '#3b82f6',
      'vert': '#22c55e', 'green': '#22c55e',
      'jaune': '#eab308', 'yellow': '#eab308',
      'noir': '#1f2937', 'black': '#1f2937',
      'blanc': '#f9fafb', 'white': '#f9fafb',
      'orange': '#f97316',
      'rose': '#ec4899', 'pink': '#ec4899',
      'violet': '#8b5cf6', 'purple': '#8b5cf6',
      'gris': '#6b7280', 'gray': '#6b7280',
      'marron': '#92400e', 'brown': '#92400e',
      'beige': '#d4c4a8'
    }
    
    const isHex = /^#[0-9A-Fa-f]{6}$/.test(colorValue) || /^#[0-9A-Fa-f]{3}$/.test(colorValue)
    let bgColor = isHex ? colorValue : (colorMap[colorValue] || '#f3f4f6')
    
    const luminance = getLuminance(bgColor)
    return { 
      backgroundColor: bgColor, 
      color: luminance > 0.5 ? '#000000' : '#ffffff',
      borderColor: luminance > 0.5 ? '#d1d5db' : bgColor
    }
  }
  
  // Pour les autres types, fond gris neutre
  return { backgroundColor: '#f3f4f6', color: '#374151', borderColor: '#e5e7eb' }
}

const getLuminance = (hexColor) => {
  if (!hexColor || !hexColor.startsWith('#')) return 0.5
  const hex = hexColor.replace('#', '')
  const r = parseInt(hex.length === 3 ? hex[0]+hex[0] : hex.substring(0, 2), 16)
  const g = parseInt(hex.length === 3 ? hex[1]+hex[1] : hex.substring(2, 4), 16)
  const b = parseInt(hex.length === 3 ? hex[2]+hex[2] : hex.substring(4, 6), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

const formatCurrency = (value) => {
  return new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF', minimumFractionDigits: 0 }).format(value || 0)
}

const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  return new Date(dateStr).toLocaleDateString('fr-FR')
}

const isExpiringSoon = (dateStr) => {
  if (!dateStr) return false
  const expDate = new Date(dateStr)
  const today = new Date()
  const in30Days = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
  return expDate <= in30Days && expDate >= today
}

const getLotInfo = (lotId) => {
  const lot = lots.value.find(l => l.id == lotId)
  return lot?.libelle || 'N/A'
}

const getProduitInfo = (article) => {
  // Si l'article a un produit directement
  if (article?.produit?.designation) {
    return article.produit.designation
  }
  // Sinon chercher via le lot (ancienne logique)
  const lotId = article?.lot?.id
  if (lotId) {
    const lot = lots.value.find(l => l.id == lotId)
    if (lot?.produit?.id) {
      const produit = produits.value.find(p => p.id == lot.produit.id)
      return produit?.designation || 'N/A'
    }
  }
  return 'Article #' + (article?.id || '?')
}

const getArticleVarietes = (articleId) => {
  return varietes.value.filter(v => v.article?.id == articleId)
}

const getTypeVarieteLabel = (typeId) => {
  const type = typeVarietes.value.find(t => t.id == typeId)
  return type?.label || 'N/A'
}

const resetFilters = () => {
  filters.value = {
    search: '',
    catalogueId: '',
    familleId: '',
    produitId: '',
    stockId: '',
    hasPromotion: '',
    prixMin: null,
    prixMax: null
  }
  currentPage.value = 1
}

const onCatalogueChange = () => {
  filters.value.familleId = ''
  filters.value.produitId = ''
}

const onFamilleChange = () => {
  filters.value.produitId = ''
}

const viewDetails = (article) => {
  selectedArticle.value = article
}

const downloadQR = (article) => {
  const qrData = article.qrcode || `ART-${article.id}`
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=500x500&data=${qrData}`
  const link = document.createElement('a')
  link.href = qrUrl
  link.download = `QR-Article-${article.id}.png`
  link.click()
}

onMounted(() => {
  loadAll()
})
</script>

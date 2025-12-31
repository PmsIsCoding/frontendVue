<template>
  <DashboardLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">💰 Gestion des Promotions</h1>
          <p class="text-sm text-gray-600 mt-1">Créer et gérer les offres promotionnelles applicables aux articles</p>
        </div>
        <button 
          @click="openModal()"
          class="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
        >
          <i class="pi pi-plus"></i>
          <span>Nouvelle Promotion</span>
        </button>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Total Promotions</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ promotions.length }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-percentage text-2xl text-purple-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">En Cours</p>
              <p class="text-2xl font-bold text-green-600 mt-1">{{ promotionsEnCours }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-check-circle text-2xl text-green-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">À Venir</p>
              <p class="text-2xl font-bold text-blue-600 mt-1">{{ promotionsAVenir }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-clock text-2xl text-blue-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Expirées</p>
              <p class="text-2xl font-bold text-gray-600 mt-1">{{ promotionsExpirees }}</p>
            </div>
            <div class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-times-circle text-2xl text-gray-600"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-lg shadow p-4">
        <div class="flex flex-wrap gap-3">
          <input
            v-model="searchTerm"
            type="text"
            placeholder="Rechercher par titre ou code promo..."
            class="flex-1 min-w-[250px] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <select v-model="filterStatut" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500">
            <option value="">Tous les statuts</option>
            <option value="active">En cours</option>
            <option value="upcoming">À venir</option>
            <option value="expired">Expirées</option>
          </select>
          <button @click="loadData" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
            <i class="pi pi-refresh"></i>
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <i class="pi pi-spin pi-spinner text-4xl text-purple-500"></i>
        <p class="mt-2 text-gray-500">Chargement...</p>
      </div>

      <!-- Promotions Grid -->
      <div v-else>
        <div v-if="filteredPromotions.length === 0" class="bg-white rounded-lg shadow p-12 text-center text-gray-500">
          <i class="pi pi-inbox text-4xl mb-2"></i>
          <p>Aucune promotion trouvée</p>
        </div>

        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <!-- Promo Card -->
          <div 
            v-for="promo in filteredPromotions" 
            :key="promo.id"
            class="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition"
            :class="getStatusBorderClass(promo)"
          >
            <div class="p-6">
              <div class="flex items-start justify-between mb-4">
                <div class="flex-1">
                  <span :class="getStatusBadgeClass(promo)">
                    {{ getStatusLabel(promo) }}
                  </span>
                  <h3 class="text-lg font-bold text-gray-900 mt-3">{{ promo.label || promo.designation }}</h3>
                  <p class="text-sm text-gray-600 mt-1">{{ promo.description || 'Aucune description' }}</p>
                </div>
              </div>

              <!-- Détails -->
              <div class="space-y-3 mb-4">
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Référence</span>
                  <span class="font-mono text-gray-900">{{ promo.reference || 'N/A' }}</span>
                </div>
                <div class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Réduction</span>
                  <span class="text-2xl font-bold text-purple-600">{{ promo.pourcentage || 0 }}%</span>
                </div>
                <div v-if="promo.dateDebut" class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Début</span>
                  <span class="text-gray-900">{{ formatDate(promo.dateDebut) }}</span>
                </div>
                <div v-if="promo.dateFin" class="flex items-center justify-between text-sm">
                  <span class="text-gray-600">Fin</span>
                  <span class="text-gray-900">{{ formatDate(promo.dateFin) }}</span>
                </div>
              </div>

              <!-- Barre de progression (si en cours) -->
              <div v-if="getStatus(promo) === 'active' && promo.dateDebut && promo.dateFin" class="mb-4">
                <div class="flex justify-between text-xs text-gray-500 mb-1">
                  <span>Progression</span>
                  <span>{{ getProgressPercent(promo) }}%</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    class="bg-purple-600 h-2 rounded-full transition-all"
                    :style="{ width: getProgressPercent(promo) + '%' }"
                  ></div>
                </div>
              </div>

              <!-- Actions -->
              <div class="flex items-center gap-2 pt-4 border-t">
                <button 
                  @click="openModal(promo)"
                  class="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-purple-600 hover:bg-purple-50 rounded-lg transition"
                >
                  <i class="pi pi-pencil text-sm"></i>
                  <span>Modifier</span>
                </button>
                <button 
                  @click="deletePromotion(promo)"
                  class="flex-1 flex items-center justify-center gap-2 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <i class="pi pi-trash text-sm"></i>
                  <span>Supprimer</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Info Box -->
      <div class="bg-purple-50 border border-purple-200 rounded-lg p-4">
        <div class="flex gap-3">
          <i class="pi pi-info-circle text-purple-600 text-xl"></i>
          <div>
            <h3 class="font-semibold text-purple-900 mb-1">Gestion des Promotions</h3>
            <p class="text-sm text-purple-800">
              Les promotions sont appliquées aux articles lors de la vente. 
              Définissez les dates de début et fin pour activer automatiquement les remises.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <h3 class="text-xl font-bold mb-4">
          {{ editing ? 'Modifier la Promotion' : 'Nouvelle Promotion' }}
        </h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
            <input
              v-model="form.label"
              type="text"
              placeholder="Ex: Black Friday, Soldes d'été..."
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Référence / Code promo</label>
            <input
              v-model="form.reference"
              type="text"
              placeholder="BLACKFRIDAY2024"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Pourcentage de réduction *</label>
            <div class="relative">
              <input
                v-model.number="form.pourcentage"
                type="number"
                min="0"
                max="100"
                placeholder="15"
                class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500 pr-12"
              />
              <span class="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">%</span>
            </div>
          </div>
          
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Date de début</label>
              <input
                v-model="form.dateDebut"
                type="date"
                class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Date de fin</label>
              <input
                v-model="form.dateFin"
                type="date"
                class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="form.description"
              rows="3"
              placeholder="Description de la promotion"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
            ></textarea>
          </div>
          
          <div class="flex items-center gap-2">
            <input
              v-model="form.etat"
              type="checkbox"
              id="promoEtat"
              class="w-4 h-4 text-purple-600"
            />
            <label for="promoEtat" class="text-sm text-gray-700">Promotion active</label>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button
            @click="showModal = false"
            class="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            Annuler
          </button>
          <button
            @click="savePromotion"
            :disabled="!form.label || !form.pourcentage || saving"
            class="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 transition"
          >
            {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
          </button>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import promotionService from '@/services/inventory/promotionService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

// État
const loading = ref(false)
const saving = ref(false)

// Données
const promotions = ref([])

// Filtres
const searchTerm = ref('')
const filterStatut = ref('')

// Modal
const showModal = ref(false)
const editing = ref(null)
const form = ref({
  label: '',
  reference: '',
  description: '',
  pourcentage: null,
  dateDebut: '',
  dateFin: '',
  etat: true
})

// Computed
const promotionsEnCours = computed(() => promotions.value.filter(p => getStatus(p) === 'active').length)
const promotionsAVenir = computed(() => promotions.value.filter(p => getStatus(p) === 'upcoming').length)
const promotionsExpirees = computed(() => promotions.value.filter(p => getStatus(p) === 'expired').length)

const filteredPromotions = computed(() => {
  let result = promotions.value
  
  if (filterStatut.value) {
    result = result.filter(p => getStatus(p) === filterStatut.value)
  }
  
  if (searchTerm.value) {
    const search = searchTerm.value.toLowerCase()
    result = result.filter(p => 
      p.label?.toLowerCase().includes(search) ||
      p.reference?.toLowerCase().includes(search) ||
      p.description?.toLowerCase().includes(search)
    )
  }
  
  return result
})

// Méthodes helpers
const getStatus = (promo) => {
  if (!promo.etat) return 'expired'
  
  const now = new Date()
  const debut = promo.dateDebut ? new Date(promo.dateDebut) : null
  const fin = promo.dateFin ? new Date(promo.dateFin) : null
  
  if (fin && now > fin) return 'expired'
  if (debut && now < debut) return 'upcoming'
  return 'active'
}

const getStatusLabel = (promo) => {
  const status = getStatus(promo)
  switch (status) {
    case 'active': return 'En Cours'
    case 'upcoming': return 'À Venir'
    case 'expired': return 'Expirée'
    default: return 'Inconnu'
  }
}

const getStatusBadgeClass = (promo) => {
  const status = getStatus(promo)
  switch (status) {
    case 'active': return 'px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full font-semibold'
    case 'upcoming': return 'px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full font-semibold'
    case 'expired': return 'px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-semibold'
    default: return 'px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full font-semibold'
  }
}

const getStatusBorderClass = (promo) => {
  const status = getStatus(promo)
  switch (status) {
    case 'active': return 'border-t-4 border-green-500'
    case 'upcoming': return 'border-t-4 border-blue-500'
    case 'expired': return 'border-t-4 border-gray-300'
    default: return ''
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return 'N/A'
  const date = new Date(dateStr)
  return date.toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' })
}

const getProgressPercent = (promo) => {
  const debut = new Date(promo.dateDebut)
  const fin = new Date(promo.dateFin)
  const now = new Date()
  
  const total = fin - debut
  const elapsed = now - debut
  
  const percent = Math.round((elapsed / total) * 100)
  return Math.min(100, Math.max(0, percent))
}

// CRUD
const loadData = async () => {
  loading.value = true
  try {
    const res = await promotionService.getAll()
    promotions.value = res.data || []
  } catch (err) {
    handleError(err, 'Erreur lors du chargement des promotions')
  } finally {
    loading.value = false
  }
}

const openModal = (promo = null) => {
  editing.value = promo
  if (promo) {
    form.value = {
      label: promo.label || promo.designation || '',
      reference: promo.reference || '',
      description: promo.description || '',
      pourcentage: promo.pourcentage || 0,
      dateDebut: promo.dateDebut ? promo.dateDebut.substring(0, 10) : '',
      dateFin: promo.dateFin ? promo.dateFin.substring(0, 10) : '',
      etat: promo.etat !== false
    }
  } else {
    form.value = { 
      label: '', 
      reference: '', 
      description: '', 
      pourcentage: null, 
      dateDebut: '', 
      dateFin: '', 
      etat: true 
    }
  }
  showModal.value = true
}

const savePromotion = async () => {
  saving.value = true
  try {
    const data = { 
      ...form.value,
      designation: form.value.label // Alias pour compatibilité backend
    }
    
    if (editing.value) {
      await promotionService.update(editing.value.id, data)
    } else {
      await promotionService.create(data)
    }
    
    showModal.value = false
    await loadData()
    success(editing.value ? 'Promotion modifiée avec succès' : 'Promotion créée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de la promotion')
  } finally {
    saving.value = false
  }
}

const deletePromotion = async (promo) => {
  const confirmed = await confirmDelete({
    message: `Êtes-vous sûr de vouloir supprimer la promotion "${promo.label || promo.designation}" ?`,
    header: 'Supprimer la promotion'
  })
  
  if (!confirmed) return
  
  try {
    await promotionService.delete(promo.id)
    await loadData()
    success('Promotion supprimée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la promotion')
  }
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <DashboardLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Catalogues & Familles</h1>
          <p class="text-sm text-gray-600 mt-1">Gestion hiérarchique des catalogues et de leurs familles de produits</p>
        </div>
        <button 
          @click="openCatalogueModal()"
          class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          <i class="pi pi-plus"></i>
          <span>Nouveau Catalogue</span>
        </button>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Total Catalogues</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ catalogues.length }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-book text-2xl text-blue-600"></i>
            </div>
          </div>
          <p class="text-xs text-gray-500 mt-3">{{ cataloguesActifs }} actifs</p>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Total Familles</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ familles.length }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-sitemap text-2xl text-purple-600"></i>
            </div>
          </div>
          <p class="text-xs text-gray-500 mt-3">{{ famillesActives }} actives</p>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Moy. Familles/Catalogue</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ moyenneFamillesParCatalogue }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-chart-bar text-2xl text-green-600"></i>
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
            placeholder="Rechercher un catalogue ou famille..."
            class="flex-1 min-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <select v-model="filterEtat" class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500">
            <option value="">Tous les états</option>
            <option value="true">Actif</option>
            <option value="false">Inactif</option>
          </select>
          <button @click="loadData" class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
            <i class="pi pi-refresh"></i>
          </button>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <i class="pi pi-spin pi-spinner text-4xl text-blue-500"></i>
        <p class="mt-2 text-gray-500">Chargement...</p>
      </div>

      <!-- Catalogues Tree View -->
      <div v-else class="bg-white rounded-lg shadow">
        <div class="p-6 border-b flex items-center justify-between">
          <h2 class="text-lg font-semibold text-gray-900">Arbre des Catalogues</h2>
          <span class="text-sm text-gray-500">{{ filteredCatalogues.length }} catalogue(s)</span>
        </div>
        
        <div v-if="filteredCatalogues.length === 0" class="p-12 text-center text-gray-500">
          <i class="pi pi-inbox text-4xl mb-2"></i>
          <p>Aucun catalogue trouvé</p>
        </div>

        <div v-else class="p-6 space-y-4">
          <!-- Catalogue Item -->
          <div 
            v-for="catalogue in filteredCatalogues" 
            :key="catalogue.id" 
            class="border border-gray-200 rounded-lg"
          >
            <!-- Catalogue Header -->
            <div 
              @click="toggleCatalogue(catalogue.id)"
              class="flex items-center justify-between p-4 bg-gray-50 cursor-pointer hover:bg-gray-100 transition"
            >
              <div class="flex items-center gap-3">
                <i 
                  :class="[
                    'text-gray-600 transition-transform',
                    expandedCatalogues.includes(catalogue.id) ? 'pi pi-chevron-down' : 'pi pi-chevron-right'
                  ]"
                ></i>
                <i class="pi pi-book text-blue-600 text-xl"></i>
                <div>
                  <h3 class="font-semibold text-gray-900">{{ catalogue.label }}</h3>
                  <p class="text-xs text-gray-500">
                    {{ catalogue.reference || 'N/A' }} • {{ getFamillesByCatalogue(catalogue.id).length }} famille(s)
                  </p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span :class="[
                  'px-2 py-1 text-xs rounded-full',
                  catalogue.etat ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                ]">
                  {{ catalogue.etat ? 'Actif' : 'Inactif' }}
                </span>
                <button 
                  @click.stop="openCatalogueModal(catalogue)"
                  class="p-2 hover:bg-gray-200 rounded transition"
                  title="Modifier"
                >
                  <i class="pi pi-pencil text-gray-600"></i>
                </button>
                <button 
                  @click.stop="deleteCatalogue(catalogue)"
                  class="p-2 hover:bg-gray-200 rounded transition"
                  title="Supprimer"
                >
                  <i class="pi pi-trash text-red-600"></i>
                </button>
              </div>
            </div>

            <!-- Familles (expanded) -->
            <div 
              v-if="expandedCatalogues.includes(catalogue.id)" 
              class="pl-12 pr-4 pb-4 pt-2 space-y-2"
            >
              <!-- Famille Item -->
              <div 
                v-for="famille in getFamillesByCatalogue(catalogue.id)"
                :key="famille.id"
                class="flex items-center justify-between p-3 border border-gray-200 rounded hover:bg-gray-50 transition"
              >
                <div class="flex items-center gap-3">
                  <i class="pi pi-tag text-purple-600"></i>
                  <div>
                    <p class="font-medium text-gray-800">{{ famille.label }}</p>
                    <p class="text-xs text-gray-500">{{ famille.reference || 'N/A' }}</p>
                  </div>
                </div>
                <div class="flex items-center gap-2">
                  <span :class="[
                    'px-2 py-1 text-xs rounded-full',
                    famille.etat ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                  ]">
                    {{ famille.etat ? 'Actif' : 'Inactif' }}
                  </span>
                  <button 
                    @click="openFamilleModal(famille, catalogue)"
                    class="p-1.5 hover:bg-gray-200 rounded transition"
                    title="Modifier"
                  >
                    <i class="pi pi-pencil text-sm text-gray-600"></i>
                  </button>
                  <button 
                    @click="deleteFamille(famille)"
                    class="p-1.5 hover:bg-gray-200 rounded transition"
                    title="Supprimer"
                  >
                    <i class="pi pi-trash text-sm text-red-600"></i>
                  </button>
                </div>
              </div>

              <!-- Add Famille Button -->
              <button 
                @click="openFamilleModal(null, catalogue)"
                class="w-full p-2 border-2 border-dashed border-gray-300 rounded text-sm text-gray-600 hover:border-blue-500 hover:text-blue-600 transition"
              >
                + Ajouter une famille
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Info Box -->
      <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div class="flex gap-3">
          <i class="pi pi-info-circle text-blue-600 text-xl"></i>
          <div>
            <h3 class="font-semibold text-blue-900 mb-1">Gestion en Cascade</h3>
            <p class="text-sm text-blue-800">
              Les familles sont créées et gérées directement depuis leur catalogue parent. 
              Cliquez sur un catalogue pour le déplier et gérer ses familles.
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Catalogue -->
    <div v-if="showCatalogueModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg">
        <h3 class="text-xl font-bold mb-4">
          {{ editingCatalogue ? 'Modifier le Catalogue' : 'Nouveau Catalogue' }}
        </h3>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Libellé *</label>
            <input
              v-model="catalogueForm.label"
              type="text"
              placeholder="Nom du catalogue"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="catalogueForm.description"
              rows="3"
              placeholder="Description optionnelle"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            ></textarea>
          </div>
          
          <div class="flex items-center gap-2">
            <input
              v-model="catalogueForm.etat"
              type="checkbox"
              id="catalogueEtat"
              class="w-4 h-4 text-blue-600"
            />
            <label for="catalogueEtat" class="text-sm text-gray-700">Actif</label>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button
            @click="showCatalogueModal = false"
            class="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            Annuler
          </button>
          <button
            @click="saveCatalogue"
            :disabled="!catalogueForm.label || saving"
            class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Famille -->
    <div v-if="showFamilleModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-2xl shadow-2xl p-6 w-full max-w-lg">
        <h3 class="text-xl font-bold mb-4">
          {{ editingFamille ? 'Modifier la Famille' : 'Nouvelle Famille' }}
        </h3>
        <p class="text-sm text-gray-500 mb-4">
          Catalogue: <span class="font-semibold text-gray-700">{{ familleParentCatalogue?.label }}</span>
        </p>
        
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Libellé *</label>
            <input
              v-model="familleForm.label"
              type="text"
              placeholder="Nom de la famille"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              v-model="familleForm.description"
              rows="3"
              placeholder="Description optionnelle"
              class="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
            ></textarea>
          </div>
          
          <div class="flex items-center gap-2">
            <input
              v-model="familleForm.etat"
              type="checkbox"
              id="familleEtat"
              class="w-4 h-4 text-purple-600"
            />
            <label for="familleEtat" class="text-sm text-gray-700">Active</label>
          </div>
        </div>
        
        <div class="flex gap-3 mt-6">
          <button
            @click="showFamilleModal = false"
            class="flex-1 px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
          >
            Annuler
          </button>
          <button
            @click="saveFamille"
            :disabled="!familleForm.label || saving"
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
import catalogueService from '@/services/inventory/catalogueService'
import familleService from '@/services/inventory/familleService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, warn, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

// État
const loading = ref(false)
const saving = ref(false)

// Données
const catalogues = ref([])
const familles = ref([])

// Filtres
const searchTerm = ref('')
const filterEtat = ref('')

// UI
const expandedCatalogues = ref([])

// Modal Catalogue
const showCatalogueModal = ref(false)
const editingCatalogue = ref(null)
const catalogueForm = ref({
  label: '',
  reference: '',
  description: '',
  etat: true
})

// Modal Famille
const showFamilleModal = ref(false)
const editingFamille = ref(null)
const familleParentCatalogue = ref(null)
const familleForm = ref({
  label: '',
  reference: '',
  description: '',
  etat: true
})

// Computed
const cataloguesActifs = computed(() => catalogues.value.filter(c => c.etat).length)
const famillesActives = computed(() => familles.value.filter(f => f.etat).length)
const moyenneFamillesParCatalogue = computed(() => {
  if (catalogues.value.length === 0) return 0
  return (familles.value.length / catalogues.value.length).toFixed(1)
})

const filteredCatalogues = computed(() => {
  let result = catalogues.value
  
  if (filterEtat.value !== '') {
    const etatBool = filterEtat.value === 'true'
    result = result.filter(c => c.etat === etatBool)
  }
  
  if (searchTerm.value) {
    const search = searchTerm.value.toLowerCase()
    result = result.filter(c => 
      c.label?.toLowerCase().includes(search) ||
      c.reference?.toLowerCase().includes(search) ||
      getFamillesByCatalogue(c.id).some(f => 
        f.label?.toLowerCase().includes(search) ||
        f.reference?.toLowerCase().includes(search)
      )
    )
  }
  
  return result
})

// Méthodes
const loadData = async () => {
  loading.value = true
  try {
    const [catRes, famRes] = await Promise.all([
      catalogueService.getAll(),
      familleService.getAll()
    ])
    catalogues.value = catRes.data || []
    familles.value = famRes.data || []
  } catch (err) {
    handleError(err, 'Erreur lors du chargement des données')
  } finally {
    loading.value = false
  }
}

const getFamillesByCatalogue = (catalogueId) => {
  return familles.value.filter(f => f.catalogue?.id === catalogueId)
}

const toggleCatalogue = (catalogueId) => {
  const index = expandedCatalogues.value.indexOf(catalogueId)
  if (index >= 0) {
    expandedCatalogues.value.splice(index, 1)
  } else {
    expandedCatalogues.value.push(catalogueId)
  }
}

// CRUD Catalogue
const openCatalogueModal = (catalogue = null) => {
  editingCatalogue.value = catalogue
  if (catalogue) {
    catalogueForm.value = {
      label: catalogue.label || '',
      reference: catalogue.reference || '',
      description: catalogue.description || '',
      etat: catalogue.etat !== false
    }
  } else {
    catalogueForm.value = { label: '', reference: '', description: '', etat: true }
  }
  showCatalogueModal.value = true
}

const saveCatalogue = async () => {
  saving.value = true
  try {
    const data = { ...catalogueForm.value }
    
    if (editingCatalogue.value) {
      await catalogueService.update(editingCatalogue.value.id, data)
    } else {
      await catalogueService.create(data)
    }
    
    showCatalogueModal.value = false
    await loadData()
    success(editingCatalogue.value ? 'Catalogue modifié avec succès' : 'Catalogue créé avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde du catalogue')
  } finally {
    saving.value = false
  }
}

const deleteCatalogue = async (catalogue) => {
  const famillesCount = getFamillesByCatalogue(catalogue.id).length
  if (famillesCount > 0) {
    warn(`Impossible de supprimer: ce catalogue contient ${famillesCount} famille(s). Supprimez d'abord les familles.`)
    return
  }
  
  const confirmed = await confirmDelete({
    message: `Êtes-vous sûr de vouloir supprimer le catalogue "${catalogue.label}" ?`,
    header: 'Supprimer le catalogue'
  })
  
  if (!confirmed) return
  
  try {
    await catalogueService.delete(catalogue.id)
    await loadData()
    success('Catalogue supprimé avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression du catalogue')
  }
}

// CRUD Famille
const openFamilleModal = (famille = null, catalogue = null) => {
  editingFamille.value = famille
  familleParentCatalogue.value = catalogue || (famille ? catalogues.value.find(c => c.id === famille.catalogue?.id) : null)
  
  if (famille) {
    familleForm.value = {
      label: famille.label || '',
      reference: famille.reference || '',
      description: famille.description || '',
      etat: famille.etat !== false
    }
  } else {
    familleForm.value = { label: '', reference: '', description: '', etat: true }
  }
  showFamilleModal.value = true
}

const saveFamille = async () => {
  if (!familleParentCatalogue.value) {
    warn('Veuillez sélectionner un catalogue parent')
    return
  }
  
  saving.value = true
  try {
    const data = {
      ...familleForm.value,
      catalogue: familleParentCatalogue.value
    }
    
    if (editingFamille.value) {
      await familleService.update(editingFamille.value.id, data)
    } else {
      await familleService.create(data)
    }
    
    showFamilleModal.value = false
    await loadData()
    success(editingFamille.value ? 'Famille modifiée avec succès' : 'Famille créée avec succès')
    
    // Ouvrir le catalogue parent pour voir la nouvelle famille
    if (!expandedCatalogues.value.includes(familleParentCatalogue.value.id)) {
      expandedCatalogues.value.push(familleParentCatalogue.value.id)
    }
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de la famille')
  } finally {
    saving.value = false
  }
}

const deleteFamille = async (famille) => {
  const confirmed = await confirmDelete({
    message: `Êtes-vous sûr de vouloir supprimer la famille "${famille.label}" ?`,
    header: 'Supprimer la famille'
  })
  
  if (!confirmed) return
  
  try {
    await familleService.delete(famille.id)
    await loadData()
    success('Famille supprimée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la famille')
  }
}

onMounted(() => {
  loadData()
})
</script>

<template>
  <div class="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-200 p-6 hover:shadow-2xl transition-shadow duration-300">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-xl font-bold text-gray-900 flex items-center">
          <span class="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 text-white font-bold mr-3 shadow-md">1</span>
          Catalogue, Famille & Produit
        </h2>
        <p class="text-sm text-gray-600 mt-1 ml-13">Définissez la classification du produit</p>
      </div>
      <i v-if="isComplete" class="pi pi-check-circle text-4xl text-green-500 animate-pulse"></i>
    </div>

    <!-- Étape 1: Catalogue -->
    <div class="mb-6">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        <i class="pi pi-book mr-1"></i>
        Catalogue *
      </label>
      <div class="flex gap-2">
        <select
          v-model="localCatalogue"
          @change="onCatalogueChange"
          class="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          required
        >
          <option value="">-- Sélectionner un catalogue --</option>
          <option v-for="cat in catalogues" :key="cat.id" :value="cat.id">
            {{ cat.label }} ({{ cat.reference }})
          </option>
        </select>
        <button
          v-if="localCatalogue"
          type="button"
          @click="editCatalogue"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
          title="Modifier"
        >
          <i class="pi pi-pencil text-sm"></i>
        </button>
        <button
          v-if="localCatalogue"
          type="button"
          @click="deleteCatalogue"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
          title="Supprimer"
        >
          <i class="pi pi-trash text-sm"></i>
        </button>
        <button
          type="button"
          @click="showNewCatalogue = true"
          class="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 shadow-sm hover:shadow-md transition-all duration-200 font-medium"
          title="Créer un nouveau catalogue"
        >
          <i class="pi pi-plus text-sm mr-1"></i>
          Nouveau
        </button>
      </div>
      
      <!-- Formulaire inline nouveau catalogue -->
      <div v-if="showNewCatalogue" class="mt-3 p-4 bg-blue-50 rounded-lg border-2 border-blue-200">
        <h4 class="font-semibold text-blue-900 mb-3">Nouveau Catalogue</h4>
        <div class="space-y-3">
          <input
            v-model="newCatalogueForm.label"
            type="text"
            placeholder="Libellé *"
            class="w-full px-3 py-2 border rounded-lg"
            required
          />
          <textarea
            v-model="newCatalogueForm.description"
            placeholder="Description"
            rows="2"
            class="w-full px-3 py-2 border rounded-lg"
          ></textarea>
          <div class="flex gap-2">
            <button
              type="button"
              @click="createCatalogue"
              :disabled="!newCatalogueForm.label || loading"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              <i class="pi pi-check mr-1"></i>
              Créer
            </button>
            <button
              type="button"
              @click="showNewCatalogue = false"
              class="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Étape 2: Famille -->
    <div class="mb-6" :class="{ 'opacity-50 pointer-events-none': !localCatalogue }">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        <i class="pi pi-folder mr-1"></i>
        Famille *
      </label>
      <div class="flex gap-2">
        <select
          v-model="localFamille"
          @change="onFamilleChange"
          :disabled="!localCatalogue"
          class="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
          required
        >
          <option value="">-- Sélectionner une famille --</option>
          <option v-for="fam in filteredFamilles" :key="fam.id" :value="fam.id">
            {{ fam.label }} ({{ fam.reference }})
          </option>
        </select>
        <button
          v-if="localFamille"
          type="button"
          @click="editFamille"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-purple-500 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200"
          title="Modifier"
        >
          <i class="pi pi-pencil text-sm"></i>
        </button>
        <button
          v-if="localFamille"
          type="button"
          @click="deleteFamille"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
          title="Supprimer"
        >
          <i class="pi pi-trash text-sm"></i>
        </button>
        <button
          type="button"
          @click="showNewFamille = true"
          :disabled="!localCatalogue"
          class="px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 shadow-sm hover:shadow-md transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          title="Créer une nouvelle famille"
        >
          <i class="pi pi-plus text-sm mr-1"></i>
          Nouvelle
        </button>
      </div>
      
      <!-- Formulaire inline nouvelle famille -->
      <div v-if="showNewFamille && localCatalogue" class="mt-3 p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
        <h4 class="font-semibold text-purple-900 mb-3">Nouvelle Famille</h4>
        <div class="space-y-3">
          <input
            v-model="newFamilleForm.label"
            type="text"
            placeholder="Libellé *"
            class="w-full px-3 py-2 border rounded-lg"
            required
          />
          <textarea
            v-model="newFamilleForm.description"
            placeholder="Description"
            rows="2"
            class="w-full px-3 py-2 border rounded-lg"
          ></textarea>
          <div class="flex gap-2">
            <button
              type="button"
              @click="createFamille"
              :disabled="!newFamilleForm.label || loading"
              class="flex-1 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50"
            >
              <i class="pi pi-check mr-1"></i>
              Créer
            </button>
            <button
              type="button"
              @click="showNewFamille = false"
              class="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Étape 3: Produit -->
    <div :class="{ 'opacity-50 pointer-events-none': !localFamille }">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        <i class="pi pi-box mr-1"></i>
        Produit *
      </label>
      <div class="flex gap-2">
        <select
          v-model="localProduit"
          @change="onProduitChange"
          :disabled="!localFamille"
          class="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
          required
        >
          <option value="">-- Sélectionner un produit --</option>
          <option v-for="prod in filteredProduits" :key="prod.id" :value="prod.id">
            {{ prod.designation }} - {{ formatCurrency(prod.prixunitair) }}
          </option>
        </select>
        <button
          v-if="localProduit"
          type="button"
          @click="editProduit"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-green-500 hover:text-green-600 hover:bg-green-50 transition-all duration-200"
          title="Modifier"
        >
          <i class="pi pi-pencil text-sm"></i>
        </button>
        <button
          v-if="localProduit"
          type="button"
          @click="deleteProduit"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
          title="Supprimer"
        >
          <i class="pi pi-trash text-sm"></i>
        </button>
        <button
          type="button"
          @click="showNewProduit = true"
          :disabled="!localFamille"
          class="px-4 py-2 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 shadow-sm hover:shadow-md transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          title="Créer un nouveau produit"
        >
          <i class="pi pi-plus text-sm mr-1"></i>
          Nouveau
        </button>
      </div>
      
      <!-- Formulaire inline nouveau produit -->
      <div v-if="showNewProduit && localFamille" class="mt-3 p-4 bg-green-50 rounded-lg border-2 border-green-200">
        <h4 class="font-semibold text-green-900 mb-3">Nouveau Produit</h4>
        <div class="grid grid-cols-2 gap-3">
          <div class="col-span-2">
            <input
              v-model="newProduitForm.designation"
              type="text"
              placeholder="Désignation *"
              class="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>
          <input
            v-model="newProduitForm.codedescription"
            type="text"
            placeholder="Code description"
            class="px-3 py-2 border rounded-lg"
          />
          <input
            v-model.number="newProduitForm.seuilalert"
            type="number"
            placeholder="Seuil d'alerte"
            class="px-3 py-2 border rounded-lg"
          />
          <!-- Prix unitaire masqué - défini à 0 par défaut -->
          <input
            v-model.number="newProduitForm.prixunitair"
            type="hidden"
            value="0"
          />
        </div>
        <div class="flex gap-2 mt-3">
          <button
            type="button"
            @click="createProduit"
            :disabled="!newProduitForm.designation || loading"
            class="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
          >
            <i class="pi pi-check mr-1"></i>
            Créer
          </button>
          <button
            type="button"
            @click="showNewProduit = false"
            class="px-4 py-2 border rounded-lg hover:bg-gray-50"
          >
            Annuler
          </button>
        </div>
      </div>
    </div>

    <!-- Modal d'erreur -->
    <ErrorModal
      :show="showErrorModal"
      :error-message="errorModalData.errorMessage"
      :dependencies="errorModalData.dependencies"
      :technical-details="errorModalData.technicalDetails"
      @close="showErrorModal = false"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import catalogueService from '@/services/inventory/catalogueService'
import familleService from '@/services/inventory/familleService'
import produitService from '@/services/inventory/produitService'
import ErrorModal from '@/components/shared/ErrorModal.vue'
import { formatErrorForModal } from '@/utils/errorHandler'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

const props = defineProps({
  catalogues: Array,
  familles: Array,
  produits: Array,
  selectedCatalogueId: [String, Number],
  selectedFamilleId: [String, Number],
  selectedProduitId: [String, Number]
})

const emit = defineEmits(['update:catalogueId', 'update:familleId', 'update:produitId', 'reload'])

const loading = ref(false)
const localCatalogue = ref(props.selectedCatalogueId || '')
const localFamille = ref(props.selectedFamilleId || '')
const localProduit = ref(props.selectedProduitId || '')

const showNewCatalogue = ref(false)
const showNewFamille = ref(false)
const showNewProduit = ref(false)

const showErrorModal = ref(false)
const errorModalData = ref({ errorMessage: '', dependencies: [], technicalDetails: '' })

const newCatalogueForm = ref({ label: '', description: '' })
const newFamilleForm = ref({ label: '', description: '' })
const newProduitForm = ref({ designation: '', codedescription: '', prixunitair: 0, seuilalert: 0 })

const filteredFamilles = computed(() => {
  if (!localCatalogue.value) {
    console.log('[CatalogueSection] Aucun catalogue sélectionné')
    return []
  }
  
  console.log('[CatalogueSection] Filtrage familles:', {
    catalogueId: localCatalogue.value,
    catalogueIdType: typeof localCatalogue.value,
    totalFamilles: props.familles.length,
    famillesData: props.familles.map(f => ({
      id: f.id,
      label: f.label,
      catalogueId: f.catalogue?.id,
      catalogueIdType: typeof f.catalogue?.id,
      match: f.catalogue?.id == localCatalogue.value
    }))
  })
  
  const filtered = props.familles.filter(f => f.catalogue?.id == localCatalogue.value)
  console.log('[CatalogueSection] Résultat filtrage:', filtered.length, 'famille(s)')
  return filtered
})

const filteredProduits = computed(() => {
  if (!localFamille.value) {
    console.log('[CatalogueSection] Aucune famille sélectionnée')
    return []
  }
  
  console.log('[CatalogueSection] Filtrage produits:', {
    familleId: localFamille.value,
    totalProduits: props.produits.length
  })
  
  const filtered = props.produits.filter(p => p.famille?.id == localFamille.value)
  console.log('[CatalogueSection] Résultat filtrage:', filtered.length, 'produit(s)')
  return filtered
})

const isComplete = computed(() => {
  return localCatalogue.value && localFamille.value && localProduit.value
})

const formatCurrency = (amount) => {
  if (!amount) return '0 FCFA'
  return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'
}

const onCatalogueChange = () => {
  localFamille.value = ''
  localProduit.value = ''
  emit('update:catalogueId', localCatalogue.value)
  emit('update:familleId', '')
  emit('update:produitId', '')
}

const onFamilleChange = () => {
  localProduit.value = ''
  emit('update:familleId', localFamille.value)
  emit('update:produitId', '')
}

const onProduitChange = () => {
  emit('update:produitId', localProduit.value)
}

const createCatalogue = async () => {
  try {
    loading.value = true
    const response = await catalogueService.create({
      label: newCatalogueForm.value.label,
      description: newCatalogueForm.value.description
    })
    newCatalogueForm.value = { label: '', description: '' }
    showNewCatalogue.value = false
    await emit('reload')
    localCatalogue.value = response.data.id
    onCatalogueChange()
  } catch (error) {
    handleError(error, 'Erreur lors de la création du catalogue')
  } finally {
    loading.value = false
  }
}

const createFamille = async () => {
  try {
    loading.value = true
    const response = await familleService.create({
      label: newFamilleForm.value.label,
      description: newFamilleForm.value.description,
      catalogue: { id: localCatalogue.value }
    })
    newFamilleForm.value = { label: '', description: '' }
    showNewFamille.value = false
    await emit('reload')
    localFamille.value = response.data.id
    onFamilleChange()
  } catch (error) {
    handleError(error, 'Erreur lors de la création de la famille')
  } finally {
    loading.value = false
  }
}

const createProduit = async () => {
  try {
    loading.value = true
    const response = await produitService.create({
      designation: newProduitForm.value.designation,
      codedescription: newProduitForm.value.codedescription,
      prixunitair: newProduitForm.value.prixunitair,
      seuilalert: newProduitForm.value.seuilalert,
      famille: { id: localFamille.value }
    })
    newProduitForm.value = { designation: '', codedescription: '', prixunitair: 0, seuilalert: 0 }
    showNewProduit.value = false
    await emit('reload')
    localProduit.value = response.data.id
    onProduitChange()
  } catch (error) {
    handleError(error, 'Erreur lors de la création du produit')
  } finally {
    loading.value = false
  }
}

// Édition
const editCatalogue = () => {
  const cat = props.catalogues.find(c => c.id == localCatalogue.value)
  if (cat) {
    newCatalogueForm.value = { label: cat.label, description: cat.description, etat: cat.etat }
    showNewCatalogue.value = true
  }
}

const editFamille = () => {
  const fam = props.familles.find(f => f.id == localFamille.value)
  if (fam) {
    newFamilleForm.value = { label: fam.label, description: fam.description, etat: fam.etat }
    showNewFamille.value = true
  }
}

const editProduit = () => {
  const prod = props.produits.find(p => p.id == localProduit.value)
  if (prod) {
    newProduitForm.value = {
      designation: prod.designation,
      codedescription: prod.codedescription,
      prixunitair: prod.prixunitair,
      seuilalert: prod.seuilalert,
      etat: prod.etat
    }
    showNewProduit.value = true
  }
}

// Suppression
const deleteCatalogue = async () => {
  const confirmed = await confirmDelete({
    message: 'Supprimer ce catalogue ? Cela peut affecter les familles et produits associés.',
    header: 'Supprimer le catalogue'
  })
  if (!confirmed) return
  try {
    loading.value = true
    await catalogueService.delete(localCatalogue.value)
    localCatalogue.value = ''
    localFamille.value = ''
    localProduit.value = ''
    emit('update:catalogueId', '')
    emit('update:familleId', '')
    emit('update:produitId', '')
    await emit('reload')
    success('Catalogue supprimé avec succès')
  } catch (error) {
    errorModalData.value = formatErrorForModal(error)
    showErrorModal.value = true
  } finally {
    loading.value = false
  }
}

const deleteFamille = async () => {
  const confirmed = await confirmDelete({
    message: 'Supprimer cette famille ? Cela peut affecter les produits associés.',
    header: 'Supprimer la famille'
  })
  if (!confirmed) return
  try {
    loading.value = true
    await familleService.delete(localFamille.value)
    localFamille.value = ''
    localProduit.value = ''
    emit('update:familleId', '')
    emit('update:produitId', '')
    await emit('reload')
    success('Famille supprimée avec succès')
  } catch (error) {
    errorModalData.value = formatErrorForModal(error)
    showErrorModal.value = true
  } finally {
    loading.value = false
  }
}

const deleteProduit = async () => {
  const confirmed = await confirmDelete({
    message: 'Supprimer ce produit ? Cela peut affecter les lots associés.',
    header: 'Supprimer le produit'
  })
  if (!confirmed) return
  try {
    loading.value = true
    await produitService.delete(localProduit.value)
    localProduit.value = ''
    emit('update:produitId', '')
    await emit('reload')
    success('Produit supprimé avec succès')
  } catch (error) {
    errorModalData.value = formatErrorForModal(error)
    showErrorModal.value = true
  } finally {
    loading.value = false
  }
}

watch(() => props.selectedCatalogueId, (newVal) => {
  localCatalogue.value = newVal || ''
})

watch(() => props.selectedFamilleId, (newVal) => {
  localFamille.value = newVal || ''
})

watch(() => props.selectedProduitId, (newVal) => {
  localProduit.value = newVal || ''
})
</script>

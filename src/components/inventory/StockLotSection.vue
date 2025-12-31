<template>
  <div class="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-200 p-6 hover:shadow-2xl transition-shadow duration-300">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-xl font-bold text-gray-900 flex items-center">
          <span class="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 text-white font-bold mr-3 shadow-md">2</span>
          Stock & Lot
        </h2>
        <p class="text-sm text-gray-600 mt-1 ml-13">Définissez l'emplacement et le lot du produit</p>
      </div>
      <i v-if="isComplete" class="pi pi-check-circle text-4xl text-green-500 animate-pulse"></i>
    </div>

    <!-- Étape 1: Stock -->
    <div class="mb-6">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        <i class="pi pi-inbox mr-1"></i>
        Stock (Entrepôt) *
      </label>
      <div class="flex gap-2">
        <select
          v-model="localStock"
          @change="onStockChange"
          class="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal-500"
          required
        >
          <option value="">-- Sélectionner un stock --</option>
          <option v-for="stock in stocks" :key="stock.id" :value="stock.id">
            {{ stock.designation }} ({{ stock.qrcode }})
          </option>
        </select>
        <button
          v-if="localStock"
          type="button"
          @click="editStock"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-teal-500 hover:text-teal-600 hover:bg-teal-50 transition-all duration-200"
          title="Modifier"
        >
          <i class="pi pi-pencil text-sm"></i>
        </button>
        <button
          v-if="localStock"
          type="button"
          @click="deleteStock"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
          title="Supprimer"
        >
          <i class="pi pi-trash text-sm"></i>
        </button>
        <button
          type="button"
          @click="showNewStock = true"
          class="px-4 py-2 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg hover:from-teal-700 hover:to-teal-800 shadow-sm hover:shadow-md transition-all duration-200 font-medium"
          title="Créer un nouveau stock"
        >
          <i class="pi pi-plus text-sm mr-1"></i>
          Nouveau
        </button>
      </div>
      
      <!-- Formulaire inline nouveau stock -->
      <div v-if="showNewStock" class="mt-3 p-4 bg-teal-50 rounded-lg border-2 border-teal-200">
        <h4 class="font-semibold text-teal-900 mb-3">Nouveau Stock</h4>
        <div class="space-y-3">
          <input
            v-model="newStockForm.designation"
            type="text"
            placeholder="Désignation *"
            class="w-full px-3 py-2 border rounded-lg"
            required
          />
          <div class="flex gap-2">
            <button
              type="button"
              @click="createStock"
              :disabled="!newStockForm.designation || loading"
              class="flex-1 px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700 disabled:opacity-50"
            >
              <i class="pi pi-check mr-1"></i>
              Créer
            </button>
            <button
              type="button"
              @click="showNewStock = false"
              class="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Étape 2: Lot -->
    <div :class="{ 'opacity-50 pointer-events-none': !localStock || !produitId }">
      <label class="block text-sm font-medium text-gray-700 mb-2">
        <i class="pi pi-tag mr-1"></i>
        Lot *
      </label>
      
      <div v-if="!produitId" class="mb-3 p-3 bg-orange-50 border border-orange-200 rounded-lg text-sm text-orange-700">
        <i class="pi pi-info-circle mr-1"></i>
        Veuillez d'abord sélectionner un produit dans la section précédente
      </div>

      <div class="flex gap-2">
        <select
          v-model="localLot"
          @change="onLotChange"
          :disabled="!localStock || !produitId"
          class="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
          required
        >
          <option value="">-- Sélectionner un lot --</option>
          <option v-for="lot in filteredLots" :key="lot.id" :value="lot.id">
            {{ lot.libelle }} - {{ lot.produit?.designation }}
          </option>
        </select>
        <button
          v-if="localLot"
          type="button"
          @click="editLot"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-orange-500 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200"
          title="Modifier"
        >
          <i class="pi pi-pencil text-sm"></i>
        </button>
        <button
          v-if="localLot"
          type="button"
          @click="deleteLot"
          class="px-3 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
          title="Supprimer"
        >
          <i class="pi pi-trash text-sm"></i>
        </button>
        <button
          type="button"
          @click="showNewLot = true"
          :disabled="!localStock || !produitId"
          class="px-4 py-2 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-lg hover:from-orange-700 hover:to-orange-800 shadow-sm hover:shadow-md transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          title="Créer un nouveau lot"
        >
          <i class="pi pi-plus text-sm mr-1"></i>
          Nouveau
        </button>
      </div>
      
      <!-- Formulaire inline nouveau lot -->
      <div v-if="showNewLot && localStock && produitId" class="mt-3 p-4 bg-orange-50 rounded-lg border-2 border-orange-200">
        <h4 class="font-semibold text-orange-900 mb-3">Nouveau Lot</h4>
        <div class="mb-3 p-3 bg-white rounded border">
          <p class="text-sm text-gray-600">
            <strong>Stock:</strong> {{ getStockName(localStock) }}<br>
            <strong>Produit:</strong> {{ getProduitName(produitId) }}
          </p>
        </div>
        <div class="space-y-3">
          <input
            v-model="newLotForm.libelle"
            type="text"
            placeholder="Libellé *"
            class="w-full px-3 py-2 border rounded-lg"
            required
          />
          <textarea
            v-model="newLotForm.description"
            placeholder="Description"
            rows="2"
            class="w-full px-3 py-2 border rounded-lg"
          ></textarea>
          <div class="flex gap-2">
            <button
              type="button"
              @click="createLot"
              :disabled="!newLotForm.libelle || loading"
              class="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50"
            >
              <i class="pi pi-check mr-1"></i>
              Créer
            </button>
            <button
              type="button"
              @click="showNewLot = false"
              class="px-4 py-2 border rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
          </div>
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
import stockService from '@/services/inventory/stockService'
import lotService from '@/services/inventory/lotService'
import ErrorModal from '@/components/shared/ErrorModal.vue'
import { formatErrorForModal } from '@/utils/errorHandler'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

const props = defineProps({
  stocks: Array,
  lots: Array,
  produits: Array,
  produitId: [String, Number],
  selectedStockId: [String, Number],
  selectedLotId: [String, Number]
})

const emit = defineEmits(['update:stockId', 'update:lotId', 'reload'])

const loading = ref(false)
const localStock = ref(props.selectedStockId || '')
const localLot = ref(props.selectedLotId || '')

const showNewStock = ref(false)
const showNewLot = ref(false)

const showErrorModal = ref(false)
const errorModalData = ref({ errorMessage: '', dependencies: [], technicalDetails: '' })

const newStockForm = ref({ designation: '' })
const newLotForm = ref({ libelle: '', description: '' })

const filteredLots = computed(() => {
  if (!localStock.value) return []
  return props.lots.filter(l => l.stock?.id == localStock.value)
})

const isComplete = computed(() => {
  return localStock.value && localLot.value
})

const getStockName = (stockId) => {
  const stock = props.stocks.find(s => s.id == stockId)
  return stock?.designation || 'N/A'
}

const getProduitName = (produitId) => {
  const produit = props.produits.find(p => p.id == produitId)
  return produit?.designation || 'N/A'
}

const onStockChange = () => {
  localLot.value = ''
  emit('update:stockId', localStock.value)
  emit('update:lotId', '')
}

const onLotChange = () => {
  emit('update:lotId', localLot.value)
}

const createStock = async () => {
  try {
    loading.value = true
    const response = await stockService.create({
      designation: newStockForm.value.designation
    })
    newStockForm.value = { designation: '' }
    showNewStock.value = false
    await emit('reload')
    localStock.value = response.data.id
    onStockChange()
  } catch (error) {
    handleError(error, 'Erreur lors de la création du stock')
  } finally {
    loading.value = false
  }
}

const createLot = async () => {
  try {
    loading.value = true
    const response = await lotService.create({
      libelle: newLotForm.value.libelle,
      description: newLotForm.value.description,
      stock: { id: localStock.value },
      produit: { id: props.produitId }
    })
    newLotForm.value = { libelle: '', description: '' }
    showNewLot.value = false
    await emit('reload')
    localLot.value = response.data.id
    onLotChange()
  } catch (error) {
    handleError(error, 'Erreur lors de la création du lot')
  } finally {
    loading.value = false
  }
}

// Édition
const editStock = () => {
  const stock = props.stocks.find(s => s.id == localStock.value)
  if (stock) {
    newStockForm.value = { designation: stock.designation, etat: stock.etat }
    showNewStock.value = true
  }
}

const editLot = () => {
  const lot = props.lots.find(l => l.id == localLot.value)
  if (lot) {
    newLotForm.value = {
      libelle: lot.libelle,
      description: lot.description,
      statut: lot.statut
    }
    showNewLot.value = true
  }
}

// Suppression
const deleteStock = async () => {
  const confirmed = await confirmDelete({
    message: 'Supprimer ce stock ? Cela peut affecter les lots associés.',
    header: 'Supprimer le stock'
  })
  if (!confirmed) return
  try {
    loading.value = true
    await stockService.delete(localStock.value)
    localStock.value = ''
    localLot.value = ''
    emit('update:stockId', '')
    emit('update:lotId', '')
    await emit('reload')
    success('Stock supprimé avec succès')
  } catch (error) {
    errorModalData.value = formatErrorForModal(error)
    showErrorModal.value = true
  } finally {
    loading.value = false
  }
}

const deleteLot = async () => {
  const confirmed = await confirmDelete({
    message: 'Supprimer ce lot ? Cela peut affecter les articles associés.',
    header: 'Supprimer le lot'
  })
  if (!confirmed) return
  try {
    loading.value = true
    await lotService.delete(localLot.value)
    localLot.value = ''
    emit('update:lotId', '')
    await emit('reload')
    success('Lot supprimé avec succès')
  } catch (error) {
    errorModalData.value = formatErrorForModal(error)
    showErrorModal.value = true
  } finally {
    loading.value = false
  }
}

watch(() => props.selectedStockId, (newVal) => {
  localStock.value = newVal || ''
})

watch(() => props.selectedLotId, (newVal) => {
  localLot.value = newVal || ''
})

watch(() => props.produitId, (newVal) => {
  if (!newVal) {
    localLot.value = ''
    emit('update:lotId', '')
  }
})
</script>

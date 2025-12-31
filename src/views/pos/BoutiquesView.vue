<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-6 flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-gray-900">Gestion des Boutiques</h1>
          <p class="text-gray-600 mt-1">Gérez vos points de vente</p>
        </div>
        <button
          @click="showModal = true; modeEdition = false"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Nouvelle Boutique
        </button>
      </div>

      <!-- Liste des boutiques -->
      <div v-if="loading" class="text-center py-12">
        <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>

      <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div
          v-for="boutique in boutiques"
          :key="boutique.id"
          class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <div class="p-6">
            <div class="flex items-start justify-between mb-4">
              <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <div class="flex gap-2">
                <button
                  @click="editerBoutique(boutique)"
                  class="text-blue-600 hover:text-blue-800"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
                <button
                  @click="supprimerBoutique(boutique.id)"
                  class="text-red-600 hover:text-red-800"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>

            <h3 class="text-xl font-bold text-gray-900 mb-2">
              {{ boutique.nomboutique }}
            </h3>
            
            <div class="space-y-2 text-sm text-gray-600">
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                </svg>
                <span>Code: {{ boutique.code }}</span>
              </div>
              <div class="flex items-center gap-2">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Créée le: {{ formatDate(boutique.datecreation) }}</span>
              </div>
            </div>

            <!-- Statistiques de la boutique -->
            <div class="mt-4 pt-4 border-t border-gray-200 grid grid-cols-2 gap-4">
              <div>
                <p class="text-xs text-gray-500">Ventes</p>
                <p class="text-lg font-bold text-gray-900">0</p>
              </div>
              <div>
                <p class="text-xs text-gray-500">CA</p>
                <p class="text-lg font-bold text-gray-900">0 FCFA</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Carte pour ajouter une boutique -->
        <div
          @click="showModal = true; modeEdition = false"
          class="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border-2 border-dashed border-gray-300 cursor-pointer flex items-center justify-center min-h-[250px]"
        >
          <div class="text-center p-6">
            <div class="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <p class="text-gray-600 font-medium">Ajouter une boutique</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Création/Édition -->
    <div v-if="showModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-lg max-w-md w-full">
        <div class="p-6">
          <h3 class="text-xl font-bold mb-4">
            {{ modeEdition ? 'Modifier la Boutique' : 'Nouvelle Boutique' }}
          </h3>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom de la Boutique</label>
              <input
                v-model="boutiqueForm.nomboutique"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Boutique Centre-Ville"
              >
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Code</label>
              <input
                v-model="boutiqueForm.code"
                type="text"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: BCV001"
              >
            </div>
          </div>

          <div class="flex justify-end gap-2 mt-6">
            <button
              @click="fermerModal"
              class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              @click="sauvegarderBoutique"
              :disabled="!boutiqueForm.nomboutique || !boutiqueForm.code || processing"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300"
            >
              {{ processing ? 'Sauvegarde...' : 'Sauvegarder' }}
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import boutiqueService from '@/services/pos/boutiqueService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

const loading = ref(false)
const processing = ref(false)
const boutiques = ref([])
const showModal = ref(false)
const modeEdition = ref(false)
const boutiqueForm = ref({
  id: null,
  nomboutique: '',
  code: '',
  datecreation: new Date().toISOString().split('T')[0]
})

const chargerBoutiques = async () => {
  loading.value = true
  try {
    const response = await boutiqueService.getAll()
    boutiques.value = response.data
  } catch (error) {
    console.error('Erreur chargement boutiques:', error)
  } finally {
    loading.value = false
  }
}

const editerBoutique = (boutique) => {
  boutiqueForm.value = {
    id: boutique.id,
    nomboutique: boutique.nomboutique,
    code: boutique.code,
    datecreation: boutique.datecreation
  }
  modeEdition.value = true
  showModal.value = true
}

const sauvegarderBoutique = async () => {
  processing.value = true
  try {
    if (modeEdition.value) {
      await boutiqueService.update(boutiqueForm.value.id, boutiqueForm.value)
      success('Boutique modifiée avec succès !')
    } else {
      await boutiqueService.create(boutiqueForm.value)
      success('Boutique créée avec succès !')
    }
    fermerModal()
    chargerBoutiques()
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de la boutique')
  } finally {
    processing.value = false
  }
}

const supprimerBoutique = async (id) => {
  const confirmed = await confirmDelete({
    message: 'Voulez-vous vraiment supprimer cette boutique ?',
    header: 'Supprimer la boutique'
  })
  
  if (!confirmed) return
  
  try {
    await boutiqueService.delete(id)
    success('Boutique supprimée avec succès !')
    chargerBoutiques()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la boutique')
  }
}

const fermerModal = () => {
  showModal.value = false
  modeEdition.value = false
  boutiqueForm.value = {
    id: null,
    nomboutique: '',
    code: '',
    datecreation: new Date().toISOString().split('T')[0]
  }
}

const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('fr-FR')
}

onMounted(() => {
  chargerBoutiques()
})
</script>

<template>
  <DashboardLayout>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Gestion des Sociétés</h1>
        <p class="text-sm text-gray-600 mt-1">Liste et gestion des sociétés</p>
      </div>
      <button
        @click="openModal()"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        <i class="pi pi-plus"></i>
        <span>Nouvelle Société</span>
      </button>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow p-4">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Rechercher par nom, SIRET, email..."
        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>

    <!-- Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="societe in filteredSocietes"
        :key="societe.id"
        class="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden"
      >
        <!-- Card Header -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-lg bg-white bg-opacity-20 backdrop-blur-sm flex items-center justify-center">
                <i class="pi pi-building text-white text-2xl"></i>
              </div>
              <div>
                <h3 class="text-lg font-bold text-white">{{ societe.nomsociete }}</h3>
                <p class="text-xs text-blue-100">ID: {{ societe.id }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Card Body -->
        <div class="p-6 space-y-3">
          <div v-if="societe.phone" class="flex items-center gap-3">
            <i class="pi pi-phone text-gray-400 text-sm"></i>
            <div>
              <p class="text-xs text-gray-500">Téléphone</p>
              <p class="text-sm font-medium text-gray-900">{{ societe.phone }}</p>
            </div>
          </div>

          <div v-if="societe.address" class="flex items-center gap-3">
            <i class="pi pi-map-marker text-gray-400 text-sm"></i>
            <div>
              <p class="text-xs text-gray-500">Adresse</p>
              <p class="text-sm font-medium text-gray-900">{{ societe.address }}</p>
            </div>
          </div>
        </div>

        <!-- Card Footer -->
        <div class="px-6 py-4 bg-gray-50 border-t flex justify-end gap-2">
          <button
            @click="openModal(societe)"
            class="px-4 py-2 text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition text-sm font-medium"
          >
            <i class="pi pi-pencil mr-2"></i>
            Modifier
          </button>
          <button
            @click="deleteSociete(societe.id)"
            class="px-4 py-2 text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition text-sm font-medium"
          >
            <i class="pi pi-trash mr-2"></i>
            Supprimer
          </button>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredSocietes.length === 0" class="bg-white rounded-lg shadow py-16 text-center">
      <i class="pi pi-building text-6xl text-gray-300 mb-4"></i>
      <p class="text-gray-600 text-lg">Aucune société trouvée</p>
      <p class="text-gray-500 text-sm mt-2">Commencez par créer une nouvelle société</p>
    </div>

    <!-- Modal Create/Edit -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <!-- Modal Header -->
        <div class="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h3 class="text-xl font-bold text-gray-900">
            {{ editingSociete ? 'Modifier la société' : 'Nouvelle société' }}
          </h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Modal Body -->
        <form @submit.prevent="saveSociete" class="p-6">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom de la société *</label>
              <input
                v-model="formData.nomsociete"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Nom de la société"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input
                v-model="formData.address"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Adresse complète"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input
                v-model="formData.phone"
                type="tel"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+33 1 23 45 67 89"
              />
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="flex gap-3 justify-end pt-6 border-t mt-6">
            <button
              type="button"
              @click="closeModal"
              class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              <i class="pi pi-save mr-2"></i>
              {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import societeService from '@/services/system/societeService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, handleError } = useNotification()
const { confirmDanger } = useConfirmDialog()

const societes = ref([])
const loading = ref(false)
const showModal = ref(false)
const editingSociete = ref(null)
const searchQuery = ref('')

const formData = ref({
  nomsociete: '',
  address: '',
  phone: ''
})

const filteredSocietes = computed(() => {
  if (!searchQuery.value) return societes.value
  
  const query = searchQuery.value.toLowerCase()
  return societes.value.filter(s =>
    s.nomsociete?.toLowerCase().includes(query) ||
    s.address?.toLowerCase().includes(query) ||
    s.phone?.toLowerCase().includes(query)
  )
})

const loadSocietes = async () => {
  try {
    const response = await societeService.getAll()
    societes.value = response.data
  } catch (err) {
    handleError(err, 'Erreur lors du chargement des sociétés')
  }
}

const openModal = (societe = null) => {
  editingSociete.value = societe
  formData.value = {
    nomsociete: societe?.nomsociete || '',
    address: societe?.address || '',
    phone: societe?.phone || ''
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingSociete.value = null
}

const saveSociete = async () => {
  loading.value = true
  try {
    if (editingSociete.value) {
      await societeService.update(editingSociete.value.id, {
        id: editingSociete.value.id,
        ...formData.value
      })
      success('Société modifiée avec succès')
    } else {
      await societeService.create(formData.value)
      success('Société créée avec succès')
    }
    closeModal()
    await loadSocietes()
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de la société')
  } finally {
    loading.value = false
  }
}

const deleteSociete = async (id) => {
  const confirmed = await confirmDanger({
    message: 'La suppression échouera si des collaborateurs sont liés à cette société. Voulez-vous continuer ?',
    header: 'Supprimer la société'
  })
  
  if (!confirmed) return

  try {
    await societeService.delete(id)
    success('Société supprimée avec succès')
    await loadSocietes()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la société')
  }
}

onMounted(() => {
  loadSocietes()
})
</script>

<template>
  <DashboardLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Gestion des Collaborateurs</h1>
          <p class="text-sm text-gray-600 mt-1">Gérez les sociétés, collaborateurs et leurs casquettes</p>
        </div>
      </div>

      <!-- Grid 3 colonnes -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Colonne 1: Sociétés -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3 flex items-center justify-between">
            <div>
              <h3 class="font-semibold text-gray-900">Sociétés</h3>
              <p class="text-xs text-gray-500 mt-0.5">{{ societes.length }} société(s)</p>
            </div>
            <button
              @click="openSocieteModal()"
              class="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
            >
              <i class="pi pi-plus mr-1"></i>
              Nouvelle
            </button>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="societes.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-building text-4xl mb-4"></i>
              <p>Aucune société</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="societe in societes"
                :key="societe.id"
                @click="selectSociete(societe)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedSociete?.id === societe.id
                    ? 'bg-blue-50 border-blue-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ societe.nomsociete }}</h4>
                    <p v-if="societe.address" class="text-xs text-gray-500 mt-1">{{ societe.address }}</p>
                    <p v-if="societe.phone" class="text-xs text-gray-500">{{ societe.phone }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openSocieteModal(societe)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteSociete(societe.id)"
                      class="p-1.5 text-red-600 hover:bg-red-100 rounded transition"
                      title="Supprimer"
                    >
                      <i class="pi pi-trash text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Colonne 2: Collaborateurs -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3">
            <div class="flex items-center justify-between mb-2">
              <div>
                <h3 class="font-semibold text-gray-900">Collaborateurs</h3>
                <p v-if="selectedSociete" class="text-xs text-gray-600 mt-1">
                  Société: {{ selectedSociete.nomsociete }}
                </p>
              </div>
              <button
                @click="openCollaborateurModal()"
                :disabled="!selectedSociete"
                class="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouveau
              </button>
            </div>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="!selectedSociete" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez une société</p>
            </div>

            <div v-else-if="filteredCollaborateurs.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-users text-4xl mb-4"></i>
              <p>Aucun collaborateur</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="collab in filteredCollaborateurs"
                :key="`${collab.personne?.id}-${collab.societe?.id}`"
                @click="selectCollaborateur(collab)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedCollaborateur?.personne?.id === collab.personne?.id
                    ? 'bg-green-50 border-green-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex items-center gap-3 flex-1">
                    <div class="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-semibold">
                      {{ getInitials(collab.personne) }}
                    </div>
                    <div>
                      <h4 class="font-semibold text-gray-900">
                        {{ collab.personne?.prenom }} {{ collab.personne?.nom }}
                      </h4>
                      <p class="text-xs text-gray-500">{{ collab.personne?.email }}</p>
                    </div>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openCollaborateurModal(collab)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteCollaborateur(collab.personne?.id)"
                      class="p-1.5 text-red-600 hover:bg-red-100 rounded transition"
                      title="Supprimer"
                    >
                      <i class="pi pi-trash text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Colonne 3: Casquettes -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3">
            <div class="flex items-center justify-between mb-2">
              <div>
                <h3 class="font-semibold text-gray-900">Casquettes</h3>
                <p v-if="selectedCollaborateur" class="text-xs text-gray-600 mt-1">
                  {{ selectedCollaborateur.personne?.prenom }} {{ selectedCollaborateur.personne?.nom }}
                </p>
              </div>
              <button
                @click="openCasquetteModal()"
                :disabled="!selectedCollaborateur"
                class="px-3 py-1.5 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouvelle
              </button>
            </div>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="!selectedCollaborateur" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez un collaborateur</p>
            </div>

            <div v-else-if="filteredCasquettes.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-briefcase text-4xl mb-4"></i>
              <p>Aucune casquette</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="casquette in filteredCasquettes"
                :key="casquette.id"
                class="p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
              >
                <div class="flex items-center justify-between">
                  <div>
                    <h4 class="font-semibold text-gray-900">{{ casquette.libelle }}</h4>
                    <p class="text-xs text-gray-500">ID: {{ casquette.id }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click="openCasquetteModal(casquette)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click="deleteCasquette(casquette.id)"
                      class="p-1.5 text-red-600 hover:bg-red-100 rounded transition"
                      title="Supprimer"
                    >
                      <i class="pi pi-trash text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Société -->
    <div
      v-if="showSocieteModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeSocieteModal"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div class="border-b px-6 py-4 flex items-center justify-between">
          <h3 class="text-xl font-bold text-gray-900">
            {{ editingSociete ? 'Modifier la société' : 'Nouvelle société' }}
          </h3>
          <button @click="closeSocieteModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <form @submit.prevent="saveSociete" class="p-6">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
              <input
                v-model="societeForm.nomsociete"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input
                v-model="societeForm.address"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input
                v-model="societeForm.phone"
                type="tel"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div class="flex gap-3 justify-end mt-6 pt-6 border-t">
            <button
              type="button"
              @click="closeSocieteModal"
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

    <!-- Modal Collaborateur -->
    <div
      v-if="showCollaborateurModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeCollaborateurModal"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h3 class="text-xl font-bold text-gray-900">
            {{ editingCollaborateur ? 'Modifier le collaborateur' : 'Nouveau collaborateur' }}
          </h3>
          <button @click="closeCollaborateurModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <form @submit.prevent="saveCollaborateur" class="p-6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
              <input
                v-model="collaborateurForm.nom"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
              <input
                v-model="collaborateurForm.prenom"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
              <input
                v-model="collaborateurForm.email"
                type="email"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input
                v-model="collaborateurForm.telephone"
                type="tel"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
              <input
                v-model="collaborateurForm.datenaissance"
                type="date"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
              <input
                v-model="collaborateurForm.adresse"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
            </div>
          </div>

          <div class="flex gap-3 justify-end mt-6 pt-6 border-t">
            <button
              type="button"
              @click="closeCollaborateurModal"
              class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
            >
              <i class="pi pi-save mr-2"></i>
              {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Casquette -->
    <div
      v-if="showCasquetteModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeCasquetteModal"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div class="border-b px-6 py-4 flex items-center justify-between">
          <h3 class="text-xl font-bold text-gray-900">
            {{ editingCasquette ? 'Modifier la casquette' : 'Nouvelle casquette' }}
          </h3>
          <button @click="closeCasquetteModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <form @submit.prevent="saveCasquette" class="p-6">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Libellé *</label>
            <input
              v-model="casquetteForm.libelle"
              type="text"
              required
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Ex: Manager, Chef de projet..."
            />
          </div>

          <div class="flex gap-3 justify-end mt-6 pt-6 border-t">
            <button
              type="button"
              @click="closeCasquetteModal"
              class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="loading"
              class="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
            >
              <i class="pi pi-save mr-2"></i>
              {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import societeService from '@/services/system/societeService'
import collaborateurService from '@/services/system/collaborateurService'
import casquetteService from '@/services/system/casquetteService'
import personneService from '@/services/system/personneService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, warn, handleError } = useNotification()
const { confirmDelete, confirmDanger } = useConfirmDialog()

const loading = ref(false)
const societes = ref([])
const collaborateurs = ref([])
const casquettes = ref([])

const selectedSociete = ref(null)
const selectedCollaborateur = ref(null)

// Modals
const showSocieteModal = ref(false)
const editingSociete = ref(null)
const societeForm = ref({
  nomsociete: '',
  address: '',
  phone: ''
})

const showCollaborateurModal = ref(false)
const editingCollaborateur = ref(null)
const collaborateurForm = ref({
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  datenaissance: '',
  adresse: ''
})

const showCasquetteModal = ref(false)
const editingCasquette = ref(null)
const casquetteForm = ref({
  libelle: ''
})

// Computed
const filteredCollaborateurs = computed(() => {
  if (!selectedSociete.value) return []
  return collaborateurs.value.filter(c => c.societe?.id === selectedSociete.value.id)
})

const filteredCasquettes = computed(() => {
  if (!selectedCollaborateur.value) return []
  return casquettes.value.filter(c => 
    c.collaborateur?.personne?.id === selectedCollaborateur.value.personne?.id &&
    c.collaborateur?.societe?.id === selectedCollaborateur.value.societe?.id
  )
})

const getInitials = (personne) => {
  if (!personne) return 'C'
  const first = personne.prenom?.[0] || ''
  const last = personne.nom?.[0] || ''
  return (first + last).toUpperCase() || 'C'
}

// Load data
const loadSocietes = async () => {
  try {
    const response = await societeService.getAll()
    societes.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des sociétés:', error)
  }
}

const loadCollaborateurs = async () => {
  try {
    const response = await collaborateurService.getAll()
    collaborateurs.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des collaborateurs:', error)
  }
}

const loadCasquettes = async () => {
  try {
    const response = await casquetteService.getAll()
    casquettes.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des casquettes:', error)
  }
}

// Selection
const selectSociete = (societe) => {
  selectedSociete.value = societe
  selectedCollaborateur.value = null
}

const selectCollaborateur = (collab) => {
  selectedCollaborateur.value = collab
}

// Société CRUD
const openSocieteModal = (societe = null) => {
  editingSociete.value = societe
  societeForm.value = {
    nomsociete: societe?.nomsociete || '',
    address: societe?.address || '',
    phone: societe?.phone || ''
  }
  showSocieteModal.value = true
}

const closeSocieteModal = () => {
  showSocieteModal.value = false
  editingSociete.value = null
}

const saveSociete = async () => {
  loading.value = true
  try {
    if (editingSociete.value) {
      await societeService.update(editingSociete.value.id, {
        id: editingSociete.value.id,
        ...societeForm.value
      })
      success('Société modifiée avec succès')
    } else {
      await societeService.create(societeForm.value)
      success('Société créée avec succès')
    }
    closeSocieteModal()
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
    if (selectedSociete.value?.id === id) {
      selectedSociete.value = null
      selectedCollaborateur.value = null
    }
    await loadSocietes()
    await loadCollaborateurs()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la société')
  }
}

// Collaborateur CRUD
const openCollaborateurModal = (collab = null) => {
  editingCollaborateur.value = collab
  collaborateurForm.value = {
    nom: collab?.personne?.nom || '',
    prenom: collab?.personne?.prenom || '',
    email: collab?.personne?.email || '',
    telephone: collab?.personne?.telephone || '',
    datenaissance: collab?.personne?.datenaissance || '',
    adresse: collab?.personne?.adresse || ''
  }
  showCollaborateurModal.value = true
}

const closeCollaborateurModal = () => {
  showCollaborateurModal.value = false
  editingCollaborateur.value = null
}

const saveCollaborateur = async () => {
  loading.value = true
  try {
    let personne

    if (editingCollaborateur.value) {
      // Mise à jour
      personne = (await personneService.update(editingCollaborateur.value.personne.id, {
        id: editingCollaborateur.value.personne.id,
        nom: collaborateurForm.value.nom,
        prenom: collaborateurForm.value.prenom,
        email: collaborateurForm.value.email,
        telephone: collaborateurForm.value.telephone,
        datenaissance: collaborateurForm.value.datenaissance || null,
        adresse: collaborateurForm.value.adresse
      })).data

      await collaborateurService.update({
        id: editingCollaborateur.value.id,
        personne: personne,
        societe: selectedSociete.value,
        label: editingCollaborateur.value.label,
        datecreation: editingCollaborateur.value.datecreation,
        description: editingCollaborateur.value.description
      })
      success('Collaborateur modifié avec succès')
    } else {
      // Création
      if (!collaborateurForm.value.nom || !collaborateurForm.value.prenom || !collaborateurForm.value.email) {
        warn('Veuillez remplir les champs obligatoires : nom, prénom et email')
        loading.value = false
        return
      }

      personne = (await personneService.create({
        nom: collaborateurForm.value.nom,
        prenom: collaborateurForm.value.prenom,
        email: collaborateurForm.value.email,
        telephone: collaborateurForm.value.telephone,
        datenaissance: collaborateurForm.value.datenaissance || null,
        adresse: collaborateurForm.value.adresse
      })).data

      await collaborateurService.create({
        personne: personne,
        societe: selectedSociete.value
      })
      success('Collaborateur créé avec succès')
    }

    closeCollaborateurModal()
    await loadCollaborateurs()
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde du collaborateur')
  } finally {
    loading.value = false
  }
}

const deleteCollaborateur = async (personneId) => {
  const confirmed = await confirmDelete({
    message: 'Êtes-vous sûr de vouloir supprimer ce collaborateur ?',
    header: 'Supprimer le collaborateur'
  })
  
  if (!confirmed) return

  try {
    await collaborateurService.delete(personneId)
    success('Collaborateur supprimé avec succès')
    if (selectedCollaborateur.value?.personne?.id === personneId) {
      selectedCollaborateur.value = null
    }
    await loadCollaborateurs()
    await loadCasquettes()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression du collaborateur')
  }
}

// Casquette CRUD
const openCasquetteModal = (casquette = null) => {
  editingCasquette.value = casquette
  casquetteForm.value = {
    libelle: casquette?.libelle || ''
  }
  showCasquetteModal.value = true
}

const closeCasquetteModal = () => {
  showCasquetteModal.value = false
  editingCasquette.value = null
}

const saveCasquette = async () => {
  loading.value = true
  try {
    const data = {
      collaborateur: selectedCollaborateur.value,
      libelle: casquetteForm.value.libelle
    }

    if (editingCasquette.value) {
      await casquetteService.update({
        id: editingCasquette.value.id,
        ...data
      })
      success('Casquette modifiée avec succès')
    } else {
      await casquetteService.create(data)
      success('Casquette créée avec succès')
    }

    closeCasquetteModal()
    await loadCasquettes()
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de la casquette')
  } finally {
    loading.value = false
  }
}

const deleteCasquette = async (id) => {
  const confirmed = await confirmDelete({
    message: 'Êtes-vous sûr de vouloir supprimer cette casquette ?',
    header: 'Supprimer la casquette'
  })
  
  if (!confirmed) return

  try {
    await casquetteService.delete(id)
    success('Casquette supprimée avec succès')
    await loadCasquettes()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la casquette')
  }
}

onMounted(() => {
  loadSocietes()
  loadCollaborateurs()
  loadCasquettes()
})
</script>

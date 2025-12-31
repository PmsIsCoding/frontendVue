<template>
  <DashboardLayout>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900">Gestion des Collaborateurs</h1>
      <p class="text-sm text-gray-600 mt-1">Collaborateurs et casquettes</p>
    </div>

    <!-- Tabs -->
    <div class="bg-white rounded-lg shadow">
      <div class="border-b">
        <nav class="flex">
          <button
            @click="activeTab = 'collaborateurs'"
            :class="[
              'px-6 py-3 text-sm font-medium border-b-2 transition',
              activeTab === 'collaborateurs'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            ]"
          >
            <i class="pi pi-users mr-2"></i>
            Collaborateurs
          </button>
          <button
            @click="activeTab = 'casquettes'"
            :class="[
              'px-6 py-3 text-sm font-medium border-b-2 transition',
              activeTab === 'casquettes'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            ]"
          >
            <i class="pi pi-briefcase mr-2"></i>
            Casquettes
          </button>
        </nav>
      </div>

      <!-- Tab Content -->
      <div class="p-6">
        <!-- Collaborateurs Tab -->
        <div v-show="activeTab === 'collaborateurs'" class="space-y-6">
          <!-- Header -->
          <div class="flex items-center justify-between">
            <input
              v-model="searchCollaborateur"
              type="text"
              placeholder="Rechercher par nom, email, société..."
              class="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              @click="openCollaborateurModal()"
              class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <i class="pi pi-plus"></i>
              <span>Nouveau Collaborateur</span>
            </button>
          </div>

          <!-- Table Collaborateurs -->
          <div class="overflow-x-auto">
            <table class="w-full">
              <thead class="bg-gray-50 border-b">
                <tr>
                  <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Collaborateur</th>
                  <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Email</th>
                  <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Téléphone</th>
                  <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Société</th>
                  <th class="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="collab in filteredCollaborateurs"
                  :key="`${collab.personne?.id}-${collab.societe?.id}`"
                  class="border-b hover:bg-gray-50 transition"
                >
                  <td class="py-3 px-4">
                    <div class="flex items-center gap-3">
                      <div class="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-semibold">
                        {{ getInitials(collab.personne) }}
                      </div>
                      <div>
                        <p class="text-sm font-medium text-gray-900">
                          {{ collab.personne?.prenom }} {{ collab.personne?.nom }}
                        </p>
                        <p class="text-xs text-gray-500">ID: {{ collab.personne?.id }}</p>
                      </div>
                    </div>
                  </td>
                  <td class="py-3 px-4 text-sm text-gray-900">{{ collab.personne?.email || '-' }}</td>
                  <td class="py-3 px-4 text-sm text-gray-900">{{ collab.personne?.telephone || '-' }}</td>
                  <td class="py-3 px-4">
                    <span class="px-2 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-700">
                      {{ collab.societe?.nom || 'Non défini' }}
                    </span>
                  </td>
                  <td class="py-3 px-4">
                    <div class="flex items-center justify-center gap-2">
                      <button
                        @click="openCollaborateurModal(collab)"
                        class="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                        title="Modifier"
                      >
                        <i class="pi pi-pencil"></i>
                      </button>
                      <button
                        @click="deleteCollaborateur(collab.personne?.id, collab.societe?.id)"
                        class="p-2 text-red-600 hover:bg-red-50 rounded transition"
                        title="Supprimer"
                      >
                        <i class="pi pi-trash"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-if="filteredCollaborateurs.length === 0" class="py-12 text-center text-gray-500">
            <i class="pi pi-users text-4xl mb-4"></i>
            <p>Aucun collaborateur trouvé</p>
          </div>
        </div>

        <!-- Casquettes Tab -->
        <div v-show="activeTab === 'casquettes'" class="space-y-6">
          <!-- Header -->
          <div class="flex items-center justify-between">
            <input
              v-model="searchCasquette"
              type="text"
              placeholder="Rechercher par titre, collaborateur..."
              class="flex-1 max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              @click="openCasquetteModal()"
              class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <i class="pi pi-plus"></i>
              <span>Nouvelle Casquette</span>
            </button>
          </div>

          <!-- Grid Casquettes -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div
              v-for="casquette in filteredCasquettes"
              :key="casquette.id"
              class="border rounded-lg p-4 hover:shadow-lg transition"
            >
              <div class="flex items-start justify-between mb-3">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
                    <i class="pi pi-briefcase text-orange-600 text-xl"></i>
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900">{{ casquette.libelle }}</h4>
                    <p class="text-xs text-gray-500">ID: {{ casquette.id }}</p>
                  </div>
                </div>
                <div class="flex gap-1">
                  <button
                    @click="openCasquetteModal(casquette)"
                    class="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition"
                    title="Modifier"
                  >
                    <i class="pi pi-pencil text-sm"></i>
                  </button>
                  <button
                    @click="deleteCasquette(casquette.id)"
                    class="p-1.5 text-red-600 hover:bg-red-50 rounded transition"
                    title="Supprimer"
                  >
                    <i class="pi pi-trash text-sm"></i>
                  </button>
                </div>
              </div>
              
              <div class="space-y-2 text-sm">
                <div class="flex items-center gap-2 text-gray-600">
                  <i class="pi pi-user text-xs"></i>
                  <span>
                    {{ casquette.collaborateur?.personne?.prenom }}
                    {{ casquette.collaborateur?.personne?.nom }}
                  </span>
                </div>
                <div class="flex items-center gap-2 text-gray-600">
                  <i class="pi pi-building text-xs"></i>
                  <span>{{ casquette.collaborateur?.societe?.nomsociete || 'N/A' }}</span>
                </div>
              </div>
            </div>
          </div>

          <div v-if="filteredCasquettes.length === 0" class="py-12 text-center text-gray-500">
            <i class="pi pi-briefcase text-4xl mb-4"></i>
            <p>Aucune casquette trouvée</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Collaborateur Modal -->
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
          <!-- Info message -->
          <div v-if="!editingCollaborateur" class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div class="flex gap-3">
              <i class="pi pi-info-circle text-blue-600 text-lg"></i>
              <div>
                <p class="text-sm font-medium text-blue-900">Création automatique</p>
                <p class="text-xs text-blue-700 mt-1">La personne sera créée automatiquement lors de l'ajout du collaborateur.</p>
              </div>
            </div>
          </div>

          <!-- Informations de la personne -->
          <div>
            <h4 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <i class="pi pi-user text-blue-600"></i>
              Informations Personnelles
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                <input
                  v-model="collaborateurForm.nom"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
                <input
                  v-model="collaborateurForm.prenom"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  v-model="collaborateurForm.email"
                  type="email"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input
                  v-model="collaborateurForm.telephone"
                  type="tel"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
                <input
                  v-model="collaborateurForm.datenaissance"
                  type="date"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                <input
                  v-model="collaborateurForm.adresse"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <!-- Sélection Société -->
          <div class="mb-6">
            <label class="block text-sm font-medium text-gray-700 mb-2">Société *</label>
            <select
              v-model="collaborateurForm.societeId"
              required
              :disabled="editingCollaborateur"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
            >
              <option value="">Sélectionner une société</option>
              <option v-for="societe in societes" :key="societe.id" :value="societe.id">
                {{ societe.nomsociete }}
              </option>
            </select>
          </div>

          <div class="flex gap-3 justify-end pt-6 border-t">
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
              class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              <i class="pi pi-save mr-2"></i>
              {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Casquette Modal -->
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
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Société *</label>
              <select
                v-model="casquetteForm.societeId"
                required
                @change="casquetteForm.collaborateurId = ''"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">Sélectionner une société</option>
                <option v-for="societe in societes" :key="societe.id" :value="societe.id">
                  {{ societe.nomsociete }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Collaborateur *</label>
              <select
                v-model="casquetteForm.collaborateurId"
                required
                :disabled="!casquetteForm.societeId"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:bg-gray-100"
              >
                <option value="">{{ casquetteForm.societeId ? 'Sélectionner un collaborateur' : 'Sélectionnez d\'abord une société' }}</option>
                <option
                  v-for="collab in filteredCollaborateursBySociete"
                  :key="`${collab.personne?.id}-${collab.societe?.id}`"
                  :value="`${collab.personne?.id}-${collab.societe?.id}`"
                >
                  {{ collab.personne?.prenom }} {{ collab.personne?.nom }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Libellé *</label>
              <input
                v-model="casquetteForm.libelle"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Manager, Chef de projet..."
              />
            </div>
          </div>

          <div class="flex gap-3 justify-end pt-6 border-t mt-6">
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
import collaborateurService from '@/services/system/collaborateurService'
import casquetteService from '@/services/system/casquetteService'
import personneService from '@/services/system/personneService'
import societeService from '@/services/system/societeService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, warn, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

const activeTab = ref('collaborateurs')

const collaborateurs = ref([])
const casquettes = ref([])
const societes = ref([])
const loading = ref(false)

const searchCollaborateur = ref('')
const searchCasquette = ref('')

const showCollaborateurModal = ref(false)
const editingCollaborateur = ref(null)
const collaborateurForm = ref({
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  datenaissance: '',
  adresse: '',
  societeId: ''
})

const showCasquetteModal = ref(false)
const editingCasquette = ref(null)
const casquetteForm = ref({
  societeId: '',
  collaborateurId: '',
  libelle: ''
})

const filteredCollaborateurs = computed(() => {
  if (!searchCollaborateur.value) return collaborateurs.value
  const query = searchCollaborateur.value.toLowerCase()
  return collaborateurs.value.filter(c =>
    c.personne?.nom?.toLowerCase().includes(query) ||
    c.personne?.prenom?.toLowerCase().includes(query) ||
    c.personne?.email?.toLowerCase().includes(query) ||
    c.societe?.nom?.toLowerCase().includes(query)
  )
})

const filteredCasquettes = computed(() => {
  if (!searchCasquette.value) return casquettes.value
  const query = searchCasquette.value.toLowerCase()
  return casquettes.value.filter(c =>
    c.libelle?.toLowerCase().includes(query) ||
    c.collaborateur?.personne?.nom?.toLowerCase().includes(query) ||
    c.collaborateur?.personne?.prenom?.toLowerCase().includes(query)
  )
})

const filteredCollaborateursBySociete = computed(() => {
  if (!casquetteForm.value.societeId) return []
  return collaborateurs.value.filter(c => c.societe?.id === parseInt(casquetteForm.value.societeId))
})

const getInitials = (personne) => {
  if (!personne) return 'C'
  const first = personne.prenom?.[0] || ''
  const last = personne.nom?.[0] || ''
  return (first + last).toUpperCase() || 'C'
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

const loadSocietes = async () => {
  try {
    const response = await societeService.getAll()
    societes.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des sociétés:', error)
  }
}

const openCollaborateurModal = (collab = null) => {
  editingCollaborateur.value = collab
  collaborateurForm.value = {
    nom: collab?.personne?.nom || '',
    prenom: collab?.personne?.prenom || '',
    email: collab?.personne?.email || '',
    telephone: collab?.personne?.telephone || '',
    datenaissance: collab?.personne?.datenaissance || '',
    adresse: collab?.personne?.adresse || '',
    societeId: collab?.societe?.id || ''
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
      // Mise à jour personne existante
      personne = (await personneService.update(editingCollaborateur.value.personne.id, {
        id: editingCollaborateur.value.personne.id,
        nom: collaborateurForm.value.nom,
        prenom: collaborateurForm.value.prenom,
        email: collaborateurForm.value.email,
        telephone: collaborateurForm.value.telephone,
        datenaissance: collaborateurForm.value.datenaissance || null,
        adresse: collaborateurForm.value.adresse
      })).data

      // Mise à jour collaborateur (il faut envoyer l'objet complet avec l'ID composite)
      const societe = societes.value.find(s => s.id === parseInt(collaborateurForm.value.societeId))
      await collaborateurService.update({
        id: editingCollaborateur.value.id,
        personne: personne,
        societe: societe,
        label: editingCollaborateur.value.label,
        datecreation: editingCollaborateur.value.datecreation,
        description: editingCollaborateur.value.description
      })
      success('Collaborateur modifié avec succès')
    } else {
      // Création personne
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

      // Création collaborateur
      const societe = societes.value.find(s => s.id === parseInt(collaborateurForm.value.societeId))
      await collaborateurService.create({
        personne: personne,
        societe: societe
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

const deleteCollaborateur = async (personneId, societeId) => {
  const confirmed = await confirmDelete({
    message: 'Êtes-vous sûr de vouloir supprimer ce collaborateur ?',
    header: 'Supprimer le collaborateur'
  })
  
  if (!confirmed) return

  try {
    await collaborateurService.delete(personneId)
    success('Collaborateur supprimé avec succès')
    await loadCollaborateurs()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression du collaborateur')
  }
}

const openCasquetteModal = (casquette = null) => {
  editingCasquette.value = casquette
  casquetteForm.value = {
    societeId: casquette?.collaborateur?.societe?.id || '',
    collaborateurId: casquette ? `${casquette.collaborateur?.personne?.id}-${casquette.collaborateur?.societe?.id}` : '',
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
    // Parse collaborateurId format: "personneId-societeId"
    const [personneId, societeId] = casquetteForm.value.collaborateurId.split('-').map(Number)
    const collaborateur = collaborateurs.value.find(c => 
      c.personne?.id === personneId && c.societe?.id === societeId
    )

    if (!collaborateur) {
      warn('Collaborateur non trouvé')
      loading.value = false
      return
    }

    const data = {
      collaborateur: collaborateur,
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
  loadCollaborateurs()
  loadCasquettes()
  loadSocietes()
})
</script>

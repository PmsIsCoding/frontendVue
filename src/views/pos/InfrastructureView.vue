<template>
  <DashboardLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Infrastructure Point de Vente</h1>
          <p class="text-sm text-gray-600 mt-1">Gérez les boutiques, caisses et affectations caissiers</p>
        </div>
      </div>

      <!-- Grid 3 colonnes -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Colonne 1: Boutiques -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3 flex items-center justify-between">
            <div>
              <h3 class="font-semibold text-gray-900">Boutiques</h3>
              <p class="text-xs text-gray-500 mt-0.5">{{ boutiques.length }} boutique(s)</p>
            </div>
            <button
              @click="openBoutiqueModal()"
              class="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
            >
              <i class="pi pi-plus mr-1"></i>
              Nouvelle
            </button>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="boutiques.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-building text-4xl mb-4"></i>
              <p>Aucune boutique</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="boutique in boutiques"
                :key="boutique.id"
                @click="selectBoutique(boutique)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedBoutique?.id === boutique.id
                    ? 'bg-blue-50 border-blue-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ boutique.nomboutique }}</h4>
                    <p class="text-xs text-gray-500 mt-1">Code: {{ boutique.code }}</p>
                    <p class="text-xs text-gray-400">Créée le: {{ formatDate(boutique.datecreation) }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openBoutiqueModal(boutique)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteBoutique(boutique.id)"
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

        <!-- Colonne 2: Caisses -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3">
            <div class="flex items-center justify-between mb-2">
              <div>
                <h3 class="font-semibold text-gray-900">Caisses</h3>
                <p v-if="selectedBoutique" class="text-xs text-gray-600 mt-1">
                  Boutique: {{ selectedBoutique.nomboutique }}
                </p>
                <p v-if="selectedBoutique" class="text-xs text-gray-500">
                  {{ filteredCaisses.length }} caisse(s)
                </p>
              </div>
              <button
                @click="openCaisseModal()"
                :disabled="!selectedBoutique"
                class="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouvelle
              </button>
            </div>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="!selectedBoutique" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez une boutique</p>
            </div>

            <div v-else-if="filteredCaisses.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-money-bill text-4xl mb-4"></i>
              <p>Aucune caisse</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="caisse in filteredCaisses"
                :key="caisse.id"
                @click="selectCaisse(caisse)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedCaisse?.id === caisse.id
                    ? 'bg-green-50 border-green-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">Caisse #{{ caisse.id }}</h4>
                    <span :class="getStatutClass(caisse.statut)" class="inline-block px-2 py-0.5 text-xs font-medium rounded-full mt-1">
                      {{ caisse.statut }}
                    </span>
                    <p class="text-xs text-gray-400 mt-1">Ouverte: {{ formatDate(caisse.dateouverture) }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openCaisseModal(caisse)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteCaisse(caisse.id)"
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

        <!-- Colonne 3: Affectations -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3">
            <div class="flex items-center justify-between mb-2">
              <div>
                <h3 class="font-semibold text-gray-900">Affectations</h3>
                <p v-if="selectedCaisse" class="text-xs text-gray-600 mt-1">
                  Caisse #{{ selectedCaisse.id }}
                </p>
                <p v-if="selectedCaisse" class="text-xs text-gray-500">
                  {{ filteredAffectations.length }} affectation(s)
                </p>
              </div>
              <button
                @click="openAffectationModal()"
                :disabled="!selectedCaisse"
                class="px-3 py-1.5 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouvelle
              </button>
            </div>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="!selectedCaisse" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez une caisse</p>
            </div>

            <div v-else-if="filteredAffectations.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-users text-4xl mb-4"></i>
              <p>Aucune affectation</p>
            </div>

            <div v-else class="space-y-3">
              <div
                v-for="affectation in filteredAffectations"
                :key="`${affectation.idconnexion}-${affectation.idcaisse}`"
                class="p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
              >
                <div class="flex items-start justify-between">
                  <div class="flex items-start gap-3 flex-1">
                    <div class="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow">
                      {{ getInitials(affectation.compte) }}
                    </div>
                    <div class="flex-1">
                      <h4 class="font-semibold text-gray-900 text-sm">{{ getCompteNom(affectation.compte) }}</h4>
                      <p class="text-xs text-gray-500">{{ affectation.compte?.username || 'N/A' }}</p>
                      <div class="mt-2 space-y-1">
                        <p class="text-xs text-gray-600">
                          <i class="pi pi-clock mr-1"></i>
                          {{ affectation.heurdebut || '08:00' }} - {{ affectation.heurfin || '18:00' }}
                        </p>
                        <p class="text-xs text-gray-600">
                          <i class="pi pi-wallet mr-1"></i>
                          {{ formatMontant(affectation.montantinitial) }} FCFA
                        </p>
                        <p class="text-xs text-gray-400">
                          <i class="pi pi-calendar mr-1"></i>
                          {{ formatDate(affectation.date) }}
                        </p>
                      </div>
                    </div>
                  </div>
                  <button
                    @click="deleteAffectation(affectation.idconnexion, affectation.idcaisse)"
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

      <!-- Modal Boutique -->
      <div v-if="showBoutiqueModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-lg max-w-md w-full">
          <div class="p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold text-gray-900">
                {{ editMode ? 'Modifier la Boutique' : 'Nouvelle Boutique' }}
              </h3>
              <button @click="closeBoutiqueModal" class="text-gray-400 hover:text-gray-600">
                <i class="pi pi-times text-xl"></i>
              </button>
            </div>

            <form @submit.prevent="saveBoutique" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nom de la Boutique *</label>
                <input
                  v-model="boutiqueForm.nomboutique"
                  type="text"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Ex: Boutique Centre-Ville"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Code (optionnel)</label>
                <input
                  v-model="boutiqueForm.code"
                  type="text"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Laissez vide pour générer automatiquement"
                >
                <p class="text-xs text-gray-500 mt-1">Si vide, un code sera généré automatiquement (BT-001, BT-002, ...)</p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Gestionnaire</label>
                <select
                  v-model="boutiqueForm.idconnexion"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option :value="null">Sélectionner un gestionnaire (optionnel)</option>
                  <option v-for="compte in availableGestionnaires" :key="compte.id" :value="compte.id">
                    {{ getCompteNomComplet(compte) }}
                  </option>
                </select>
                <p v-if="availableGestionnaires.length === 0" class="text-xs text-orange-600 mt-1">
                  <i class="pi pi-exclamation-triangle mr-1"></i>
                  Aucun gestionnaire disponible. Tous sont déjà assignés à d'autres boutiques ou aucun n'existe.
                </p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date de Création</label>
                <input
                  v-model="boutiqueForm.datecreation"
                  type="date"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
              </div>

              <div class="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  @click="closeBoutiqueModal"
                  class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  :disabled="processing"
                  class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition-colors"
                >
                  {{ processing ? 'Sauvegarde...' : editMode ? 'Mettre à jour' : 'Créer' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Modal Caisse -->
      <div v-if="showCaisseModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-lg max-w-md w-full">
          <div class="p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold text-gray-900">
                {{ editMode ? 'Modifier la Caisse' : 'Nouvelle Caisse' }}
              </h3>
              <button @click="closeCaisseModal" class="text-gray-400 hover:text-gray-600">
                <i class="pi pi-times text-xl"></i>
              </button>
            </div>

            <form @submit.prevent="saveCaisse" class="space-y-4">
              <!-- Debug: Afficher l'ID boutique -->
              <div v-if="!editMode" class="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p class="text-sm text-blue-800">
                  <i class="pi pi-info-circle mr-2"></i>
                  Boutique: <strong>{{ selectedBoutique?.nomboutique }}</strong> (ID: {{ caisseForm.idboutique }})
                </p>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date d'Ouverture</label>
                <input
                  v-model="caisseForm.dateouverture"
                  type="date"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Statut *</label>
                <select
                  v-model="caisseForm.statut"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                >
                  <option value="OUVERTE">Ouverte</option>
                  <option value="FERMEE">Fermée</option>
                  <option value="MAINTENANCE">Maintenance</option>
                </select>
              </div>

              <div class="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  @click="closeCaisseModal"
                  class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  :disabled="processing"
                  class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 transition-colors"
                >
                  {{ processing ? 'Sauvegarde...' : editMode ? 'Mettre à jour' : 'Créer' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Modal Affectation -->
      <div v-if="showAffectationModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div class="bg-white rounded-lg max-w-md w-full">
          <div class="p-6">
            <div class="flex justify-between items-center mb-6">
              <h3 class="text-xl font-bold text-gray-900">Affecter un Caissier</h3>
              <button @click="closeAffectationModal" class="text-gray-400 hover:text-gray-600">
                <i class="pi pi-times text-xl"></i>
              </button>
            </div>

            <form @submit.prevent="saveAffectation" class="space-y-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Utilisateur *</label>
                <select
                  v-model="affectationForm.idconnexion"
                  required
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
                  <option :value="null">Sélectionner un caissier</option>
                  <option v-for="compte in availableCaissiers" :key="compte.id" :value="compte.id">
                    {{ getCompteNomComplet(compte) }}
                  </option>
                </select>
                <p v-if="availableCaissiers.length === 0" class="text-xs text-orange-600 mt-1">
                  <i class="pi pi-exclamation-triangle mr-1"></i>
                  Aucun caissier disponible. Tous sont actuellement en service ou aucun n'existe.
                </p>
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Heure Début</label>
                  <input
                    v-model="affectationForm.heurdebut"
                    type="time"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                </div>
                <div>
                  <label class="block text-sm font-medium text-gray-700 mb-2">Heure Fin</label>
                  <input
                    v-model="affectationForm.heurfin"
                    type="time"
                    class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  >
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Montant Initial (FCFA)</label>
                <input
                  v-model.number="affectationForm.montantinitial"
                  type="number"
                  step="0.01"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date</label>
                <input
                  v-model="affectationForm.date"
                  type="date"
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                >
              </div>

              <div class="flex justify-end gap-2 pt-4">
                <button
                  type="button"
                  @click="closeAffectationModal"
                  class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  :disabled="processing"
                  class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:bg-gray-400 transition-colors"
                >
                  {{ processing ? 'Sauvegarde...' : 'Affecter' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import boutiqueService from '@/services/pos/boutiqueService'
import caisseService from '@/services/pos/caisseService'
import affectationService from '@/services/pos/affectationService'
import compteService from '@/services/system/compteService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, warn, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

const loading = ref(false)
const processing = ref(false)

// Data
const boutiques = ref([])
const caisses = ref([])
const affectations = ref([])
const comptes = ref([])

// Selection
const selectedBoutique = ref(null)
const selectedCaisse = ref(null)

// Modals
const showBoutiqueModal = ref(false)
const showCaisseModal = ref(false)
const showAffectationModal = ref(false)
const editMode = ref(false)

// Forms
const boutiqueForm = ref({
  id: null,
  idconnexion: null,
  nomboutique: '',
  code: '',
  datecreation: new Date().toISOString().split('T')[0]
})

const caisseForm = ref({
  id: null,
  idboutique: null,
  dateouverture: new Date().toISOString().split('T')[0],
  datefermeture: null,
  statut: 'FERMEE'
})

const affectationForm = ref({
  idconnexion: null,
  idcaisse: null,
  heurdebut: '08:00',
  heurfin: '18:00',
  montantinitial: 0,
  montantfinal: 0,
  date: new Date().toISOString().split('T')[0]
})

// Computed
const filteredCaisses = computed(() => {
  if (!selectedBoutique.value) return []
  return caisses.value.filter(c => c.idboutique === selectedBoutique.value.id)
})

const filteredAffectations = computed(() => {
  if (!selectedCaisse.value) return []
  return affectations.value.filter(a => a.idcaisse === selectedCaisse.value.id)
})

// Tous les caissiers
const caissiers = computed(() => {
  return comptes.value.filter(c => 
    c.role?.libelle === 'CAISSIER'
  )
})

// Tous les gestionnaires
const gestionnaires = computed(() => {
  return comptes.value.filter(c => 
    c.role?.libelle === 'GESTIONNAIRE'
  )
})

// Gestionnaires disponibles (non assignés à une boutique)
const availableGestionnaires = computed(() => {
  const assignedIds = boutiques.value
    .filter(b => b.compte?.id && b.id !== boutiqueForm.value.id) // Exclure la boutique en cours d'édition
    .map(b => b.compte.id)
  
  return gestionnaires.value.filter(g => !assignedIds.includes(g.id))
})

// Caissiers disponibles (non actuellement en service)
const availableCaissiers = computed(() => {
  console.log('=== CALCUL CAISSIERS DISPONIBLES ===')
  console.log('Total caissiers:', caissiers.value.length)
  console.log('Total affectations:', affectations.value.length)
  
  // Si pas d'affectations, tous les caissiers sont disponibles
  if (affectations.value.length === 0) {
    console.log('Aucune affectation -> tous caissiers disponibles')
    return caissiers.value
  }
  
  // Obtenir les caissiers actuellement affectés pour la caisse sélectionnée
  const assignedCaissiersIds = affectations.value
    .filter(a => {
      // Si on a une caisse sélectionnée, ne filtrer que pour cette caisse
      if (selectedCaisse.value && a.idcaisse !== selectedCaisse.value.id) {
        return false
      }
      
      // Vérifier si l'affectation est pour aujourd'hui
      const today = new Date().toISOString().split('T')[0]
      const affDate = a.date ? (typeof a.date === 'string' ? a.date.split('T')[0] : new Date(a.date).toISOString().split('T')[0]) : null
      
      if (affDate !== today) return false
      
      // Si pas d'heure de fin, considérer comme actif
      if (!a.heurfin) return true
      
      // Vérifier si l'heure de fin est dans le futur
      try {
        const now = new Date()
        const [hours, minutes] = a.heurfin.split(':')
        const endTime = new Date()
        endTime.setHours(parseInt(hours), parseInt(minutes), 0)
        return endTime > now
      } catch (e) {
        console.error('Erreur parsing heure:', e)
        return false
      }
    })
    .map(a => a.idconnexion)
  
  console.log('Caissiers assignés (IDs):', assignedCaissiersIds)
  const available = caissiers.value.filter(c => !assignedCaissiersIds.includes(c.id))
  console.log('Caissiers disponibles:', available.length)
  
  return available
})

// Methods
const chargerBoutiques = async () => {
  loading.value = true
  try {
    const response = await boutiqueService.getAll()
    boutiques.value = Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error('Erreur chargement boutiques:', error)
    boutiques.value = []
  } finally {
    loading.value = false
  }
}

const chargerCaisses = async () => {
  try {
    const response = await caisseService.getAll()
    caisses.value = Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error('Erreur chargement caisses:', error)
    caisses.value = []
  }
}

const chargerAffectations = async () => {
  try {
    const data = await affectationService.getAll()
    console.log('Affectations brutes:', data)
    if (Array.isArray(data)) {
      affectations.value = data.map(aff => {
        const mappedAff = {
          ...aff,
          // Utiliser id.idconnexion et id.idcaisse si l'ID est composite
          idconnexion: aff.id?.idconnexion || aff.idconnexion,
          idcaisse: aff.id?.idcaisse || aff.idcaisse,
          compte: comptes.value.find(c => c.id === (aff.id?.idconnexion || aff.idconnexion)) || null,
          caisse: caisses.value.find(ca => ca.id === (aff.id?.idcaisse || aff.idcaisse)) || null
        }
        console.log('Affectation mappée:', mappedAff)
        return mappedAff
      })
      console.log('Total affectations:', affectations.value.length)
    } else {
      affectations.value = []
    }
  } catch (error) {
    console.error('Erreur chargement affectations:', error)
    affectations.value = []
  }
}

const chargerComptes = async () => {
  try {
    // Charger tous les comptes pour avoir caissiers et gestionnaires
    const response = await compteService.getAll()
    comptes.value = Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error('Erreur chargement comptes:', error)
    comptes.value = []
  }
}

// Optionnel: fonctions pour charger directement par rôle si besoin
const chargerCaissiers = async () => {
  try {
    const response = await compteService.getByRole('CAISSIER')
    return Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error('Erreur chargement caissiers:', error)
    return []
  }
}

const chargerGestionnaires = async () => {
  try {
    const response = await compteService.getByRole('GESTIONNAIRE')
    return Array.isArray(response.data) ? response.data : []
  } catch (error) {
    console.error('Erreur chargement gestionnaires:', error)
    return []
  }
}

// Selection
const selectBoutique = (boutique) => {
  selectedBoutique.value = boutique
  selectedCaisse.value = null
}

const selectCaisse = (caisse) => {
  selectedCaisse.value = caisse
}

// Boutique CRUD
const openBoutiqueModal = (boutique = null) => {
  if (boutique) {
    boutiqueForm.value = { 
      id: boutique.id,
      idconnexion: boutique.compte?.id || null,
      nomboutique: boutique.nomboutique,
      code: boutique.code,
      datecreation: boutique.datecreation
    }
    editMode.value = true
  } else {
    boutiqueForm.value = {
      id: null,
      idconnexion: null,
      nomboutique: '',
      code: '',
      datecreation: new Date().toISOString().split('T')[0]
    }
    editMode.value = false
  }
  showBoutiqueModal.value = true
}

const saveBoutique = async () => {
  processing.value = true
  try {
    if (editMode.value) {
      await boutiqueService.update(boutiqueForm.value.id, boutiqueForm.value)
    } else {
      await boutiqueService.create(boutiqueForm.value)
    }
    closeBoutiqueModal()
    await chargerBoutiques()
    success(editMode.value ? 'Boutique modifiée avec succès' : 'Boutique créée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de la boutique')
  } finally {
    processing.value = false
  }
}

const deleteBoutique = async (id) => {
  const confirmed = await confirmDelete({
    message: 'Voulez-vous vraiment supprimer cette boutique ?',
    header: 'Supprimer la boutique'
  })
  
  if (!confirmed) return
  
  try {
    await boutiqueService.delete(id)
    if (selectedBoutique.value?.id === id) {
      selectedBoutique.value = null
      selectedCaisse.value = null
    }
    await chargerBoutiques()
    success('Boutique supprimée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la boutique')
  }
}

const closeBoutiqueModal = () => {
  showBoutiqueModal.value = false
  editMode.value = false
}

// Caisse CRUD
const openCaisseModal = (caisse = null) => {
  if (caisse) {
    caisseForm.value = { ...caisse }
    editMode.value = true
  } else {
    if (!selectedBoutique.value) {
      warn('Veuillez d\'abord sélectionner une boutique')
      return
    }
    caisseForm.value = {
      id: null,
      idboutique: selectedBoutique.value.id,
      dateouverture: new Date().toISOString().split('T')[0],
      datefermeture: null,
      statut: 'FERMEE'
    }
    editMode.value = false
  }
  showCaisseModal.value = true
}

const saveCaisse = async () => {
  processing.value = true
  try {
    console.log('Données caisse avant envoi:', caisseForm.value)
    if (editMode.value) {
      await caisseService.update(caisseForm.value.id, caisseForm.value)
    } else {
      await caisseService.create(caisseForm.value)
    }
    closeCaisseModal()
    await chargerCaisses()
    success(editMode.value ? 'Caisse modifiée avec succès' : 'Caisse créée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de la caisse')
  } finally {
    processing.value = false
  }
}

const deleteCaisse = async (id) => {
  const confirmed = await confirmDelete({
    message: 'Voulez-vous vraiment supprimer cette caisse ?',
    header: 'Supprimer la caisse'
  })
  
  if (!confirmed) return
  
  try {
    await caisseService.delete(id)
    if (selectedCaisse.value?.id === id) {
      selectedCaisse.value = null
    }
    await chargerCaisses()
    success('Caisse supprimée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la caisse')
  }
}

const closeCaisseModal = () => {
  showCaisseModal.value = false
  editMode.value = false
}

// Affectation CRUD
const openAffectationModal = () => {
  affectationForm.value = {
    idconnexion: null,
    idcaisse: selectedCaisse.value.id,
    heurdebut: '08:00',
    heurfin: '18:00',
    montantinitial: 0,
    montantfinal: 0,
    date: new Date().toISOString().split('T')[0]
  }
  showAffectationModal.value = true
}

const saveAffectation = async () => {
  processing.value = true
  try {
    await affectationService.create(affectationForm.value)
    closeAffectationModal()
    await chargerAffectations()
    success('Affectation créée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la création de l\'affectation')
  } finally {
    processing.value = false
  }
}

const deleteAffectation = async (idConnexion, idCaisse) => {
  const confirmed = await confirmDelete({
    message: 'Voulez-vous vraiment supprimer cette affectation ?',
    header: 'Supprimer l\'affectation'
  })
  
  if (!confirmed) return
  
  try {
    await affectationService.delete(idConnexion, idCaisse)
    await chargerAffectations()
    success('Affectation supprimée avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de l\'affectation')
  }
}

const closeAffectationModal = () => {
  showAffectationModal.value = false
}

// Helpers
const formatDate = (date) => {
  if (!date) return 'N/A'
  return new Date(date).toLocaleDateString('fr-FR')
}

const formatMontant = (montant) => {
  return (montant || 0).toLocaleString('fr-FR')
}

const getStatutClass = (statut) => {
  const classes = {
    'OUVERTE': 'bg-green-100 text-green-800',
    'FERMEE': 'bg-gray-100 text-gray-800',
    'MAINTENANCE': 'bg-yellow-100 text-yellow-800'
  }
  return classes[statut] || 'bg-gray-100 text-gray-800'
}

const getInitials = (compte) => {
  if (!compte?.personne) return '?'
  const nom = compte.personne.nom || ''
  const prenom = compte.personne.prenom || ''
  return (nom.charAt(0) + prenom.charAt(0)).toUpperCase() || '?'
}

const getCompteNom = (compte) => {
  if (!compte?.personne) return compte?.identifiant || 'N/A'
  const nom = compte.personne.nom || ''
  const prenom = compte.personne.prenom || ''
  const fullName = `${nom} ${prenom}`.trim()
  return fullName || compte.identifiant || 'N/A'
}

const getCompteNomComplet = (compte) => {
  if (!compte?.personne) return compte?.identifiant || 'N/A'
  const nom = `${compte.personne.nom || ''} ${compte.personne.prenom || ''}`.trim()
  return nom ? `${nom} - ${compte.identifiant}` : compte.identifiant
}

onMounted(async () => {
  await Promise.all([
    chargerBoutiques(),
    chargerCaisses(),
    chargerComptes()
  ])
  await chargerAffectations()
})
</script>

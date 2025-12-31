<template>
  <DashboardLayout>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Statistiques Clients</h1>
        <p class="text-sm text-gray-600 mt-1">Vue d'ensemble et analyse des clients</p>
      </div>
      <div class="flex gap-3">
        <button
          @click="loadStats"
          class="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition"
          :disabled="loading"
        >
          <i class="pi pi-refresh" :class="{ 'pi-spin': loading }"></i>
          <span>Actualiser</span>
        </button>
      </div>
    </div>

    <!-- Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
      <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
        <div class="flex items-center justify-between mb-2">
          <i class="pi pi-users text-3xl opacity-80"></i>
          <span class="text-xs bg-white/20 px-2 py-1 rounded">Total</span>
        </div>
        <h3 class="text-3xl font-bold">{{ clientsStats.length }}</h3>
        <p class="text-sm opacity-90 mt-1">Clients</p>
      </div>

      <div class="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
        <div class="flex items-center justify-between mb-2">
          <i class="pi pi-check-circle text-3xl opacity-80"></i>
          <span class="text-xs bg-white/20 px-2 py-1 rounded">Actifs</span>
        </div>
        <h3 class="text-3xl font-bold">{{ activeClientsCount }}</h3>
        <p class="text-sm opacity-90 mt-1">Clients actifs</p>
      </div>

      <div class="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
        <div class="flex items-center justify-between mb-2">
          <i class="pi pi-star text-3xl opacity-80"></i>
          <span class="text-xs bg-white/20 px-2 py-1 rounded">VIP</span>
        </div>
        <h3 class="text-3xl font-bold">{{ vipClientsCount }}</h3>
        <p class="text-sm opacity-90 mt-1">Clients VIP</p>
      </div>

      <div class="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg shadow-lg p-6 text-white">
        <div class="flex items-center justify-between mb-2">
          <i class="pi pi-dollar text-3xl opacity-80"></i>
          <span class="text-xs bg-white/20 px-2 py-1 rounded">CA Total</span>
        </div>
        <h3 class="text-2xl font-bold">{{ formatCurrency(totalRevenue) }}</h3>
        <p class="text-sm opacity-90 mt-1">Chiffre d'affaires</p>
      </div>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow p-4">
      <div class="grid grid-cols-1 md:grid-cols-5 gap-4">
        <div>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher par nom, email..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <select
            v-model="filterStatut"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tous les statuts</option>
            <option value="VIP">VIP</option>
            <option value="Actif">Actif</option>
            <option value="Peu actif">Peu actif</option>
            <option value="Inactif">Inactif</option>
            <option value="Nouveau">Nouveau</option>
          </select>
        </div>
        <div>
          <select
            v-model="filterBoutique"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Toutes les boutiques</option>
            <option v-for="boutique in allBoutiques" :key="boutique" :value="boutique">
              {{ boutique }}
            </option>
          </select>
        </div>
        <div>
          <input
            v-model="searchMatricule"
            type="text"
            placeholder="Matricule..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <select
            v-model="sortBy"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="nom">Trier par nom</option>
            <option value="montant">Trier par montant</option>
            <option value="ventes">Trier par ventes</option>
            <option value="dernier_achat">Dernier achat</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Clients Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div
        v-for="client in filteredAndSortedClients"
        :key="`${client.idPersonne}-${client.idClient}`"
        class="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow overflow-hidden"
      >
        <!-- Client Header -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-700 p-6 text-white">
          <div class="flex items-start justify-between">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold backdrop-blur">
                {{ getInitials(client) }}
              </div>
              <div>
                <h3 class="text-xl font-bold">{{ client.prenom }} {{ client.nom }}</h3>
                <p class="text-sm opacity-90 font-mono">{{ client.matricule }}</p>
                <div class="flex items-center gap-2 mt-2">
                  <span :class="getStatutBadgeClass(client.statutActivite)" class="text-xs px-3 py-1 rounded-full font-medium">
                    {{ client.statutActivite || 'Nouveau' }}
                  </span>
                </div>
              </div>
            </div>
            <div class="flex gap-2">
              <button
                @click="openEditModal(client)"
                class="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition"
                title="Modifier"
              >
                <i class="pi pi-pencil"></i>
              </button>
              <button
                @click="deleteClient(client)"
                class="p-2 bg-white/10 hover:bg-white/20 rounded-lg transition"
                title="Supprimer"
              >
                <i class="pi pi-trash"></i>
              </button>
            </div>
          </div>
        </div>

        <!-- Client Stats -->
        <div class="p-6 space-y-4">
          <!-- Contact Info -->
          <div class="grid grid-cols-2 gap-4 pb-4 border-b">
            <div>
              <p class="text-xs text-gray-500 mb-1">Email</p>
              <p class="text-sm text-gray-900 truncate">{{ client.email || '-' }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 mb-1">Téléphone</p>
              <p class="text-sm text-gray-900">{{ client.telephone || '-' }}</p>
            </div>
          </div>

          <!-- Purchase Stats -->
          <div class="grid grid-cols-3 gap-4 pb-4 border-b">
            <div class="text-center">
              <p class="text-2xl font-bold text-blue-600">{{ client.totalVentes || 0 }}</p>
              <p class="text-xs text-gray-500 mt-1">Achats</p>
            </div>
            <div class="text-center">
              <p class="text-lg font-bold text-green-600">{{ formatCurrency(client.montantTotalAchats) }}</p>
              <p class="text-xs text-gray-500 mt-1">Total</p>
            </div>
            <div class="text-center">
              <p class="text-lg font-bold text-purple-600">{{ formatCurrency(client.montantMoyenAchat) }}</p>
              <p class="text-xs text-gray-500 mt-1">Panier moyen</p>
            </div>
          </div>

          <!-- Activity Timeline -->
          <div v-if="client.premiereVenteDate || client.derniereVenteDate" class="grid grid-cols-2 gap-4 pb-4 border-b">
            <div>
              <p class="text-xs text-gray-500 mb-1">Premier achat</p>
              <p class="text-sm font-medium text-gray-900">{{ formatDate(client.premiereVenteDate) }}</p>
            </div>
            <div>
              <p class="text-xs text-gray-500 mb-1">Dernier achat</p>
              <p class="text-sm font-medium text-gray-900">{{ formatDate(client.derniereVenteDate) }}</p>
              <p v-if="client.joursDepuisDernierAchat !== null" class="text-xs text-gray-500 mt-1">
                Il y a {{ client.joursDepuisDernierAchat }} jour(s)
              </p>
            </div>
          </div>

          <!-- Boutiques -->
          <div v-if="client.boutiquesFrequentees && client.boutiquesFrequentees.length > 0">
            <p class="text-xs text-gray-500 mb-2">Boutiques fréquentées</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="boutique in client.boutiquesFrequentees"
                :key="boutique"
                :class="boutique === client.boutiquePrefere ? 'bg-green-100 text-green-700 border-green-300' : 'bg-gray-100 text-gray-700 border-gray-300'"
                class="text-xs px-3 py-1 rounded-full border"
              >
                {{ boutique }}
                <i v-if="boutique === client.boutiquePrefere" class="pi pi-star-fill text-[10px] ml-1"></i>
              </span>
            </div>
          </div>

          <!-- Payment Methods -->
          <div v-if="client.modesPaiementUtilises && client.modesPaiementUtilises.length > 0">
            <p class="text-xs text-gray-500 mb-2">Modes de paiement</p>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="mode in client.modesPaiementUtilises"
                :key="mode"
                :class="mode === client.modePaiementPrefere ? 'bg-blue-100 text-blue-700 border-blue-300' : 'bg-gray-100 text-gray-700 border-gray-300'"
                class="text-xs px-3 py-1 rounded-full border"
              >
                {{ mode }}
                <i v-if="mode === client.modePaiementPrefere" class="pi pi-check text-[10px] ml-1"></i>
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Empty State -->
    <div v-if="filteredAndSortedClients.length === 0 && !loading" class="bg-white rounded-lg shadow py-12 text-center">
      <i class="pi pi-users text-6xl text-gray-300 mb-4"></i>
      <p class="text-gray-600 text-lg">Aucun client trouvé</p>
      <p class="text-gray-500 text-sm mt-2">Les clients seront créés lors des ventes en caisse</p>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="bg-white rounded-lg shadow py-12 text-center">
      <i class="pi pi-spin pi-spinner text-4xl text-blue-600 mb-4"></i>
      <p class="text-gray-600">Chargement des statistiques...</p>
    </div>

    <!-- Modal Edit Client -->
    <div
      v-if="showEditModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeEditModal"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
        <!-- Modal Header -->
        <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between rounded-t-xl">
          <h3 class="text-xl font-bold text-white">Modifier le client</h3>
          <button @click="closeEditModal" class="text-white hover:text-gray-200">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Modal Body -->
        <form @submit.prevent="saveClient" class="p-6">
          <div class="space-y-4">
            <!-- Matricule (read-only) -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Matricule</label>
              <input
                v-model="editForm.matricule"
                type="text"
                disabled
                class="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
              />
            </div>

            <!-- Nom -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
              <input
                v-model="editForm.nom"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Prénom -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
              <input
                v-model="editForm.prenom"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Email -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
              <input
                v-model="editForm.email"
                type="email"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <!-- Téléphone -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
              <input
                v-model="editForm.telephone"
                type="tel"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="flex gap-3 justify-end pt-6 border-t mt-6">
            <button
              type="button"
              @click="closeEditModal"
              class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="saving"
              class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              <i class="pi pi-save mr-2"></i>
              {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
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
import clientService from '@/services/system/clientService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

const clientsStats = ref([])
const loading = ref(false)

const searchQuery = ref('')
const searchMatricule = ref('')
const filterStatut = ref('')
const filterBoutique = ref('')
const sortBy = ref('nom')

// Get all unique boutiques from clients
const allBoutiques = computed(() => {
  const boutiques = new Set()
  clientsStats.value.forEach(client => {
    if (client.boutiquesFrequentees && client.boutiquesFrequentees.length > 0) {
      client.boutiquesFrequentees.forEach(b => boutiques.add(b))
    }
  })
  return Array.from(boutiques).sort()
})

// Summary computed values
const activeClientsCount = computed(() => {
  return clientsStats.value.filter(c => c.statutActivite === 'Actif' || c.statutActivite === 'VIP').length
})

const vipClientsCount = computed(() => {
  return clientsStats.value.filter(c => c.statutActivite === 'VIP').length
})

const totalRevenue = computed(() => {
  return clientsStats.value.reduce((sum, c) => sum + (parseFloat(c.montantTotalAchats) || 0), 0)
})

const filteredAndSortedClients = computed(() => {
  let filtered = clientsStats.value

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(c =>
      c.nom?.toLowerCase().includes(query) ||
      c.prenom?.toLowerCase().includes(query) ||
      c.email?.toLowerCase().includes(query)
    )
  }

  // Filter by matricule
  if (searchMatricule.value) {
    const matricule = searchMatricule.value.toLowerCase()
    filtered = filtered.filter(c => c.matricule?.toLowerCase().includes(matricule))
  }

  // Filter by status
  if (filterStatut.value) {
    filtered = filtered.filter(c => c.statutActivite === filterStatut.value)
  }

  // Filter by boutique
  if (filterBoutique.value) {
    filtered = filtered.filter(c => 
      c.boutiquesFrequentees && c.boutiquesFrequentees.includes(filterBoutique.value)
    )
  }

  // Sort
  const sorted = [...filtered]
  switch (sortBy.value) {
    case 'nom':
      sorted.sort((a, b) => (a.nom || '').localeCompare(b.nom || ''))
      break
    case 'montant':
      sorted.sort((a, b) => (parseFloat(b.montantTotalAchats) || 0) - (parseFloat(a.montantTotalAchats) || 0))
      break
    case 'ventes':
      sorted.sort((a, b) => (b.totalVentes || 0) - (a.totalVentes || 0))
      break
    case 'dernier_achat':
      sorted.sort((a, b) => {
        const dateA = a.derniereVenteDate ? new Date(a.derniereVenteDate) : new Date(0)
        const dateB = b.derniereVenteDate ? new Date(b.derniereVenteDate) : new Date(0)
        return dateB - dateA
      })
      break
  }

  return sorted
})

const getInitials = (client) => {
  if (!client) return 'C'
  const first = client.prenom?.[0] || ''
  const last = client.nom?.[0] || ''
  return (first + last).toUpperCase() || 'C'
}

const getStatutBadgeClass = (statut) => {
  switch (statut) {
    case 'VIP':
      return 'bg-yellow-400 text-yellow-900'
    case 'Actif':
      return 'bg-green-400 text-green-900'
    case 'Peu actif':
      return 'bg-orange-400 text-orange-900'
    case 'Inactif':
      return 'bg-red-400 text-red-900'
    case 'Nouveau':
      return 'bg-blue-400 text-blue-900'
    default:
      return 'bg-gray-400 text-gray-900'
  }
}

const formatCurrency = (amount) => {
  const num = parseFloat(amount) || 0
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num)
}

const formatDate = (dateStr) => {
  if (!dateStr) return '-'
  try {
    const date = new Date(dateStr)
    return new Intl.DateTimeFormat('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    }).format(date)
  } catch {
    return dateStr
  }
}

const showEditModal = ref(false)
const saving = ref(false)
const editingClient = ref(null)
const editForm = ref({
  idPersonne: null,
  idClient: null,
  matricule: '',
  nom: '',
  prenom: '',
  email: '',
  telephone: ''
})

const loadStats = async () => {
  loading.value = true
  try {
    const response = await clientService.getAllStats()
    clientsStats.value = response.data
  } catch (err) {
    handleError(err, 'Erreur lors du chargement des statistiques clients')
  } finally {
    loading.value = false
  }
}

const openEditModal = (client) => {
  editingClient.value = client
  editForm.value = {
    idPersonne: client.idPersonne,
    idClient: client.idClient,
    matricule: client.matricule,
    nom: client.nom,
    prenom: client.prenom,
    email: client.email,
    telephone: client.telephone
  }
  showEditModal.value = true
}

const closeEditModal = () => {
  showEditModal.value = false
  editingClient.value = null
}

const saveClient = async () => {
  saving.value = true
  try {
    // Update only the personne information (not the client entity itself)
    const response = await clientService.update({
      id: {
        idpersonne: editForm.value.idPersonne,
        idclient: editForm.value.idClient
      },
      matricule: editForm.value.matricule,
      personne: {
        id: editForm.value.idPersonne,
        nom: editForm.value.nom,
        prenom: editForm.value.prenom,
        email: editForm.value.email,
        telephone: editForm.value.telephone
      }
    })
    
    success('Client modifié avec succès')
    closeEditModal()
    loadStats()
  } catch (err) {
    handleError(err, 'Erreur lors de la modification du client')
  } finally {
    saving.value = false
  }
}

const deleteClient = async (client) => {
  const confirmed = await confirmDelete({
    message: `Êtes-vous sûr de vouloir supprimer le client ${client.prenom} ${client.nom} ?`,
    header: 'Supprimer le client'
  })
  
  if (!confirmed) return

  try {
    await clientService.delete(client.idPersonne)
    success('Client supprimé avec succès')
    loadStats()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression du client')
  }
}

onMounted(() => {
  loadStats()
})
</script>

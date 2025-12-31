<template>
  <DashboardLayout>
  <div class="space-y-6">
    <!-- Header -->
    <div class="flex items-center justify-between">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Gestion des Utilisateurs</h1>
        <p class="text-sm text-gray-600 mt-1">Comptes et informations personnelles</p>
      </div>
      <button
        @click="openCreateModal"
        class="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        <i class="pi pi-plus"></i>
        <span>Nouvel Utilisateur</span>
      </button>
    </div>

    <!-- Filters -->
    <div class="bg-white rounded-lg shadow p-4">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Rechercher par nom, email, identifiant..."
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <select
            v-model="filterRole"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tous les rôles</option>
            <option v-for="role in roles" :key="role.id" :value="role.id">{{ role.libelle }}</option>
          </select>
        </div>
        <div>
          <select
            v-model="filterEtat"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Tous les états</option>
            <option value="actif">Actif</option>
            <option value="inactif">Inactif</option>
          </select>
        </div>
      </div>
    </div>

    <!-- Table -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full">
          <thead class="bg-gray-50 border-b">
            <tr>
              <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Utilisateur</th>
              <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Email</th>
              <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Identifiant</th>
              <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Rôle</th>
              <th class="text-left py-3 px-4 text-xs font-semibold text-gray-600 uppercase">État</th>
              <th class="text-center py-3 px-4 text-xs font-semibold text-gray-600 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="compte in filteredComptes"
              :key="compte.id"
              class="border-b hover:bg-gray-50 transition"
            >
              <td class="py-3 px-4">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                    {{ getInitials(compte.personne) }}
                  </div>
                  <div>
                    <p class="text-sm font-medium text-gray-900">
                      {{ compte.personne?.prenom }} {{ compte.personne?.nom }}
                    </p>
                    <p class="text-xs text-gray-500">ID: {{ compte.id }}</p>
                  </div>
                </div>
              </td>
              <td class="py-3 px-4 text-sm text-gray-900">{{ compte.personne?.email || '-' }}</td>
              <td class="py-3 px-4 text-sm text-gray-900">{{ compte.identifiant }}</td>
              <td class="py-3 px-4">
                <span class="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
                  {{ compte.role?.libelle || 'Non défini' }}
                </span>
              </td>
              <td class="py-3 px-4">
                <span
                  :class="[
                    'px-2 py-1 text-xs font-medium rounded-full',
                    compte.etat === 'actif' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  ]"
                >
                  {{ compte.etat }}
                </span>
              </td>
              <td class="py-3 px-4">
                <div class="flex items-center justify-center gap-2">
                  <button
                    @click="openEditModal(compte)"
                    class="p-2 text-blue-600 hover:bg-blue-50 rounded transition"
                    title="Modifier"
                  >
                    <i class="pi pi-pencil"></i>
                  </button>
                  <button
                    @click="toggleEtat(compte)"
                    class="p-2 text-yellow-600 hover:bg-yellow-50 rounded transition"
                    :title="compte.etat === 'actif' ? 'Désactiver' : 'Activer'"
                  >
                    <i :class="compte.etat === 'actif' ? 'pi pi-ban' : 'pi pi-check-circle'"></i>
                  </button>
                  <button
                    @click="deleteCompte(compte.id)"
                    :disabled="isCurrentUser(compte)"
                    :class="[
                      'p-2 rounded transition',
                      isCurrentUser(compte)
                        ? 'text-gray-300 cursor-not-allowed'
                        : 'text-red-600 hover:bg-red-50'
                    ]"
                    :title="isCurrentUser(compte) ? 'Vous ne pouvez pas supprimer votre propre compte' : 'Supprimer'"
                  >
                    <i class="pi pi-trash"></i>
                  </button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Empty State -->
      <div v-if="filteredComptes.length === 0" class="py-12 text-center">
        <i class="pi pi-users text-4xl text-gray-300 mb-4"></i>
        <p class="text-gray-600">Aucun utilisateur trouvé</p>
      </div>
    </div>

    <!-- Modal Create/Edit -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeModal"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <!-- Modal Header -->
        <div class="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h3 class="text-xl font-bold text-gray-900">
            {{ editingCompte ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur' }}
          </h3>
          <button @click="closeModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <!-- Modal Body -->
        <form @submit.prevent="saveCompte" class="p-6">
          <!-- Section Informations Personnelles -->
          <div class="mb-6">
            <h4 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <i class="pi pi-user text-blue-600"></i>
              Informations Personnelles
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Nom *</label>
                <input
                  v-model="formData.nom"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Prénom *</label>
                <input
                  v-model="formData.prenom"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                <input
                  v-model="formData.email"
                  type="email"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Téléphone</label>
                <input
                  v-model="formData.telephone"
                  type="tel"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Date de naissance</label>
                <input
                  v-model="formData.datenaissance"
                  type="date"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Adresse</label>
                <input
                  v-model="formData.adresse"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          <!-- Section Compte d'accès -->
          <div class="mb-6 pt-6 border-t">
            <h4 class="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <i class="pi pi-lock text-blue-600"></i>
              Compte d'accès
            </h4>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Identifiant *</label>
                <input
                  v-model="formData.identifiant"
                  type="text"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  {{ editingCompte ? 'Nouveau mot de passe (laisser vide pour ne pas changer)' : 'Mot de passe *' }}
                </label>
                <input
                  v-model="formData.motdepasse"
                  :type="editingCompte ? 'password' : 'text'"
                  :required="!editingCompte"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  :placeholder="editingCompte ? '' : 'Mot de passe par défaut: passer123'"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Rôle *</label>
                <select
                  v-model="formData.roleId"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Sélectionner un rôle</option>
                  <option v-for="role in roles" :key="role.id" :value="role.id">
                    {{ role.libelle }}
                  </option>
                </select>
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">État *</label>
                <select
                  v-model="formData.etat"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="actif">Actif</option>
                  <option value="inactif">Inactif</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Modal Footer -->
          <div class="flex gap-3 justify-end pt-6 border-t">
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
import { useAuthStore } from '@/stores/auth'
import compteService from '@/services/system/compteService'
import personneService from '@/services/system/personneService'
import roleService from '@/services/system/roleService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, warn, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

const authStore = useAuthStore()
const comptes = ref([])
const roles = ref([])
const loading = ref(false)
const showModal = ref(false)
const editingCompte = ref(null)

const searchQuery = ref('')
const filterRole = ref('')
const filterEtat = ref('')

const formData = ref({
  nom: '',
  prenom: '',
  email: '',
  telephone: '',
  datenaissance: '',
  adresse: '',
  identifiant: '',
  motdepasse: '',
  roleId: '',
  etat: 'actif'
})

const filteredComptes = computed(() => {
  let filtered = comptes.value

  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    filtered = filtered.filter(c =>
      c.personne?.nom?.toLowerCase().includes(query) ||
      c.personne?.prenom?.toLowerCase().includes(query) ||
      c.personne?.email?.toLowerCase().includes(query) ||
      c.identifiant?.toLowerCase().includes(query)
    )
  }

  if (filterRole.value) {
    filtered = filtered.filter(c => c.role?.id === parseInt(filterRole.value))
  }

  if (filterEtat.value) {
    filtered = filtered.filter(c => c.etat === filterEtat.value)
  }

  return filtered
})

const getInitials = (personne) => {
  if (!personne) return 'U'
  const first = personne.prenom?.[0] || ''
  const last = personne.nom?.[0] || ''
  return (first + last).toUpperCase() || 'U'
}

const isCurrentUser = (compte) => {
  return compte.id === authStore.user?.id || compte.identifiant === authStore.user?.identifiant
}

const loadComptes = async () => {
  try {
    const response = await compteService.getAll()
    comptes.value = response.data
  } catch (err) {
    handleError(err, 'Erreur lors du chargement des comptes')
  }
}

const loadRoles = async () => {
  try {
    const response = await roleService.getAll()
    roles.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des rôles:', error)
  }
}

const openCreateModal = () => {
  editingCompte.value = null
  formData.value = {
    nom: '',
    prenom: '',
    email: '',
    telephone: '',
    datenaissance: '',
    adresse: '',
    identifiant: '',
    motdepasse: 'passer123',
    roleId: '',
    etat: 'actif'
  }
  showModal.value = true
}

const openEditModal = (compte) => {
  editingCompte.value = compte
  formData.value = {
    nom: compte.personne?.nom || '',
    prenom: compte.personne?.prenom || '',
    email: compte.personne?.email || '',
    telephone: compte.personne?.telephone || '',
    datenaissance: compte.personne?.datenaissance || '',
    adresse: compte.personne?.adresse || '',
    identifiant: compte.identifiant || '',
    motdepasse: '',
    roleId: compte.role?.id || '',
    etat: compte.etat || 'actif'
  }
  showModal.value = true
}

const closeModal = () => {
  showModal.value = false
  editingCompte.value = null
}

const saveCompte = async () => {
  loading.value = true
  try {
    let personne

    if (editingCompte.value) {
      // Mise à jour personne
      personne = await personneService.update(editingCompte.value.personne.id, {
        id: editingCompte.value.personne.id,
        nom: formData.value.nom,
        prenom: formData.value.prenom,
        email: formData.value.email,
        telephone: formData.value.telephone,
        datenaissance: formData.value.datenaissance || null,
        adresse: formData.value.adresse
      })

      // Mise à jour compte - envoyer SEULEMENT les IDs des relations
      const compteData = {
        id: editingCompte.value.id,
        personne: { id: editingCompte.value.personne.id },
        role: { id: formData.value.roleId },
        identifiant: formData.value.identifiant,
        etat: formData.value.etat,
        datecreation: editingCompte.value.datecreation || new Date().toISOString().split('T')[0]
      }

      // Ajouter le mot de passe seulement s'il est fourni
      if (formData.value.motdepasse) {
        compteData.motdepasse = formData.value.motdepasse
      }

      await compteService.update(editingCompte.value.id, compteData)
    } else {
      // Création personne
      personne = await personneService.create({
        nom: formData.value.nom,
        prenom: formData.value.prenom,
        email: formData.value.email,
        telephone: formData.value.telephone,
        datenaissance: formData.value.datenaissance || null,
        adresse: formData.value.adresse
      })

      // Création compte - envoyer l'objet personne complet pour la création
      await compteService.create({
        personne: personne.data,
        role: { id: formData.value.roleId },
        identifiant: formData.value.identifiant,
        motdepasse: formData.value.motdepasse,
        etat: formData.value.etat,
        datecreation: new Date().toISOString().split('T')[0]
      })
    }

    success(editingCompte.value ? 'Utilisateur modifié avec succès' : 'Utilisateur créé avec succès')
    closeModal()
    loadComptes()
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de l\'utilisateur')
  } finally {
    loading.value = false
  }
}

const toggleEtat = async (compte) => {
  const newEtat = compte.etat === 'actif' ? 'inactif' : 'actif'
  try {
    await compteService.update(compte.id, {
      id: compte.id,
      personne: { id: compte.personne.id },
      role: { id: compte.role.id },
      identifiant: compte.identifiant,
      etat: newEtat,
      datecreation: compte.datecreation || new Date().toISOString().split('T')[0]
    })
    success(`Compte ${newEtat === 'actif' ? 'activé' : 'désactivé'} avec succès`)
    loadComptes()
  } catch (err) {
    handleError(err, 'Erreur lors du changement d\'\u00e9tat')
  }
}

const deleteCompte = async (id) => {
  // Vérifier si c'est le compte actuel
  const compte = comptes.value.find(c => c.id === id)
  if (compte && isCurrentUser(compte)) {
    warn('Vous ne pouvez pas supprimer votre propre compte')
    return
  }

  const confirmed = await confirmDelete({
    message: 'Êtes-vous sûr de vouloir supprimer cet utilisateur ?',
    header: 'Supprimer l\'utilisateur'
  })
  
  if (!confirmed) return

  try {
    await compteService.delete(id)
    success('Utilisateur supprimé avec succès')
    loadComptes()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de l\'utilisateur')
  }
}

onMounted(() => {
  loadComptes()
  loadRoles()
})
</script>

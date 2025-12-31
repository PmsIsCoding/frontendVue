<template>
  <DashboardLayout>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h1 class="text-2xl font-bold text-gray-900">Gestion de la Sécurité</h1>
      <p class="text-sm text-gray-600 mt-1">Rôles et permissions</p>
    </div>

    <!-- Layout: Roles + Permissions + Liste Permissions -->
    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Roles Section -->
      <div class="bg-white rounded-lg shadow">
        <!-- Roles Header -->
        <div class="border-b px-4 py-3 flex items-center justify-between">
          <h3 class="font-semibold text-gray-900">Rôles</h3>
          <button
            @click="openRoleModal()"
            class="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition"
            title="Ajouter un rôle"
          >
            <i class="pi pi-plus"></i>
          </button>
        </div>

        <!-- Roles List -->
        <div class="divide-y max-h-[calc(100vh-280px)] overflow-y-auto">
          <div
            v-for="role in roles"
            :key="role.id"
            @click="selectRole(role)"
            :class="[
              'px-4 py-3 cursor-pointer transition',
              selectedRole?.id === role.id
                ? 'bg-blue-50 border-l-4 border-blue-600'
                : 'hover:bg-gray-50'
            ]"
          >
            <div class="flex items-center justify-between">
              <div class="flex-1">
                <p class="font-medium text-gray-900">{{ role.libelle }}</p>
                <p class="text-xs text-gray-500 mt-1">
                  {{ role.permissions?.length || 0 }} permission(s)
                </p>
              </div>
              <div class="flex items-center gap-1">
                <button
                  @click.stop="openRoleModal(role)"
                  class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                  title="Modifier"
                >
                  <i class="pi pi-pencil text-sm"></i>
                </button>
                <button
                  @click.stop="deleteRole(role.id)"
                  class="p-1.5 text-red-600 hover:bg-red-100 rounded transition"
                  title="Supprimer"
                >
                  <i class="pi pi-trash text-sm"></i>
                </button>
              </div>
            </div>
          </div>

          <div v-if="roles.length === 0" class="py-12 text-center text-gray-500">
            <i class="pi pi-shield text-3xl mb-2"></i>
            <p class="text-sm">Aucun rôle</p>
          </div>
        </div>
      </div>

      <!-- Permissions Section -->
      <div class="lg:col-span-2 bg-white rounded-lg shadow">
        <!-- Permissions Header -->
        <div class="border-b px-4 py-3 flex items-center justify-between">
          <div class="flex-1">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-semibold text-gray-900">Permissions</h3>
                <p v-if="selectedRole" class="text-xs text-gray-600 mt-1">
                  Rôle: {{ selectedRole.libelle }}
                </p>
              </div>
              <button
                @click="openPermissionModal()"
                class="px-3 py-1.5 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition"
                title="Créer une permission"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouvelle Permission
              </button>
            </div>
          </div>
          <div class="ml-4">
            <button
              v-if="!editingPermissions"
              @click="startEditPermissions"
              :disabled="!selectedRole"
              class="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <i class="pi pi-pencil mr-1"></i>
              Modifier
            </button>
            <div v-else class="flex gap-2">
              <button
                @click="toggleAllPermissions"
                class="px-3 py-1.5 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition"
                title="Tout cocher/décocher"
              >
                <i class="pi pi-check-square mr-1"></i>
                Tout
              </button>
              <button
                @click="savePermissions"
                :disabled="loadingPermissions"
                class="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition disabled:opacity-50"
              >
                <i class="pi pi-check mr-1"></i>
                Enregistrer
              </button>
              <button
                @click="cancelEditPermissions"
                class="px-3 py-1.5 bg-gray-200 text-gray-800 text-sm rounded-lg hover:bg-gray-300 transition"
              >
                Annuler
              </button>
            </div>
          </div>
        </div>

        <!-- Permissions Content -->
        <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
          <div v-if="!selectedRole" class="py-16 text-center text-gray-500">
            <i class="pi pi-arrow-left text-4xl mb-4"></i>
            <p>Sélectionnez un rôle pour voir ses permissions</p>
          </div>

          <div v-else-if="allPermissions.length === 0" class="py-16 text-center text-gray-500">
            <i class="pi pi-lock text-4xl mb-4"></i>
            <p>Aucune permission disponible</p>
          </div>

          <div v-else class="space-y-2">
            <div
              v-for="permission in allPermissions"
              :key="permission.id"
              class="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition"
            >
              <div class="flex items-center gap-3">
                <input
                  v-if="editingPermissions"
                  type="checkbox"
                  :checked="isPermissionSelected(permission.id)"
                  @change="togglePermission(permission.id)"
                  class="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <i
                  v-else
                  :class="[
                    'pi text-lg',
                    isPermissionSelected(permission.id) ? 'pi-check-circle text-green-600' : 'pi-circle text-gray-300'
                  ]"
                ></i>
                <div>
                  <p class="font-medium text-gray-900">{{ permission.libelle }}</p>
                  <p class="text-xs text-gray-500">{{ permission.description }}</p>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-xs text-gray-400 font-mono mr-2">{{ permission.code }}</span>
                <button
                  v-if="!editingPermissions"
                  @click="openPermissionModal(permission)"
                  class="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition"
                  title="Modifier"
                >
                  <i class="pi pi-pencil text-sm"></i>
                </button>
                <button
                  v-if="!editingPermissions"
                  @click="deletePermission(permission.id)"
                  class="p-1.5 text-red-600 hover:bg-red-50 rounded transition"
                  title="Supprimer"
                >
                  <i class="pi pi-trash text-sm"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Liste de toutes les Permissions -->
      <div class="bg-white rounded-lg shadow">
        <div class="border-b px-4 py-3 flex items-center justify-between">
          <h3 class="font-semibold text-gray-900">Toutes les Permissions</h3>
          <span class="text-xs text-gray-500">{{ allPermissions.length }}</span>
        </div>
        <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
          <div v-if="allPermissions.length === 0" class="py-12 text-center text-gray-500">
            <i class="pi pi-lock text-3xl mb-2"></i>
            <p class="text-sm">Aucune permission</p>
          </div>
          <div v-else class="space-y-2">
            <div
              v-for="permission in allPermissions"
              :key="permission.id"
              class="p-3 border rounded-lg hover:bg-gray-50 transition"
            >
              <div class="flex items-center justify-between mb-1">
                <p class="font-medium text-sm text-gray-900">{{ permission.libelle }}</p>
                <span class="text-xs bg-gray-100 px-2 py-0.5 rounded">ID: {{ permission.id }}</span>
              </div>
              <p class="text-xs text-gray-500">{{ permission.description || 'Pas de description' }}</p>
              <p class="text-xs text-gray-400 font-mono mt-1">{{ permission.code }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Role Modal -->
    <div
      v-if="showRoleModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeRoleModal"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div class="border-b px-6 py-4 flex items-center justify-between">
          <h3 class="text-xl font-bold text-gray-900">
            {{ editingRole ? 'Modifier le rôle' : 'Nouveau rôle' }}
          </h3>
          <button @click="closeRoleModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <form @submit.prevent="saveRole" class="p-6">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Libellé *</label>
              <input
                v-model="roleFormData.libelle"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Administrateur, Manager, etc."
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                v-model="roleFormData.description"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Description du rôle..."
              ></textarea>
            </div>
          </div>

          <div class="flex gap-3 justify-end mt-6 pt-6 border-t">
            <button
              type="button"
              @click="closeRoleModal"
              class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="loadingRole"
              class="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
            >
              <i class="pi pi-save mr-2"></i>
              {{ loadingRole ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal Création Permission -->
    <div
      v-if="showPermissionModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closePermissionModal"
    >
      <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div class="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between rounded-t-xl">
          <h3 class="text-xl font-bold text-gray-900">
            {{ editingPermission ? 'Modifier la permission' : 'Nouvelle permission' }}
          </h3>
          <button @click="closePermissionModal" class="text-gray-400 hover:text-gray-600">
            <i class="pi pi-times text-xl"></i>
          </button>
        </div>

        <form @submit.prevent="savePermission" class="p-6">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Libellé *</label>
              <input
                v-model="permissionFormData.libelle"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Gérer les utilisateurs"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Code *</label>
              <input
                v-model="permissionFormData.code"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono"
                placeholder="Ex: MANAGE_USERS"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                v-model="permissionFormData.description"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Description de la permission..."
              ></textarea>
            </div>
          </div>

          <div class="flex gap-3 justify-end mt-6 pt-6 border-t">
            <button
              type="button"
              @click="closePermissionModal"
              class="px-6 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              :disabled="loadingPermission"
              class="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
            >
              <i class="pi pi-save mr-2"></i>
              {{ loadingPermission ? (editingPermission ? 'Modification...' : 'Création...') : 'Enregistrer' }}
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
import roleService from '@/services/system/roleService'
import permissionService from '@/services/system/permissionService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const { success, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

const roles = ref([])
const allPermissions = ref([])
const selectedRole = ref(null)
const editingPermissions = ref(false)
const loadingPermissions = ref(false)
const selectedPermissionIds = ref([])
const originalPermissionIds = ref([])

const showRoleModal = ref(false)
const editingRole = ref(null)
const loadingRole = ref(false)
const roleFormData = ref({
  libelle: '',
  description: ''
})

const showPermissionModal = ref(false)
const loadingPermission = ref(false)
const permissionFormData = ref({
  libelle: '',
  code: '',
  description: ''
})

// Computed pour vérifier si toutes les permissions sont cochées
const allPermissionsSelected = computed(() => {
  return allPermissions.value.length > 0 && 
         selectedPermissionIds.value.length === allPermissions.value.length
})

const loadRoles = async () => {
  try {
    const response = await roleService.getAll()
    roles.value = response.data
  } catch (err) {
    handleError(err, 'Erreur lors du chargement des rôles')
  }
}

const loadAllPermissions = async () => {
  try {
    const response = await permissionService.getAll()
    allPermissions.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des permissions:', error)
  }
}

const selectRole = async (role) => {
  selectedRole.value = role
  editingPermissions.value = false
  
  // Charger les permissions du rôle
  try {
    const response = await permissionService.getByRole(role.id)
    selectedPermissionIds.value = response.data.map(p => p.id)
    originalPermissionIds.value = [...selectedPermissionIds.value]
  } catch (error) {
    console.error('Erreur lors du chargement des permissions du rôle:', error)
    selectedPermissionIds.value = []
    originalPermissionIds.value = []
  }
}

const isPermissionSelected = (permissionId) => {
  return selectedPermissionIds.value.includes(permissionId)
}

const startEditPermissions = () => {
  editingPermissions.value = true
  originalPermissionIds.value = [...selectedPermissionIds.value]
}

const cancelEditPermissions = () => {
  editingPermissions.value = false
  selectedPermissionIds.value = [...originalPermissionIds.value]
}

const togglePermission = (permissionId) => {
  const index = selectedPermissionIds.value.indexOf(permissionId)
  if (index > -1) {
    selectedPermissionIds.value.splice(index, 1)
  } else {
    selectedPermissionIds.value.push(permissionId)
  }
}

const savePermissions = async () => {
  loadingPermissions.value = true
  try {
    // Permissions à ajouter
    const toAdd = selectedPermissionIds.value.filter(
      id => !originalPermissionIds.value.includes(id)
    )
    
    // Permissions à retirer
    const toRemove = originalPermissionIds.value.filter(
      id => !selectedPermissionIds.value.includes(id)
    )

    // Ajouter les nouvelles permissions
    for (const permissionId of toAdd) {
      await permissionService.addToRole(permissionId, selectedRole.value.id)
    }

    // Retirer les permissions
    for (const permissionId of toRemove) {
      await permissionService.removeFromRole(permissionId, selectedRole.value.id)
    }

    success('Permissions mises à jour avec succès')
    editingPermissions.value = false
    originalPermissionIds.value = [...selectedPermissionIds.value]
    
    // Recharger les rôles pour mettre à jour le compteur
    await loadRoles()
    if (selectedRole.value) {
      const updatedRole = roles.value.find(r => r.id === selectedRole.value.id)
      if (updatedRole) selectedRole.value = updatedRole
    }
  } catch (err) {
    handleError(err, 'Erreur lors de la mise à jour des permissions')
  } finally {
    loadingPermissions.value = false
  }
}

const openRoleModal = (role = null) => {
  editingRole.value = role
  roleFormData.value = {
    libelle: role?.libelle || '',
    description: role?.description || ''
  }
  showRoleModal.value = true
}

const closeRoleModal = () => {
  showRoleModal.value = false
  editingRole.value = null
}

const saveRole = async () => {
  loadingRole.value = true
  try {
    if (editingRole.value) {
      await roleService.update(editingRole.value.id, {
        id: editingRole.value.id,
        ...roleFormData.value
      })
      success('Rôle modifié avec succès')
    } else {
      await roleService.create(roleFormData.value)
      success('Rôle créé avec succès')
    }
    closeRoleModal()
    await loadRoles()
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde du rôle')
  } finally {
    loadingRole.value = false
  }
}

const deleteRole = async (id) => {
  const confirmed = await confirmDelete({
    message: 'Êtes-vous sûr de vouloir supprimer ce rôle ?',
    header: 'Supprimer le rôle'
  })
  
  if (!confirmed) return

  try {
    await roleService.delete(id)
    success('Rôle supprimé avec succès')
    if (selectedRole.value?.id === id) {
      selectedRole.value = null
      selectedPermissionIds.value = []
      originalPermissionIds.value = []
    }
    await loadRoles()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression du rôle')
  }
}

// Fonctions pour gérer les permissions
const editingPermission = ref(null)

const openPermissionModal = (permission = null) => {
  editingPermission.value = permission
  permissionFormData.value = {
    libelle: permission?.libelle || '',
    code: permission?.code || '',
    description: permission?.description || ''
  }
  showPermissionModal.value = true
}

const closePermissionModal = () => {
  showPermissionModal.value = false
  editingPermission.value = null
}

const savePermission = async () => {
  loadingPermission.value = true
  try {
    if (editingPermission.value) {
      await permissionService.update(editingPermission.value.id, {
        id: editingPermission.value.id,
        ...permissionFormData.value
      })
      success('Permission modifiée avec succès')
    } else {
      await permissionService.create(permissionFormData.value)
      success('Permission créée avec succès')
    }
    closePermissionModal()
    await loadAllPermissions()
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde de la permission')
  } finally {
    loadingPermission.value = false
  }
}

const deletePermission = async (id) => {
  const confirmed = await confirmDelete({
    message: 'Êtes-vous sûr de vouloir supprimer cette permission ?',
    header: 'Supprimer la permission'
  })
  
  if (!confirmed) return

  try {
    await permissionService.delete(id)
    success('Permission supprimée avec succès')
    await loadAllPermissions()
    // Recharger les rôles pour mettre à jour les permissions
    await loadRoles()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression de la permission')
  }
}

const toggleAllPermissions = () => {
  if (allPermissionsSelected.value) {
    // Tout décocher
    selectedPermissionIds.value = []
  } else {
    // Tout cocher
    selectedPermissionIds.value = allPermissions.value.map(p => p.id)
  }
}

onMounted(() => {
  loadRoles()
  loadAllPermissions()
})
</script>

import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import authService from '@/services/authService'

export const useAuthStore = defineStore('auth', () => {
  // State
  const token = ref(localStorage.getItem('authToken') || null)
  const user = ref(JSON.parse(localStorage.getItem('user') || 'null'))
  const permissions = ref(JSON.parse(localStorage.getItem('permissions') || '[]'))
  const caisseSession = ref(JSON.parse(localStorage.getItem('caisseSession') || 'null'))
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const isAuthenticated = computed(() => !!token.value)
  const userRole = computed(() => user.value?.role || null)
  const userName = computed(() => user.value?.nom || '')
  const userEmail = computed(() => user.value?.email || '')

  // Actions
  async function login(credentials) {
    loading.value = true
    error.value = null

    try {
      const response = await authService.login(credentials)
      
      // Stocker les données
      token.value = response.token
      user.value = response.user
      permissions.value = response.permissions
      caisseSession.value = response.caisseSession || null
      
      // Sauvegarder dans localStorage
      localStorage.setItem('authToken', response.token)
      localStorage.setItem('user', JSON.stringify(response.user))
      localStorage.setItem('permissions', JSON.stringify(response.permissions))
      if (response.caisseSession) {
        localStorage.setItem('caisseSession', JSON.stringify(response.caisseSession))
      } else {
        localStorage.removeItem('caisseSession')
      }
      
      return response
    } catch (err) {
      error.value = err.message || 'Erreur lors de la connexion'
      throw err
    } finally {
      loading.value = false
    }
  }

  function logout() {
    // Clear state
    token.value = null
    user.value = null
    permissions.value = []
    caisseSession.value = null
    error.value = null
    
    // Clear localStorage
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    localStorage.removeItem('permissions')
    localStorage.removeItem('caisseSession')
  }

  function hasPermission(permission) {
    if (!permissions.value || permissions.value.length === 0) {
      return false
    }
    
    // Si l'utilisateur a la permission ALL
    if (permissions.value.includes('ALL')) {
      return true
    }
    
    // Vérifier la permission spécifique
    return permissions.value.includes(permission)
  }

  function hasRole(role) {
    return userRole.value === role
  }

  function hasAnyRole(roles) {
    return roles.includes(userRole.value)
  }

  return {
    // State
    token,
    user,
    permissions,
    caisseSession,
    loading,
    error,
    // Getters
    isAuthenticated,
    userRole,
    userName,
    userEmail,
    // Actions
    login,
    logout,
    hasPermission,
    hasRole,
    hasAnyRole
  }
})

import axios from '@/utils/axios'

const API_URL = '/auth'

const authService = {
  /**
   * Connexion utilisateur
   * @param {Object} credentials - {identifiant, motdepasse}
   * @returns {Promise}
   */
  async login(credentials) {
    try {
      console.log('[AuthService] Tentative de connexion pour:', credentials.identifiant)
      
      const response = await axios.post(`${API_URL}/login`, {
        identifiant: credentials.identifiant,
        motdepasse: credentials.motdepasse
      })

      console.log('[AuthService] Connexion réussie:', response.data)

      return {
        token: response.data.token,
        user: {
          id: response.data.compteId,
          identifiant: response.data.identifiant,
          nom: response.data.nomComplet,
          email: response.data.email,
          role: response.data.role,
          roleId: response.data.roleId,
          personneId: response.data.personneId
        },
        permissions: response.data.permissions || [],
        caisseSession: response.data.caisseSession || null
      }
    } catch (error) {
      console.error('[AuthService] Erreur de connexion:', error)
      
      if (error.response?.data?.error) {
        throw new Error(error.response.data.error)
      } else if (error.message) {
        throw new Error(error.message)
      }
      throw new Error('Erreur de connexion au serveur')
    }
  },

  /**
   * Déconnexion utilisateur
   * @returns {Promise}
   */
  async logout() {
    try {
      await axios.post(`${API_URL}/logout`)
    } catch (error) {
      console.error('Erreur lors de la déconnexion:', error)
    }
  },

  /**
   * Valider le token
   * @param {string} token
   * @returns {Promise}
   */
  async validateToken(token) {
    try {
      const response = await axios.post(`${API_URL}/validate`, { token })
      return response.data.valid
    } catch (error) {
      return false
    }
  },

  /**
   * Récupérer les informations de l'utilisateur connecté
   * @param {string} token
   * @returns {Promise}
   */
  async getCurrentUser(token) {
    try {
      const response = await axios.get(`${API_URL}/me`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      
      return {
        user: {
          id: response.data.compteId,
          identifiant: response.data.identifiant,
          nom: response.data.nomComplet,
          email: response.data.email,
          role: response.data.role,
          roleId: response.data.roleId,
          personneId: response.data.personneId
        },
        permissions: response.data.permissions
      }
    } catch (error) {
      throw new Error('Session expirée')
    }
  }
}

export default authService

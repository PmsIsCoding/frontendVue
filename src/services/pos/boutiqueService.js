import axios from '@/utils/axios'

export default {
  /**
   * Récupère toutes les boutiques
   */
  getAll() {
    return axios.get('/pos/boutiques')
  },

  /**
   * Récupère une boutique par ID
   * @param {Number} id - ID de la boutique
   */
  getById(id) {
    return axios.get(`/pos/boutiques/${id}`)
  },

  /**
   * Crée une nouvelle boutique
   * @param {Object} boutique - Données de la boutique
   */
  create(boutique) {
    return axios.post('/pos/boutiques', boutique)
  },

  /**
   * Met à jour une boutique
   * @param {Number} id - ID de la boutique
   * @param {Object} boutique - Données de la boutique
   */
  update(id, boutique) {
    return axios.put(`/pos/boutiques/${id}`, boutique)
  },

  /**
   * Supprime une boutique
   * @param {Number} id - ID de la boutique
   */
  delete(id) {
    return axios.delete(`/pos/boutiques/${id}`)
  }
}

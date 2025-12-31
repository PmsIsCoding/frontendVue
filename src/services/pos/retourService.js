import axios from '@/utils/axios'

export default {
  /**
   * Récupère tous les retours
   */
  getAll() {
    return axios.get('/pos/retours')
  },

  /**
   * Récupère un retour par ID
   * @param {Number} id - ID du retour
   */
  getById(id) {
    return axios.get(`/pos/retours/${id}`)
  },

  /**
   * Crée un nouveau retour
   * @param {Object} retour - Données du retour
   */
  create(retour) {
    return axios.post('/pos/retours', retour)
  },

  /**
   * Met à jour un retour
   * @param {Number} id - ID du retour
   * @param {Object} retour - Données du retour
   */
  update(id, retour) {
    return axios.put(`/pos/retours/${id}`, retour)
  },

  /**
   * Supprime un retour
   * @param {Number} id - ID du retour
   */
  delete(id) {
    return axios.delete(`/pos/retours/${id}`)
  },

  /**
   * Accepter un retour
   * @param {Number} id - ID du retour
   * @param {Object} data - Action à appliquer
   */
  accepter(id, data) {
    return axios.post(`/pos/retours/${id}/accepter`, data)
  },

  /**
   * Refuser un retour
   * @param {Number} id - ID du retour
   * @param {String} motif - Motif du refus
   */
  refuser(id, motif) {
    return axios.post(`/pos/retours/${id}/refuser`, { motif })
  }
}

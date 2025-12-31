import axios from '@/utils/axios'

export default {
  /**
   * Récupère toutes les ventes
   */
  getAll() {
    return axios.get('/pos/ventes')
  },

  /**
   * Récupère une vente par ID
   * @param {Number} id - ID de la vente
   */
  getById(id) {
    return axios.get(`/pos/ventes/${id}`)
  },

  /**
   * Crée une nouvelle vente
   * @param {Object} vente - Données de la vente
   */
  create(vente) {
    return axios.post('/pos/ventes', vente)
  },

  /**
   * Met à jour une vente
   * @param {Number} id - ID de la vente
   * @param {Object} vente - Données de la vente
   */
  update(id, vente) {
    return axios.put(`/pos/ventes/${id}`, vente)
  },

  /**
   * Supprime une vente
   * @param {Number} id - ID de la vente
   */
  delete(id) {
    return axios.delete(`/pos/ventes/${id}`)
  },

  /**
   * Récupère les détails d'une vente
   * @param {Number} venteId - ID de la vente
   */
  getDetails(venteId) {
    return axios.get(`/pos/ventes/${venteId}/details`)
  },

  /**
   * Ajoute un article à une vente
   * @param {Number} venteId - ID de la vente
   * @param {Object} detail - Détail à ajouter
   */
  addDetail(venteId, detail) {
    return axios.post(`/pos/ventes/${venteId}/details`, detail)
  },

  /**
   * Valider une vente
   * @param {Number} id - ID de la vente
   */
  valider(id) {
    return axios.post(`/pos/ventes/${id}/valider`)
  },

  /**
   * Annuler une vente
   * @param {Number} id - ID de la vente
   */
  annuler(id) {
    return axios.post(`/pos/ventes/${id}/annuler`)
  }
}

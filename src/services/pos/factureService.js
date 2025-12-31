import axios from '@/utils/axios'

export default {
  /**
   * Récupère toutes les factures
   */
  getAll() {
    return axios.get('/pos/factures')
  },

  /**
   * Récupère une facture par ID
   * @param {Number} id - ID de la facture
   */
  getById(id) {
    return axios.get(`/pos/factures/${id}`)
  },

  /**
   * Récupère la facture d'une vente
   * @param {Number} venteId - ID de la vente
   */
  getByVente(venteId) {
    return axios.get(`/pos/factures/vente/${venteId}`)
  },

  /**
   * Génère une facture pour une vente
   * @param {Number} venteId - ID de la vente
   */
  generer(venteId) {
    return axios.post(`/pos/factures/generer/${venteId}`)
  },

  /**
   * Télécharge une facture en PDF
   * @param {Number} id - ID de la facture
   */
  downloadPDF(id) {
    return axios.get(`/pos/factures/${id}/pdf`, {
      responseType: 'blob'
    })
  },

  /**
   * Récupère les paiements d'une facture
   * @param {Number} factureId - ID de la facture
   */
  getPaiements(factureId) {
    return axios.get(`/pos/factures/${factureId}/paiements`)
  },

  /**
   * Ajoute un paiement à une facture
   * @param {Number} factureId - ID de la facture
   * @param {Object} paiement - Données du paiement
   */
  addPaiement(factureId, paiement) {
    return axios.post(`/pos/factures/${factureId}/paiements`, paiement)
  }
}

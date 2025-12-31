import axios from '@/utils/axios'

/**
 * Service dédié aux opérations du Point de Vente
 */
export default {
  /**
   * Récupère les articles disponibles pour la vente
   */
  getArticlesDisponibles() {
    return axios.get('/pos/caisse/articles')
  },

  /**
   * Enregistre une vente complète
   * @param {Object} venteData - Données de la vente
   * @param {Number} venteData.idClient - ID du client (optionnel)
   * @param {Number} venteData.idConnexion - ID de la connexion caissier
   * @param {Number} venteData.idCaisse - ID de la caisse
   * @param {Number} venteData.montantTotal - Montant total
   * @param {String} venteData.modePaiement - Mode de paiement
   * @param {Array} venteData.details - Liste des articles
   */
  enregistrerVente(venteData) {
    return axios.post('/pos/caisse/vente', venteData)
  }
}

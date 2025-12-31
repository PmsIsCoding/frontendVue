import axios from '@/utils/axios'

export default {
  /**
   * Récupère toutes les caisses
   */
  getAll() {
    return axios.get('/pos/caisses')
  },

  /**
   * Récupère une caisse par ID
   * @param {Number} id - ID de la caisse
   */
  getById(id) {
    return axios.get(`/pos/caisses/${id}`)
  },

  /**
   * Crée une nouvelle caisse
   * @param {Object} caisse - Données de la caisse
   */
  create(caisse) {
    return axios.post('/pos/caisses', caisse)
  },

  /**
   * Met à jour une caisse
   * @param {Number} id - ID de la caisse
   * @param {Object} caisse - Données de la caisse
   */
  update(id, caisse) {
    return axios.put(`/pos/caisses/${id}`, caisse)
  },

  /**
   * Supprime une caisse
   * @param {Number} id - ID de la caisse
   */
  delete(id) {
    return axios.delete(`/pos/caisses/${id}`)
  },

  /**
   * Ouvrir une caisse
   * @param {Object} data - Données d'ouverture (idcaisse, montantinitial)
   */
  ouvrir(data) {
    return axios.post('/pos/caisses/ouvrir', data)
  },

  /**
   * Fermer une caisse
   * @param {Number} sessionId - ID de la session (AssoCompteCaisse)
   * @param {Object} data - Données de fermeture (montantfinal)
   */
  fermer(sessionId, data) {
    return axios.post(`/pos/caisses/fermer/${sessionId}`, data)
  },

  /**
   * Récupère la session active pour un utilisateur
   */
  getSessionActive() {
    return axios.get('/pos/caisses/session-active')
  },

  /**
   * Récupère l'historique des sessions
   */
  getHistoriqueSessions() {
    return axios.get('/pos/caisses/sessions')
  }
}

import api from '@/utils/axios'

const BASE_PATH = '/pos/asso-compte-caisses'

export default {
  /**
   * Récupère toutes les affectations compte-caisse
   */
  async getAll() {
    const response = await api.get(BASE_PATH)
    return response.data
  },

  /**
   * Récupère une affectation spécifique par clé composite
   */
  async getById(idConnexion, idCaisse) {
    const response = await api.get(`${BASE_PATH}/${idConnexion}/${idCaisse}`)
    return response.data
  },

  /**
   * Crée une nouvelle affectation
   */
  async create(affectation) {
    const response = await api.post(BASE_PATH, affectation)
    return response.data
  },

  /**
   * Met à jour une affectation existante
   */
  async update(idConnexion, idCaisse, affectation) {
    const response = await api.put(`${BASE_PATH}/${idConnexion}/${idCaisse}`, affectation)
    return response.data
  },

  /**
   * Supprime une affectation
   */
  async delete(idConnexion, idCaisse) {
    await api.delete(`${BASE_PATH}/${idConnexion}/${idCaisse}`)
  },

  /**
   * Compte le nombre d'affectations
   */
  async count() {
    const response = await api.get(`${BASE_PATH}/count`)
    return response.data
  }
}

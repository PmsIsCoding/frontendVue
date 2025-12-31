import apiClient from '@/utils/axios'

const BASE_URL = '/system/comptes'

export default {
  getAll() {
    return apiClient.get(BASE_URL)
  },

  getById(id) {
    return apiClient.get(`${BASE_URL}/${id}`)
  },

  getByIdentifiant(identifiant) {
    return apiClient.get(`${BASE_URL}/identifiant/${identifiant}`)
  },

  getByRole(roleLibelle) {
    return apiClient.get(`${BASE_URL}/role/${roleLibelle}`)
  },

  create(compte) {
    return apiClient.post(BASE_URL, compte)
  },

  update(id, compte) {
    return apiClient.put(`${BASE_URL}/${id}`, compte)
  },

  delete(id) {
    return apiClient.delete(`${BASE_URL}/${id}`)
  }
}

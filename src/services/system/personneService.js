import apiClient from '@/utils/axios'

const BASE_URL = '/system/personnes'

export default {
  getAll() {
    return apiClient.get(BASE_URL)
  },

  getById(id) {
    return apiClient.get(`${BASE_URL}/${id}`)
  },

  getByEmail(email) {
    return apiClient.get(`${BASE_URL}/email/${email}`)
  },

  create(personne) {
    return apiClient.post(BASE_URL, personne)
  },

  update(id, personne) {
    return apiClient.put(`${BASE_URL}/${id}`, personne)
  },

  delete(id) {
    return apiClient.delete(`${BASE_URL}/${id}`)
  }
}

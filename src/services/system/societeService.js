import apiClient from '@/utils/axios'

const BASE_URL = '/system/societes'

export default {
  getAll() {
    return apiClient.get(BASE_URL)
  },

  getById(id) {
    return apiClient.get(`${BASE_URL}/${id}`)
  },

  create(societe) {
    return apiClient.post(BASE_URL, societe)
  },

  update(id, societe) {
    return apiClient.put(`${BASE_URL}/${id}`, societe)
  },

  delete(id) {
    return apiClient.delete(`${BASE_URL}/${id}`)
  }
}

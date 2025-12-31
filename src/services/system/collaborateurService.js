import apiClient from '@/utils/axios'

const BASE_URL = '/system/collaborateurs'

export default {
  getAll() {
    return apiClient.get(BASE_URL)
  },

  getById(id) {
    return apiClient.get(`${BASE_URL}/${id}`)
  },

  create(collaborateur) {
    return apiClient.post(BASE_URL, collaborateur)
  },

  update(collaborateur) {
    return apiClient.put(BASE_URL, collaborateur)
  },

  delete(id) {
    return apiClient.delete(`${BASE_URL}/${id}`)
  }
}

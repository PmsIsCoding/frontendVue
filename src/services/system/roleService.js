import apiClient from '@/utils/axios'

const BASE_URL = '/system/roles'

export default {
  getAll() {
    return apiClient.get(BASE_URL)
  },

  getById(id) {
    return apiClient.get(`${BASE_URL}/${id}`)
  },

  create(role) {
    return apiClient.post(BASE_URL, role)
  },

  update(id, role) {
    return apiClient.put(`${BASE_URL}/${id}`, role)
  },

  delete(id) {
    return apiClient.delete(`${BASE_URL}/${id}`)
  }
}

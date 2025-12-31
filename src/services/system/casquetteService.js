import apiClient from '@/utils/axios'

const BASE_URL = '/system/casquettes'

export default {
  getAll() {
    return apiClient.get(BASE_URL)
  },

  getById(id) {
    return apiClient.get(`${BASE_URL}/${id}`)
  },

  create(casquette) {
    return apiClient.post(BASE_URL, casquette)
  },

  update(casquette) {
    return apiClient.put(BASE_URL, casquette)
  },

  delete(id) {
    return apiClient.delete(`${BASE_URL}/${id}`)
  }
}

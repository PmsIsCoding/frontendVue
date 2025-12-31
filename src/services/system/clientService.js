import apiClient from '@/utils/axios'

const BASE_URL = '/system/clients'

export default {
  getAll() {
    return apiClient.get(BASE_URL)
  },

  getAllStats() {
    return apiClient.get(`${BASE_URL}/stats`)
  },

  getClientStats(idPersonne, idClient) {
    return apiClient.get(`${BASE_URL}/stats/${idPersonne}/${idClient}`)
  },

  getById(id) {
    return apiClient.get(`${BASE_URL}/${id}`)
  },

  create(client) {
    return apiClient.post(BASE_URL, client)
  },

  update(client) {
    return apiClient.put(BASE_URL, client)
  },

  delete(id) {
    return apiClient.delete(`${BASE_URL}/${id}`)
  }
}

import apiClient from '@/utils/axios'

const BASE_URL = '/system/permissions'

export default {
  getAll() {
    return apiClient.get(BASE_URL)
  },

  getById(id) {
    return apiClient.get(`${BASE_URL}/${id}`)
  },

  getByRole(roleId) {
    return apiClient.get(`${BASE_URL}/role/${roleId}`)
  },

  create(permission) {
    return apiClient.post(BASE_URL, permission)
  },

  update(id, permission) {
    return apiClient.put(`${BASE_URL}/${id}`, permission)
  },

  delete(id) {
    return apiClient.delete(`${BASE_URL}/${id}`)
  },

  addToRole(permissionId, roleId) {
    return apiClient.put(`${BASE_URL}/${permissionId}/addToRole/${roleId}`)
  },

  removeFromRole(permissionId, roleId) {
    return apiClient.put(`${BASE_URL}/${permissionId}/removeFromRole/${roleId}`)
  }
}

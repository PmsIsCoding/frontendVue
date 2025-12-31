import axios from '@/utils/axios'

const typeVarieteService = {
  getAll() {
    return axios.get('/inventory/type-varietes')
  },

  getById(id) {
    return axios.get(`/inventory/type-varietes/${id}`)
  },

  create(data) {
    return axios.post('/inventory/type-varietes', data)
  },

  update(id, data) {
    return axios.put(`/inventory/type-varietes/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/type-varietes/${id}`)
  }
}

export default typeVarieteService

import axios from '@/utils/axios'

const familleService = {
  getAll() {
    return axios.get('/inventory/familles')
  },

  getById(id) {
    return axios.get(`/inventory/familles/${id}`)
  },

  getByCatalogue(catalogueId) {
    return axios.get(`/inventory/familles/catalogue/${catalogueId}`)
  },

  create(data) {
    return axios.post('/inventory/familles', data)
  },

  update(id, data) {
    return axios.put(`/inventory/familles/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/familles/${id}`)
  }
}

export default familleService

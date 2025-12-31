import axios from '@/utils/axios'

const catalogueService = {
  getAll() {
    return axios.get('/inventory/catalogues')
  },

  getById(id) {
    return axios.get(`/inventory/catalogues/${id}`)
  },

  create(data) {
    return axios.post('/inventory/catalogues', data)
  },

  update(id, data) {
    return axios.put(`/inventory/catalogues/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/catalogues/${id}`)
  }
}

export default catalogueService

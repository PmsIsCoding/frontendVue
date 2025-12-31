import axios from '@/utils/axios'

const stockService = {
  getAll() {
    return axios.get('/inventory/stocks')
  },

  getById(id) {
    return axios.get(`/inventory/stocks/${id}`)
  },

  getByBoutique(boutiqueId) {
    return axios.get(`/inventory/stocks/boutique/${boutiqueId}`)
  },

  create(data) {
    return axios.post('/inventory/stocks', data)
  },

  update(id, data) {
    return axios.put(`/inventory/stocks/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/stocks/${id}`)
  }
}

export default stockService

import axios from '@/utils/axios'

const promotionService = {
  getAll() {
    return axios.get('/inventory/promotions')
  },

  getById(id) {
    return axios.get(`/inventory/promotions/${id}`)
  },

  create(data) {
    return axios.post('/inventory/promotions', data)
  },

  update(id, data) {
    return axios.put(`/inventory/promotions/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/promotions/${id}`)
  }
}

export default promotionService

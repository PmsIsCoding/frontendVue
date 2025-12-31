import axios from '@/utils/axios'

const produitService = {
  getAll() {
    return axios.get('/inventory/produits')
  },

  getById(id) {
    return axios.get(`/inventory/produits/${id}`)
  },

  getByFamille(familleId) {
    return axios.get(`/inventory/produits/famille/${familleId}`)
  },

  create(data) {
    return axios.post('/inventory/produits', data)
  },

  update(id, data) {
    return axios.put(`/inventory/produits/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/produits/${id}`)
  }
}

export default produitService

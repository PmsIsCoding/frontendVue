import axios from '@/utils/axios'

const articleService = {
  getAll() {
    return axios.get('/inventory/articles')
  },

  getById(id) {
    return axios.get(`/inventory/articles/${id}`)
  },

  getByLot(lotId) {
    return axios.get(`/inventory/articles/lot/${lotId}`)
  },

  getByProduit(produitId) {
    return axios.get(`/inventory/articles/produit/${produitId}`)
  },

  create(data) {
    return axios.post('/inventory/articles', data)
  },

  update(id, data) {
    return axios.put(`/inventory/articles/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/articles/${id}`)
  }
}

export default articleService

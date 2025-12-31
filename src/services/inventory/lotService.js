import axios from '@/utils/axios'

const lotService = {
  getAll() {
    return axios.get('/inventory/lots')
  },

  getById(id) {
    return axios.get(`/inventory/lots/${id}`)
  },

  getByStock(stockId) {
    return axios.get(`/inventory/lots/stock/${stockId}`)
  },

  getByProduit(produitId) {
    return axios.get(`/inventory/lots/produit/${produitId}`)
  },

  getByArticle(articleId) {
    return axios.get(`/inventory/lots/article/${articleId}`)
  },

  create(data) {
    return axios.post('/inventory/lots', data)
  },

  update(id, data) {
    return axios.put(`/inventory/lots/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/lots/${id}`)
  }
}

export default lotService

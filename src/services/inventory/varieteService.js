import axios from '@/utils/axios'

const varieteService = {
  getAll() {
    return axios.get('/inventory/varietes')
  },

  getById(id) {
    return axios.get(`/inventory/varietes/${id}`)
  },

  getByArticle(articleId) {
    return axios.get(`/inventory/varietes/article/${articleId}`)
  },

  create(data) {
    return axios.post('/inventory/varietes', data)
  },

  update(id, data) {
    return axios.put(`/inventory/varietes/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/varietes/${id}`)
  }
}

export default varieteService

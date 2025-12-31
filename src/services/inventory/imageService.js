import axios from '@/utils/axios'

const imageService = {
  getAll() {
    return axios.get('/inventory/images')
  },

  getById(id) {
    return axios.get(`/inventory/images/${id}`)
  },

  getByArticle(articleId) {
    return axios.get(`/inventory/images/article/${articleId}`)
  },

  upload(articleId, formData) {
    return axios.post(`/inventory/images/upload/${articleId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  create(data) {
    return axios.post('/inventory/images', data)
  },

  update(id, data) {
    return axios.put(`/inventory/images/${id}`, data)
  },

  delete(id) {
    return axios.delete(`/inventory/images/${id}`)
  }
}

export default imageService

import axios from '@/utils/axios'

export default {
  /**
   * Enregistre le chemin d'une image en base de données
   * L'image est déjà stockée localement dans public/uploads/articles/
   * @param {Number} articleId - ID de l'article
   * @param {String} path - Chemin de l'image (ex: /uploads/articles/article_1_uuid.jpg)
   */
  async savePath(articleId, path) {
    return axios.post('/inventory/images', {
      article: { id: articleId },
      path: path
    })
  },

  /**
   * Upload une image localement et enregistre le chemin en base
   * @param {Number} articleId - ID de l'article  
   * @param {File} file - Fichier image à uploader
   * @returns {Promise} - Retourne le chemin de l'image
   */
  async uploadAndSave(articleId, file) {
    // Générer un nom de fichier unique
    const extension = file.name.substring(file.name.lastIndexOf('.'))
    const uniqueFileName = `article_${articleId}_${Date.now()}${extension}`
    const path = `/uploads/articles/${uniqueFileName}`
    
    // Lire le fichier et le stocker via l'API backend qui va le sauvegarder
    const formData = new FormData()
    formData.append('file', file)
    
    const response = await axios.post(`/inventory/images/upload/${articleId}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
    
    return response
  },

  /**
   * Récupère toutes les images d'un article
   * @param {Number} articleId - ID de l'article
   */
  getByArticle(articleId) {
    return axios.get(`/inventory/images/article/${articleId}`)
  },

  /**
   * Récupère toutes les images
   */
  getAll() {
    return axios.get('/inventory/images')
  },

  /**
   * Supprime une image
   * @param {Number} imageId - ID de l'image
   */
  delete(imageId) {
    return axios.delete(`/inventory/images/${imageId}`)
  },

  /**
   * Construit l'URL complète d'une image
   * @param {String} filename - Nom du fichier image (ex: article_1_uuid.jpg)
   */
  getImageUrl(filename) {
    if (!filename) return null
    
    // Si c'est déjà une URL complète, la retourner telle quelle
    if (filename.startsWith('http')) return filename
    
    // Construire l'URL via l'API backend /api/inventory/images/serve/{filename}
    const baseURL = (axios.defaults.baseURL || 'http://localhost:8080/backendEJB/api')
    
    // Si le filename contient encore un chemin (ancien format), extraire juste le nom du fichier
    const cleanFilename = filename.includes('/') ? filename.split('/').pop() : filename
    
    return `${baseURL}/inventory/images/serve/${cleanFilename}`
  }
}

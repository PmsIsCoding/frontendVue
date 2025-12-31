import axios from 'axios'
import router from '@/router'

// Configuration de base
const axiosInstance = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 10000 // Timeout de 10 secondes
})

// Intercepteur de requête
axiosInstance.interceptors.request.use(
  (config) => {
    // Ajouter le token à chaque requête
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    
    // Log pour debug
    console.log(`[API Request] ${config.method?.toUpperCase()} ${config.url}`)
    
    return config
  },
  (error) => {
    console.error('[API Request Error]', error)
    return Promise.reject(error)
  }
)

// Intercepteur de réponse
axiosInstance.interceptors.response.use(
  (response) => {
    // Log pour debug
    console.log(`[API Response] ${response.status} ${response.config.url}`)
    return response
  },
  (error) => {
    console.error('[API Response Error]', error)
    
    if (error.response) {
      // Le serveur a répondu avec un code d'erreur
      console.error(`Status: ${error.response.status}`, error.response.data)
      
      switch (error.response.status) {
        case 401:
          // Token expiré ou invalide
          console.warn('Authentification expirée, redirection vers login')
          localStorage.clear()
          if (router.currentRoute.value.name !== 'Login') {
            router.push({ name: 'Login' })
          }
          break
        case 403:
          // Accès interdit
          console.error('Accès interdit à cette ressource')
          break
        case 404:
          console.error('Ressource introuvable')
          break
        case 500:
          console.error('Erreur serveur interne')
          break
      }
    } else if (error.request) {
      // La requête a été envoyée mais pas de réponse
      console.error('Pas de réponse du serveur:', error.request)
    } else {
      // Erreur lors de la configuration de la requête
      console.error('Erreur de configuration:', error.message)
    }
    
    return Promise.reject(error)
  }
)

export default axiosInstance

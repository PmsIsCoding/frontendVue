import api from '@/utils/axios'

const BASE_URL = '/inventory/produits'

/**
 * Service pour gérer la relation M:N entre Produit et TypeVariete (Variétés)
 * Utilise les endpoints du ProduitController
 */
export default {
  /**
   * Récupérer les types de variétés d'un produit
   * GET /api/produits/{id}/type-varietes
   */
  getByProduitId(produitId) {
    return api.get(`${BASE_URL}/${produitId}/type-varietes`)
  },

  /**
   * Récupérer un produit avec ses types de variétés
   * GET /api/produits/{id}/with-types
   */
  getProduitWithTypes(produitId) {
    return api.get(`${BASE_URL}/${produitId}/with-types`)
  },

  /**
   * Ajouter un type de variété à un produit
   * POST /api/produits/{id}/type-varietes/{typeId}
   */
  addTypeToProduit(produitId, typeVarieteId) {
    return api.post(`${BASE_URL}/${produitId}/type-varietes/${typeVarieteId}`)
  },

  /**
   * Retirer un type de variété d'un produit
   * DELETE /api/produits/{id}/type-varietes/{typeId}
   */
  removeTypeFromProduit(produitId, typeVarieteId) {
    return api.delete(`${BASE_URL}/${produitId}/type-varietes/${typeVarieteId}`)
  },

  /**
   * Définir tous les types de variétés d'un produit (remplace les existants)
   * PUT /api/produits/{id}/type-varietes
   * Body: [1, 2, 3] (array d'IDs de TypeVariete)
   */
  assignTypesToProduit(produitId, typeVarieteIds) {
    return api.put(`${BASE_URL}/${produitId}/type-varietes`, typeVarieteIds)
  }
}

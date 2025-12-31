/**
 * Parse les erreurs de contraintes de base de données et les transforme en messages lisibles
 */
export function parseConstraintError(error) {
  const errorData = {
    message: 'Une erreur est survenue lors de la suppression',
    dependencies: [],
    technical: null
  }

  // Extraire le message d'erreur
  const errorMsg = error.response?.data?.message || error.message || ''
  errorData.technical = errorMsg

  // Détecter les erreurs de contrainte de clé étrangère
  if (errorMsg.includes('constraint') || errorMsg.includes('foreign key') || 
      errorMsg.includes('violates') || errorMsg.includes('referenced')) {
    
    errorData.message = 'Cet élément ne peut pas être supprimé car d\'autres éléments y font référence.'

    // Parser les dépendances selon le type d'entité
    if (errorMsg.includes('catalogue') || errorMsg.includes('idcatalogue')) {
      errorData.dependencies.push({
        type: 'Familles',
        name: 'Des familles sont rattachées à ce catalogue',
        info: 'Veuillez d\'abord supprimer ou réaffecter les familles dépendantes'
      })
    }
    
    if (errorMsg.includes('famille') || errorMsg.includes('idfamille')) {
      errorData.dependencies.push({
        type: 'Produits',
        name: 'Des produits sont rattachés à cette famille',
        info: 'Veuillez d\'abord supprimer ou réaffecter les produits dépendants'
      })
    }
    
    if (errorMsg.includes('produit') || errorMsg.includes('idproduit')) {
      errorData.dependencies.push({
        type: 'Lots',
        name: 'Des lots utilisent ce produit',
        info: 'Veuillez d\'abord supprimer les lots qui référencent ce produit'
      })
    }
    
    if (errorMsg.includes('stock') || errorMsg.includes('idstock')) {
      errorData.dependencies.push({
        type: 'Lots',
        name: 'Des lots sont associés à ce stock',
        info: 'Veuillez d\'abord supprimer les lots de ce stock'
      })
    }
    
    if (errorMsg.includes('lot') || errorMsg.includes('idlot')) {
      errorData.dependencies.push({
        type: 'Articles',
        name: 'Des articles sont rattachés à ce lot',
        info: 'Veuillez d\'abord supprimer les articles de ce lot'
      })
    }
    
    if (errorMsg.includes('article') || errorMsg.includes('idarticle')) {
      errorData.dependencies.push({
        type: 'Variétés',
        name: 'Des variétés sont rattachées à cet article',
        info: 'Veuillez d\'abord supprimer les variétés de cet article'
      })
    }
    
    if (errorMsg.includes('typevariete') || errorMsg.includes('idtypevariete')) {
      errorData.dependencies.push({
        type: 'Variétés',
        name: 'Des variétés utilisent ce type',
        info: 'Veuillez d\'abord supprimer les variétés qui utilisent ce type'
      })
    }
    
    if (errorMsg.includes('promotion') || errorMsg.includes('idpromotion')) {
      errorData.dependencies.push({
        type: 'Articles',
        name: 'Des articles utilisent cette promotion',
        info: 'Veuillez d\'abord retirer la promotion des articles concernés'
      })
    }

    // Si aucune dépendance spécifique n'a été détectée
    if (errorData.dependencies.length === 0) {
      errorData.dependencies.push({
        type: 'Éléments liés',
        name: 'D\'autres éléments dans la base de données',
        info: 'Consultez les détails techniques pour plus d\'informations'
      })
    }
  } else if (error.response?.status === 404) {
    errorData.message = 'L\'élément n\'existe pas ou a déjà été supprimé'
  } else if (error.response?.status === 403) {
    errorData.message = 'Vous n\'avez pas les permissions nécessaires pour supprimer cet élément'
  } else if (error.response?.status === 500) {
    errorData.message = 'Une erreur serveur est survenue lors de la suppression'
  }

  return errorData
}

/**
 * Formats a constraint error for the ErrorModal component
 */
export function formatErrorForModal(error) {
  const parsed = parseConstraintError(error)
  
  return {
    errorMessage: parsed.message,
    dependencies: parsed.dependencies,
    technicalDetails: parsed.technical
  }
}

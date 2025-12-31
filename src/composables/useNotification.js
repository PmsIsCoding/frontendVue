import { useToast } from 'primevue/usetoast'

/**
 * Composable pour afficher des notifications Toast
 */
export function useNotification() {
  const toast = useToast()

  /**
   * Afficher un message de succès
   */
  const success = (message, title = 'Succès') => {
    toast.add({
      severity: 'success',
      summary: title,
      detail: message,
      life: 4000
    })
  }

  /**
   * Afficher un message d'erreur
   */
  const error = (message, title = 'Erreur') => {
    toast.add({
      severity: 'error',
      summary: title,
      detail: message,
      life: 6000
    })
  }

  /**
   * Afficher un message d'avertissement
   */
  const warn = (message, title = 'Attention') => {
    toast.add({
      severity: 'warn',
      summary: title,
      detail: message,
      life: 5000
    })
  }

  /**
   * Afficher un message d'information
   */
  const info = (message, title = 'Information') => {
    toast.add({
      severity: 'info',
      summary: title,
      detail: message,
      life: 4000
    })
  }

  /**
   * Extraire et afficher un message d'erreur depuis une exception Axios
   */
  const handleError = (err, defaultMessage = 'Une erreur est survenue') => {
    const message = err.response?.data?.error 
      || err.response?.data?.message 
      || err.message 
      || defaultMessage
    error(message)
    console.error('Error:', err)
  }

  return {
    success,
    error,
    warn,
    info,
    handleError
  }
}

import { useConfirm } from 'primevue/useconfirm'

/**
 * Composable pour afficher des dialogues de confirmation
 */
export function useConfirmDialog() {
  const confirm = useConfirm()

  /**
   * Demander confirmation avant suppression
   */
  const confirmDelete = (options = {}) => {
    return new Promise((resolve) => {
      confirm.require({
        message: options.message || 'Êtes-vous sûr de vouloir supprimer cet élément ?',
        header: options.header || 'Confirmation de suppression',
        icon: 'pi pi-exclamation-triangle',
        rejectClass: 'p-button-secondary p-button-outlined',
        acceptClass: 'p-button-danger',
        rejectLabel: options.rejectLabel || 'Annuler',
        acceptLabel: options.acceptLabel || 'Supprimer',
        accept: () => resolve(true),
        reject: () => resolve(false)
      })
    })
  }

  /**
   * Demander confirmation pour une action
   */
  const confirmAction = (options = {}) => {
    return new Promise((resolve) => {
      confirm.require({
        message: options.message || 'Êtes-vous sûr de vouloir continuer ?',
        header: options.header || 'Confirmation',
        icon: options.icon || 'pi pi-question-circle',
        rejectClass: 'p-button-secondary p-button-outlined',
        acceptClass: options.acceptClass || 'p-button-primary',
        rejectLabel: options.rejectLabel || 'Non',
        acceptLabel: options.acceptLabel || 'Oui',
        accept: () => resolve(true),
        reject: () => resolve(false)
      })
    })
  }

  /**
   * Demander confirmation pour une action dangereuse
   */
  const confirmDanger = (options = {}) => {
    return new Promise((resolve) => {
      confirm.require({
        message: options.message || 'Cette action est irréversible. Voulez-vous continuer ?',
        header: options.header || 'Action dangereuse',
        icon: 'pi pi-exclamation-triangle',
        rejectClass: 'p-button-secondary p-button-outlined',
        acceptClass: 'p-button-danger',
        rejectLabel: options.rejectLabel || 'Annuler',
        acceptLabel: options.acceptLabel || 'Confirmer',
        accept: () => resolve(true),
        reject: () => resolve(false)
      })
    })
  }

  return {
    confirmDelete,
    confirmAction,
    confirmDanger
  }
}

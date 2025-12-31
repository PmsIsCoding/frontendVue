<template>
  <div class="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-200 p-6 hover:shadow-2xl transition-shadow duration-300">
    <div class="flex items-center justify-between mb-6">
      <div>
        <h2 class="text-xl font-bold text-gray-900 flex items-center">
          <span class="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 text-white font-bold mr-3 shadow-md">3</span>
          Article & Variétés
        </h2>
        <p class="text-sm text-gray-600 mt-1 ml-13">Créez l'article avec ses caractéristiques (2 étapes)</p>
      </div>
    </div>

    <div v-if="!lotId" class="p-6 bg-indigo-50 border-2 border-indigo-200 rounded-lg text-center">
      <i class="pi pi-info-circle text-4xl text-indigo-400 mb-3"></i>
      <p class="text-indigo-700">Veuillez d'abord sélectionner un lot dans la section précédente</p>
    </div>

    <div v-else>
      <!-- Affichage du produit sélectionné -->
      <div v-if="selectedLot" class="mb-6 p-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-white shadow-lg">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-xs opacity-90 mb-1">Produit sélectionné</p>
            <h3 class="text-2xl font-bold">{{ selectedLot.produit?.designation || 'N/A' }}</h3>
            <p class="text-sm opacity-90 mt-1">{{ selectedLot.libelle }} • {{ formatCurrency(selectedLot.produit?.prixunitair) }}</p>
          </div>
          <div class="text-right">
            <p class="text-xs opacity-90">Lot</p>
            <p class="text-lg font-semibold">{{ selectedLot.codeqr || 'N/A' }}</p>
          </div>
        </div>
      </div>
      <!-- ÉTAPE 1: Sélection des TypeVariétés -->
      <div v-if="step === 1" class="space-y-6">
        <div class="bg-indigo-50 p-4 rounded-lg">
          <h3 class="font-semibold text-indigo-900 mb-2">Étape 1/2 : Sélectionnez les caractéristiques</h3>
          <p class="text-sm text-indigo-700">Choisissez les types de variétés pour cet article (couleur, taille, etc.)</p>
        </div>

        <!-- Liste des TypeVariétés -->
        <div class="border rounded-lg p-4 max-h-96 overflow-y-auto">
          <div v-if="typeVarietes.length === 0" class="text-center py-8 text-gray-500">
            <i class="pi pi-inbox text-3xl mb-2"></i>
            <p>Aucun type de variété disponible</p>
            <p class="text-xs mt-1">Créez-en un ci-dessous</p>
          </div>

          <div v-else class="space-y-2">
            <label
              v-for="type in typeVarietes"
              :key="type.id"
              class="flex items-center p-3 border rounded-lg hover:bg-gray-50 cursor-pointer transition"
            >
              <input
                type="checkbox"
                :value="type.id"
                v-model="selectedTypeVarietes"
                class="mr-3 w-5 h-5"
              />
              <div class="flex-1">
                <span class="font-medium text-gray-900">{{ type.label }}</span>
                <span class="ml-2 text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded">
                  {{ type.typevaleur }}
                </span>
              </div>
            </label>
          </div>
        </div>

        <!-- Créer un nouveau TypeVariété -->
        <div>
          <button
            type="button"
            @click="showNewTypeVariete = !showNewTypeVariete"
            class="w-full px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-purple-400 hover:text-purple-600 transition"
          >
            <i class="pi pi-plus mr-2"></i>
            {{ showNewTypeVariete ? 'Annuler' : 'Créer un nouveau type de variété' }}
          </button>

          <div v-if="showNewTypeVariete" class="mt-3 p-4 bg-purple-50 rounded-lg border-2 border-purple-200">
            <h4 class="font-semibold text-purple-900 mb-3">Nouveau Type de Variété</h4>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <input
                  v-model="newTypeVariete.label"
                  type="text"
                  placeholder="Libellé (ex: Couleur, Taille, RAM) *"
                  class="w-full px-3 py-2 border rounded-lg"
                />
              </div>
              <div>
                <select
                  v-model="newTypeVariete.typevaleur"
                  class="w-full px-3 py-2 border rounded-lg"
                >
                  <option value="">-- Type de valeur --</option>
                  <option value="texte">Texte</option>
                  <option value="nombre">Nombre</option>
                  <option value="liste">Liste</option>
                  <option value="booleen">Booléen</option>
                </select>
              </div>
            </div>
            <button
              type="button"
              @click="createTypeVariete"
              :disabled="!newTypeVariete.label || !newTypeVariete.typevaleur || loading"
              class="mt-3 w-full px-4 py-2 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg hover:from-purple-700 hover:to-purple-800 shadow-sm hover:shadow-md disabled:opacity-50 transition-all duration-200 font-medium"
            >
              <i class="pi pi-check mr-1"></i>
              Créer et ajouter
            </button>
          </div>
        </div>

        <button
          type="button"
          @click="goToStep2"
          :disabled="selectedTypeVarietes.length === 0"
          class="w-full px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed font-medium"
        >
          Suivant: Détails de l'article
          <i class="pi pi-arrow-right ml-2"></i>
        </button>
      </div>

      <!-- ÉTAPE 2: Détails de l'article et valeurs des variétés -->
      <div v-if="step === 2" class="space-y-6">
        <div class="bg-indigo-50 p-4 rounded-lg flex items-center justify-between">
          <div>
            <h3 class="font-semibold text-indigo-900 mb-1">Étape 2/2 : Détails et valeurs</h3>
            <p class="text-sm text-indigo-700">{{ selectedTypeVarietes.length }} variété(s) sélectionnée(s)</p>
          </div>
          <button
            type="button"
            @click="step = 1"
            class="px-4 py-2 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:border-indigo-500 hover:text-indigo-600 hover:bg-indigo-50 transition-all duration-200"
          >
            <i class="pi pi-arrow-left mr-1"></i>
            Retour
          </button>
        </div>

        <!-- Informations de base -->
        <div class="border rounded-lg p-4 bg-gray-50">
          <h4 class="font-semibold text-gray-900 mb-4">Informations de base</h4>
          <div class="grid grid-cols-2 gap-4">
            <div class="col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-1">Lot *</label>
              <input
                type="text"
                :value="getLotName(lotId)"
                disabled
                class="w-full px-3 py-2 bg-gray-100 border rounded-lg text-gray-700"
              />
            </div>

            <div class="col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-1">Promotion (optionnel)</label>
              <select
                v-model="articleForm.promotionId"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option value="">Aucune promotion</option>
                <option v-for="promo in promotions" :key="promo.id" :value="promo.id">
                  {{ promo.titrepromotion }} (-{{ promo.pourcentagereduction }}%)
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Prix de vente (FCFA) *</label>
              <input
                v-model.number="articleForm.prixvente"
                type="number"
                step="0.01"
                required
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Ex: 550000"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Prix d'achat (FCFA) *</label>
              <input
                v-model.number="articleForm.prixachat"
                type="number"
                step="0.01"
                required
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Ex: 450000"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Quantité initiale *</label>
              <input
                v-model.number="articleForm.quantiteinitial"
                type="number"
                required
                min="1"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Ex: 50"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">TVA (%) *</label>
              <input
                v-model.number="articleForm.tva"
                type="number"
                step="0.01"
                required
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
                placeholder="Ex: 18"
              />
            </div>

            <div class="col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-1">Date d'expiration (optionnel)</label>
              <input
                v-model="articleForm.dateexpiration"
                type="date"
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        <!-- Upload d'images -->
        <div class="border rounded-lg p-4 bg-blue-50">
          <h4 class="font-semibold text-blue-900 mb-4">
            <i class="pi pi-images mr-2"></i>
            Images de l'article (optionnel)
          </h4>
          
          <div class="mb-4">
            <label class="flex items-center justify-center w-full px-4 py-8 border-2 border-dashed border-blue-300 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-blue-100 transition-all duration-200">
              <div class="text-center">
                <i class="pi pi-cloud-upload text-4xl text-blue-500 mb-2"></i>
                <p class="text-sm text-blue-700 font-medium">Cliquez pour ajouter des images</p>
                <p class="text-xs text-blue-600 mt-1">JPG, PNG ou GIF (Max. 5MB par image)</p>
              </div>
              <input
                type="file"
                multiple
                accept="image/*"
                @change="handleImageUpload"
                class="hidden"
              />
            </label>
          </div>

          <!-- Aperçu des images -->
          <div v-if="selectedImages.length > 0" class="grid grid-cols-3 gap-4">
            <div
              v-for="(image, index) in selectedImages"
              :key="index"
              class="relative group"
            >
              <img
                :src="image.preview"
                :alt="'Image ' + (index + 1)"
                class="w-full h-32 object-cover rounded-lg border-2 border-gray-300"
              />
              <button
                type="button"
                @click="removeImage(index)"
                class="absolute top-2 right-2 p-1.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-red-600"
                title="Supprimer"
              >
                <i class="pi pi-times text-xs"></i>
              </button>
              <div class="absolute bottom-2 left-2 px-2 py-1 bg-black bg-opacity-70 text-white text-xs rounded">
                {{ formatFileSize(image.file.size) }}
              </div>
            </div>
          </div>
          
          <p v-if="selectedImages.length > 0" class="text-sm text-blue-700 mt-3">
            {{ selectedImages.length }} image(s) sélectionnée(s)
          </p>
        </div>

        <!-- Valeurs des variétés -->
        <div class="border rounded-lg p-4 bg-purple-50">
          <h4 class="font-semibold text-purple-900 mb-4">
            <i class="pi pi-tags mr-2"></i>
            Valeurs des variétés
          </h4>
          <div class="grid grid-cols-2 gap-4">
            <div
              v-for="typeId in selectedTypeVarietes"
              :key="typeId"
            >
              <label class="block text-sm font-medium text-gray-700 mb-1">
                {{ getTypeVarieteLabel(typeId) }} *
                <span class="text-xs text-gray-500 ml-1">({{ getTypeVarieteType(typeId) }})</span>
              </label>
              <input
                v-model="articleForm.varietes[typeId]"
                :type="getTypeVarieteInputType(typeId)"
                required
                class="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-purple-500"
                :placeholder="getTypeVarietePlaceholder(typeId)"
              />
            </div>
          </div>
        </div>

        <div class="flex gap-3">
          <button
            type="button"
            @click="step = 1"
            class="flex-1 px-4 py-3 border rounded-lg hover:bg-gray-50"
          >
            <i class="pi pi-arrow-left mr-2"></i>
            Retour
          </button>
          <button
            type="button"
            @click="createArticle"
            :disabled="!isFormValid || loading"
            class="flex-1 px-6 py-3 bg-gradient-to-r from-indigo-600 to-indigo-700 text-white rounded-lg hover:from-indigo-700 hover:to-indigo-800 shadow-md hover:shadow-lg disabled:opacity-50 transition-all duration-200 font-medium"
          >
            <i class="pi pi-check mr-2"></i>
            {{ loading ? 'Création en cours...' : 'Créer l\'article complet' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import articleService from '@/services/inventory/articleService'
import varieteService from '@/services/inventory/varieteService'
import typeVarieteService from '@/services/inventory/typeVarieteService'
import imageService from '@/services/inventory/imageService'
import { useNotification } from '@/composables/useNotification'

const { success, warn, handleError } = useNotification()

const props = defineProps({
  lotId: [String, Number],
  lots: Array,
  promotions: Array,
  typeVarietes: Array
})

const emit = defineEmits(['success', 'reload'])

const loading = ref(false)
const step = ref(1)

const selectedTypeVarietes = ref([])
const showNewTypeVariete = ref(false)
const newTypeVariete = ref({ label: '', typevaleur: '' })
const selectedImages = ref([])

const articleForm = ref({
  promotionId: '',
  prixvente: 0,
  prixachat: 0,
  quantiteinitial: 1,
  tva: 18,
  dateexpiration: '',
  varietes: {}
})

const selectedLot = computed(() => {
  return props.lots?.find(l => l.id == props.lotId)
})

const isFormValid = computed(() => {
  return articleForm.value.prixvente > 0 &&
    articleForm.value.prixachat > 0 &&
    articleForm.value.quantiteinitial > 0 &&
    selectedTypeVarietes.value.every(typeId => articleForm.value.varietes[typeId])
})

const getLotName = (lotId) => {
  const lot = props.lots.find(l => l.id == lotId)
  return lot ? `${lot.libelle} - ${lot.produit?.designation}` : 'N/A'
}

const getTypeVarieteLabel = (typeId) => {
  const type = props.typeVarietes.find(t => t.id === typeId)
  return type?.label || 'N/A'
}

const getTypeVarieteType = (typeId) => {
  const type = props.typeVarietes.find(t => t.id === typeId)
  return type?.typevaleur || 'texte'
}

const getTypeVarieteInputType = (typeId) => {
  const typeValeur = getTypeVarieteType(typeId)
  switch (typeValeur) {
    case 'nombre': return 'number'
    case 'booleen': return 'checkbox'
    default: return 'text'
  }
}

const getTypeVarietePlaceholder = (typeId) => {
  const type = getTypeVarieteType(typeId)
  switch (type) {
    case 'texte': return 'Ex: Bleu, Rouge...'
    case 'nombre': return 'Ex: 128, 256...'
    case 'liste': return 'Ex: Option1, Option2...'
    case 'booleen': return 'Oui/Non'
    default: return `Valeur de ${getTypeVarieteLabel(typeId)}`
  }
}

const formatCurrency = (amount) => {
  if (!amount) return '0 FCFA'
  return new Intl.NumberFormat('fr-FR').format(amount) + ' FCFA'
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
}

const handleImageUpload = (event) => {
  const files = Array.from(event.target.files)
  const maxSize = 5 * 1024 * 1024 // 5MB
  
  files.forEach(file => {
    if (file.size > maxSize) {
      warn(`L'image ${file.name} dépasse la taille maximale de 5MB`)
      return
    }
    
    if (!file.type.startsWith('image/')) {
      warn(`Le fichier ${file.name} n'est pas une image valide`)
      return
    }
    
    const reader = new FileReader()
    reader.onload = (e) => {
      selectedImages.value.push({
        file: file,
        preview: e.target.result,
        name: file.name
      })
    }
    reader.readAsDataURL(file)
  })
  
  // Reset input
  event.target.value = ''
}

const removeImage = (index) => {
  selectedImages.value.splice(index, 1)
}

const goToStep2 = () => {
  step.value = 2
}

const createTypeVariete = async () => {
  try {
    loading.value = true
    
    const payload = {
      label: newTypeVariete.value.label.trim(),
      typevaleur: newTypeVariete.value.typevaleur.trim()
    }
    
    console.log('=== CRÉATION TYPE VARIÉTÉ ===')
    console.log('Payload envoyé:', JSON.stringify(payload, null, 2))
    
    const response = await typeVarieteService.create(payload)
    
    console.log('Réponse reçue:', response.data)
    
    selectedTypeVarietes.value.push(response.data.id)
    newTypeVariete.value = { label: '', typevaleur: '' }
    showNewTypeVariete.value = false
    
    await emit('reload')
    success('Type de variété créé avec succès')
  } catch (error) {
    console.error('=== ERREUR CRÉATION TYPE VARIÉTÉ ===')
    console.error('Error object:', error)
    console.error('Response status:', error.response?.status)
    console.error('Response data:', error.response?.data)
    console.error('Response headers:', error.response?.headers)
    
    handleError(error, 'Erreur lors de la création du type de variété')
  } finally {
    loading.value = false
  }
}

const createArticle = async () => {
  try {
    loading.value = true
    
    // 1. Créer l'article
    const articleData = {
      lot: { id: props.lotId },
      promotion: articleForm.value.promotionId ? { id: articleForm.value.promotionId } : null,
      prixvente: articleForm.value.prixvente,
      prixachat: articleForm.value.prixachat,
      quantiteinitial: articleForm.value.quantiteinitial,
      quantitedisponible: articleForm.value.quantiteinitial,
      tva: articleForm.value.tva,
      dateexpiration: articleForm.value.dateexpiration || null
    }
    
    const articleResponse = await articleService.create(articleData)
    const newArticleId = articleResponse.data.id
    
    // 2. Créer toutes les variétés en parallèle
    const varietePromises = selectedTypeVarietes.value.map(typeId => {
      return varieteService.create({
        article: { id: newArticleId },
        typeVariete: { id: typeId },
        valeur: String(articleForm.value.varietes[typeId] || '')
      })
    })
    
    await Promise.all(varietePromises)
    
    // 3. Uploader les images si présentes
    if (selectedImages.value.length > 0) {
      for (const imageData of selectedImages.value) {
        const formData = new FormData()
        formData.append('file', imageData.file)
        formData.append('articleId', newArticleId)
        
        try {
          await imageService.upload(newArticleId, formData)
        } catch (imgError) {
          console.error('Erreur upload image:', imgError)
          // Continue même en cas d'erreur d'upload d'image
        }
      }
    }
    
    // Réinitialiser le formulaire
    selectedTypeVarietes.value = []
    selectedImages.value = []
    articleForm.value = {
      promotionId: '',
      prixvente: 0,
      prixachat: 0,
      quantiteinitial: 1,
      tva: 18,
      dateexpiration: '',
      varietes: {}
    }
    step.value = 1
    
    emit('success', {
      article: articleResponse.data,
      varietesCount: selectedTypeVarietes.value.length,
      imagesCount: selectedImages.value.length
    })
    
  } catch (error) {
    handleError(error, 'Erreur lors de la création de l\'article')
    loading.value = false
  }
}

watch(() => props.lotId, (newVal) => {
  if (!newVal) {
    step.value = 1
    selectedTypeVarietes.value = []
    articleForm.value = {
      promotionId: '',
      prixvente: 0,
      prixachat: 0,
      quantiteinitial: 1,
      tva: 18,
      varietes: {}
    }
  }
})
</script>

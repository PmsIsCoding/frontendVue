<template>
  <DashboardLayout>
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-900">Statistiques des Retours</h1>
      <p class="text-gray-600 mt-1">Analyse des retours et qualité des produits</p>
    </div>

      <!-- Filtres de période -->
      <div class="bg-white rounded-lg shadow-md p-4 mb-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Date début</label>
            <input
              v-model="filters.dateDebut"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Date fin</label>
            <input
              v-model="filters.dateFin"
              type="date"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            >
          </div>
          <div class="flex items-end">
            <button
              @click="chargerStatistiques"
              class="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              <i class="pi pi-refresh mr-2"></i>
              Actualiser
            </button>
          </div>
        </div>
      </div>

      <!-- Statistiques globales -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div class="bg-gradient-to-br from-blue-600 to-blue-700 rounded-lg shadow-md p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-blue-100">Total Retours</p>
              <p class="text-3xl font-bold mt-1">{{ statistiquesGlobales.totalRetours }}</p>
              <p class="text-xs text-blue-100 mt-1">articles retournés</p>
            </div>
            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <i class="pi pi-replay text-2xl"></i>
            </div>
          </div>
        </div>
        
        <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-blue-100">Taux de Retour</p>
              <p class="text-3xl font-bold mt-1">{{ statistiquesGlobales.tauxRetour.toFixed(1) }}%</p>
              <p class="text-xs text-blue-100 mt-1">des ventes</p>
            </div>
            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <i class="pi pi-percentage text-2xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg shadow-md p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-indigo-100">Valeur des Retours</p>
              <p class="text-3xl font-bold mt-1">{{ formatMontant(statistiquesGlobales.valeurRetours) }}</p>
              <p class="text-xs text-indigo-100 mt-1">FCFA</p>
            </div>
            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <i class="pi pi-money-bill text-2xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg shadow-md p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-cyan-100">Boutiques Concernées</p>
              <p class="text-3xl font-bold mt-1">{{ statistiquesGlobales.boutiquesAvecRetours }}</p>
              <p class="text-xs text-cyan-100 mt-1">sur {{ boutiques.length }}</p>
            </div>
            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <i class="pi pi-building text-2xl"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Layout 3 colonnes -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Colonne 1: Boutiques avec taux de retours -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
            <h3 class="text-lg font-semibold text-white flex items-center gap-2">
              <i class="pi pi-building"></i>
              Retours par Boutique
            </h3>
          </div>
          
          <div v-if="loading" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>

          <div v-else class="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
            <div
              v-for="stat in retoursParBoutique"
              :key="stat.boutique.id"
              @click="boutiqueSelectionnee = stat.boutique"
              class="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              :class="{ 'bg-blue-50': boutiqueSelectionnee?.id === stat.boutique.id }"
            >
              <div class="flex items-center justify-between mb-2">
                <h4 class="font-semibold text-gray-900">{{ stat.boutique.nom }}</h4>
                <span class="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                  {{ stat.nombreRetours }} retours
                </span>
              </div>
              <div class="space-y-1">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-600">Taux de retour</span>
                  <span class="font-medium" :class="stat.tauxRetour > 10 ? 'text-red-600' : 'text-gray-900'">
                    {{ stat.tauxRetour.toFixed(1) }}%
                  </span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-600">Valeur retours</span>
                  <span class="font-medium text-gray-900">{{ formatMontant(stat.valeurRetours) }} FCFA</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    :class="stat.tauxRetour > 10 ? 'bg-red-500' : 'bg-blue-500'"
                    class="h-2 rounded-full transition-all"
                    :style="{ width: `${Math.min(stat.tauxRetour * 5, 100)}%` }"
                  ></div>
                </div>
                <p class="text-xs text-gray-500 mt-1">
                  {{ stat.nombreRetours }} sur {{ stat.nombreVentes }} ventes
                </p>
              </div>
            </div>

            <div v-if="retoursParBoutique.length === 0" class="p-8 text-center text-gray-500">
              <i class="pi pi-inbox text-4xl mb-2 block"></i>
              <p>Aucun retour enregistré</p>
            </div>
          </div>
        </div>

        <!-- Colonne 2: Produits les plus retournés -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
            <h3 class="text-lg font-semibold text-white flex items-center gap-2">
              <i class="pi pi-box"></i>
              Produits Plus Retournés
            </h3>
          </div>

          <div v-if="loading" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>

          <div v-else class="p-6 space-y-4">
            <div
              v-for="(produit, index) in produitsLesPlusRetournes"
              :key="produit.id"
              class="p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div class="flex items-start justify-between mb-2">
                <div class="flex items-start gap-3">
                  <div class="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-700 text-sm font-bold flex-shrink-0">
                    {{ index + 1 }}
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-900">{{ produit.nom }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ produit.categorie }}</p>
                  </div>
                </div>
              </div>
              
              <div class="mt-3 space-y-2">
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Quantité retournée</span>
                  <span class="font-bold text-gray-900">{{ produit.quantiteRetournee }} unités</span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Taux de retour</span>
                  <span class="font-bold" :class="produit.tauxRetour > 15 ? 'text-red-600' : 'text-blue-600'">
                    {{ produit.tauxRetour.toFixed(1) }}%
                  </span>
                </div>
                <div class="flex justify-between items-center">
                  <span class="text-sm text-gray-600">Valeur</span>
                  <span class="font-medium text-gray-900">{{ formatMontant(produit.valeur) }} FCFA</span>
                </div>
                
                <!-- Barre de progression -->
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    :class="produit.tauxRetour > 15 ? 'bg-red-500' : 'bg-blue-500'"
                    class="h-2 rounded-full transition-all"
                    :style="{ width: `${Math.min(produit.tauxRetour * 5, 100)}%` }"
                  ></div>
                </div>
              </div>
            </div>

            <div v-if="produitsLesPlusRetournes.length === 0" class="text-center text-gray-500 py-8">
              <i class="pi pi-box text-4xl mb-2 block"></i>
              <p>Aucun produit retourné</p>
            </div>
          </div>
        </div>

        <!-- Colonne 3: Motifs de retours -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-4">
            <h3 class="text-lg font-semibold text-white flex items-center gap-2">
              <i class="pi pi-list"></i>
              Motifs de Retours
            </h3>
          </div>

          <div v-if="!boutiqueSelectionnee && motifsList.length === 0" class="p-8 text-center text-gray-500">
            <i class="pi pi-info-circle text-4xl mb-3 block"></i>
            <p>Les statistiques des motifs s'afficheront ici</p>
          </div>

          <div v-else class="p-6 space-y-4">
            <!-- Titre section -->
            <div v-if="boutiqueSelectionnee" class="pb-3 border-b">
              <h4 class="font-semibold text-gray-900">{{ boutiqueSelectionnee.nom }}</h4>
              <p class="text-sm text-gray-600">Distribution des motifs</p>
            </div>

            <!-- Liste des motifs -->
            <div class="space-y-3">
              <div
                v-for="motif in motifsList"
                :key="motif.nom"
                class="p-4 bg-gradient-to-r from-indigo-50 to-white rounded-lg border border-indigo-100"
              >
                <div class="flex justify-between items-center mb-2">
                  <h5 class="font-semibold text-gray-900">{{ motif.nom }}</h5>
                  <span class="text-sm font-bold text-indigo-700">{{ motif.nombre }}</span>
                </div>
                
                <div class="w-full bg-gray-200 rounded-full h-3 mb-2">
                  <div
                    class="bg-indigo-500 h-3 rounded-full transition-all flex items-center justify-end pr-2"
                    :style="{ width: `${(motif.nombre / totalMotifs) * 100}%` }"
                  >
                    <span class="text-[10px] text-white font-bold" v-if="(motif.nombre / totalMotifs) * 100 > 15">
                      {{ ((motif.nombre / totalMotifs) * 100).toFixed(0) }}%
                    </span>
                  </div>
                </div>
                
                <p class="text-xs text-gray-500">
                  {{ ((motif.nombre / totalMotifs) * 100).toFixed(1) }}% des retours
                  <span v-if="boutiqueSelectionnee"> ({{ boutiqueSelectionnee.nom }})</span>
                </p>
              </div>
            </div>

            <!-- Statistiques additionnelles -->
            <div v-if="motifsList.length > 0" class="border-t pt-4 space-y-3">
              <h4 class="font-semibold text-gray-900 mb-3">Analyse</h4>
              
              <div class="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                <div class="flex items-center gap-2">
                  <i class="pi pi-exclamation-triangle text-red-600"></i>
                  <span class="text-sm text-gray-700">Motif principal</span>
                </div>
                <span class="font-semibold text-gray-900">{{ motifPrincipal?.nom || '-' }}</span>
              </div>
              
              <div class="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <div class="flex items-center gap-2">
                  <i class="pi pi-chart-pie text-blue-600"></i>
                  <span class="text-sm text-gray-700">Catégories distinctes</span>
                </div>
                <span class="font-semibold text-gray-900">{{ motifsList.length }}</span>
              </div>
            </div>

            <!-- Message global si aucune boutique sélectionnée -->
            <div v-if="!boutiqueSelectionnee && motifsList.length > 0" class="text-center pt-4 border-t">
              <p class="text-sm text-gray-600">
                <i class="pi pi-info-circle mr-1"></i>
                Statistiques globales affichées
              </p>
            </div>
          </div>
        </div>
      </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'

const loading = ref(false)
const boutiques = ref([])
const retours = ref([])
const ventes = ref([])
const boutiqueSelectionnee = ref(null)

const filters = ref({
  dateDebut: '',
  dateFin: ''
})

// Motifs de retours possibles
const MOTIFS_RETOURS = [
  'Produit défectueux',
  'Ne correspond pas à la description',
  'Taille incorrecte',
  'Couleur non conforme',
  'Délai de livraison dépassé',
  'Changement d\'avis',
  'Article endommagé',
  'Qualité insuffisante',
  'Erreur de commande',
  'Autre'
]

// Statistiques globales
const statistiquesGlobales = computed(() => {
  const totalRetours = retours.value.length
  const valeurRetours = retours.value.reduce((sum, r) => sum + (r.valeur || 0), 0)
  const boutiquesAvecRetours = new Set(retours.value.map(r => r.idboutique)).size
  const tauxRetour = ventes.value.length > 0 ? (totalRetours / ventes.value.length) * 100 : 0

  return {
    totalRetours,
    valeurRetours,
    boutiquesAvecRetours,
    tauxRetour
  }
})

// Retours par boutique
const retoursParBoutique = computed(() => {
  const stats = []
  
  boutiques.value.forEach(boutique => {
    const retoursBoutique = retours.value.filter(r => r.idboutique === boutique.id)
    const ventesBoutique = ventes.value.filter(v => v.idboutique === boutique.id)
    
    if (retoursBoutique.length > 0) {
      const nombreRetours = retoursBoutique.length
      const nombreVentes = ventesBoutique.length
      const valeurRetours = retoursBoutique.reduce((sum, r) => sum + (r.valeur || 0), 0)
      const tauxRetour = nombreVentes > 0 ? (nombreRetours / nombreVentes) * 100 : 0
      
      stats.push({
        boutique,
        nombreRetours,
        nombreVentes,
        valeurRetours,
        tauxRetour
      })
    }
  })
  
  return stats.sort((a, b) => b.tauxRetour - a.tauxRetour)
})

// Produits les plus retournés
const produitsLesPlusRetournes = computed(() => {
  // Grouper par produit
  const produitsMap = {}
  
  retours.value.forEach(retour => {
    const key = retour.idarticle || retour.produit?.id
    if (!key) return
    
    if (!produitsMap[key]) {
      produitsMap[key] = {
        id: key,
        nom: retour.produit?.nom || `Produit #${key}`,
        categorie: retour.produit?.categorie || 'Non classé',
        quantiteRetournee: 0,
        nombreVentes: 0,
        valeur: 0
      }
    }
    
    produitsMap[key].quantiteRetournee += retour.quantite || 1
    produitsMap[key].valeur += retour.valeur || 0
  })
  
  // Calculer le taux de retour (simulé)
  const produits = Object.values(produitsMap).map(p => ({
    ...p,
    nombreVentes: Math.floor(p.quantiteRetournee * (5 + Math.random() * 15)), // Simulé
    tauxRetour: 0
  }))
  
  produits.forEach(p => {
    p.tauxRetour = p.nombreVentes > 0 ? (p.quantiteRetournee / p.nombreVentes) * 100 : 0
  })
  
  return produits.sort((a, b) => b.quantiteRetournee - a.quantiteRetournee).slice(0, 10)
})

// Motifs de retours
const motifsList = computed(() => {
  let retoursFiltered = retours.value
  
  // Si boutique sélectionnée, filtrer
  if (boutiqueSelectionnee.value) {
    retoursFiltered = retours.value.filter(r => r.idboutique === boutiqueSelectionnee.value.id)
  }
  
  // Compter les motifs
  const motifsCount = {}
  
  retoursFiltered.forEach(retour => {
    const motif = retour.motif || 'Non spécifié'
    motifsCount[motif] = (motifsCount[motif] || 0) + 1
  })
  
  return Object.entries(motifsCount)
    .map(([nom, nombre]) => ({ nom, nombre }))
    .sort((a, b) => b.nombre - a.nombre)
})

const totalMotifs = computed(() => {
  return motifsList.value.reduce((sum, m) => sum + m.nombre, 0)
})

const motifPrincipal = computed(() => {
  return motifsList.value.length > 0 ? motifsList.value[0] : null
})

const chargerStatistiques = async () => {
  loading.value = true
  try {
    // Charger les boutiques
    const boutiquesRes = await fetch('http://localhost:8080/backendEJB-1.0-SNAPSHOT/api/pos/boutiques')
    boutiques.value = await boutiquesRes.json()
    
    // Générer des données de test
    ventes.value = genererVentesTest()
    retours.value = genererRetoursTest()
    
  } catch (error) {
    console.error('Erreur chargement statistiques:', error)
  } finally {
    loading.value = false
  }
}

const genererVentesTest = () => {
  const ventesTest = []
  const now = new Date()
  
  boutiques.value.forEach((boutique) => {
    const nbVentes = Math.floor(Math.random() * 100) + 50
    
    for (let i = 0; i < nbVentes; i++) {
      const date = new Date(now)
      date.setDate(date.getDate() - Math.floor(Math.random() * 180))
      
      ventesTest.push({
        id: ventesTest.length + 1,
        idboutique: boutique.id,
        date: date.toISOString(),
        montanttotal: Math.floor(Math.random() * 50000) + 5000,
        statut: 'VALIDEE'
      })
    }
  })
  
  return ventesTest
}

const genererRetoursTest = () => {
  const retoursTest = []
  const now = new Date()
  
  // Générer entre 5 et 15% de retours par rapport aux ventes
  const nbRetours = Math.floor(ventes.value.length * (0.05 + Math.random() * 0.1))
  
  for (let i = 0; i < nbRetours; i++) {
    const vente = ventes.value[Math.floor(Math.random() * ventes.value.length)]
    const date = new Date(vente.date)
    date.setDate(date.getDate() + Math.floor(Math.random() * 30))
    
    const motif = MOTIFS_RETOURS[Math.floor(Math.random() * MOTIFS_RETOURS.length)]
    const quantite = Math.floor(Math.random() * 3) + 1
    const valeur = Math.floor(Math.random() * 20000) + 2000
    
    retoursTest.push({
      id: retoursTest.length + 1,
      idboutique: vente.idboutique,
      idvente: vente.id,
      idarticle: Math.floor(Math.random() * 100) + 1,
      produit: {
        id: Math.floor(Math.random() * 100) + 1,
        nom: `Produit ${Math.floor(Math.random() * 50) + 1}`,
        categorie: ['Électronique', 'Vêtements', 'Alimentaire', 'Maison'][Math.floor(Math.random() * 4)]
      },
      motif,
      quantite,
      valeur,
      date: date.toISOString(),
      statut: ['ACCEPTE', 'EN_ATTENTE', 'REFUSE'][Math.floor(Math.random() * 3)]
    })
  }
  
  return retoursTest.sort((a, b) => new Date(b.date) - new Date(a.date))
}

const formatMontant = (montant) => {
  if (!montant) return '0'
  return new Intl.NumberFormat('fr-FR').format(Math.round(montant))
}

watch(boutiqueSelectionnee, (newVal) => {
  console.log('Boutique sélectionnée:', newVal)
})

onMounted(() => {
  chargerStatistiques()
})
</script>

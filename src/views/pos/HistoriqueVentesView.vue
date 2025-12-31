<template>
  <DashboardLayout>
    <!-- Header -->
    <div class="mb-6">
      <h1 class="text-3xl font-bold text-gray-900">Statistiques des Ventes</h1>
      <p class="text-gray-600 mt-1">Analyse des performances commerciales</p>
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
              <p class="text-sm text-blue-100">Total des Ventes</p>
              <p class="text-3xl font-bold mt-1">{{ formatMontant(statistiquesGlobales.totalVentes) }}</p>
              <p class="text-xs text-blue-100 mt-1">FCFA</p>
            </div>
            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <i class="pi pi-dollar text-2xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-md p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-blue-100">Nombre de Ventes</p>
              <p class="text-3xl font-bold mt-1">{{ statistiquesGlobales.nombreVentes }}</p>
              <p class="text-xs text-blue-100 mt-1">transactions</p>
            </div>
            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <i class="pi pi-shopping-cart text-2xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-lg shadow-md p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-indigo-100">Panier Moyen</p>
              <p class="text-3xl font-bold mt-1">{{ formatMontant(statistiquesGlobales.panierMoyen) }}</p>
              <p class="text-xs text-indigo-100 mt-1">FCFA</p>
            </div>
            <div class="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <i class="pi pi-chart-line text-2xl"></i>
            </div>
          </div>
        </div>

        <div class="bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg shadow-md p-6 text-white">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-cyan-100">Boutiques Actives</p>
              <p class="text-3xl font-bold mt-1">{{ statistiquesGlobales.boutiquesActives }}</p>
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
        <!-- Colonne 1: Ventes par boutique -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
            <h3 class="text-lg font-semibold text-white flex items-center gap-2">
              <i class="pi pi-building"></i>
              Ventes par Boutique
            </h3>
          </div>
          
          <div v-if="loading" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>

          <div v-else class="divide-y divide-gray-200 max-h-[600px] overflow-y-auto">
            <div
              v-for="stat in statistiquesParBoutique"
              :key="stat.boutique.id"
              @click="boutiqueSelectionnee = stat.boutique"
              class="p-4 hover:bg-gray-50 cursor-pointer transition-colors"
              :class="{ 'bg-blue-50': boutiqueSelectionnee?.id === stat.boutique.id }"
            >
              <div class="flex items-center justify-between mb-2">
                <h4 class="font-semibold text-gray-900">{{ stat.boutique.nom }}</h4>
                <span class="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-full">
                  {{ stat.nombreVentes }} ventes
                </span>
              </div>
              <div class="space-y-1">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-600">Chiffre d'affaires</span>
                  <span class="font-medium text-gray-900">{{ formatMontant(stat.totalVentes) }} FCFA</span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-600">Panier moyen</span>
                  <span class="font-medium text-gray-900">{{ formatMontant(stat.panierMoyen) }} FCFA</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-2 mt-2">
                  <div
                    class="bg-blue-600 h-2 rounded-full transition-all"
                    :style="{ width: `${(stat.totalVentes / statistiquesGlobales.totalVentes) * 100}%` }"
                  ></div>
                </div>
                <p class="text-xs text-gray-500 mt-1">
                  {{ ((stat.totalVentes / statistiquesGlobales.totalVentes) * 100).toFixed(1) }}% du CA total
                </p>
              </div>
            </div>

            <div v-if="statistiquesParBoutique.length === 0" class="p-8 text-center text-gray-500">
              <i class="pi pi-inbox text-4xl mb-2 block"></i>
              <p>Aucune donnée disponible</p>
            </div>
          </div>
        </div>

        <!-- Colonne 2: Évolution temporelle -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-4">
            <h3 class="text-lg font-semibold text-white flex items-center gap-2">
              <i class="pi pi-chart-line"></i>
              Évolution des Ventes
            </h3>
          </div>

          <div v-if="loading" class="text-center py-12">
            <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>

          <div v-else class="p-6 space-y-6">
            <!-- Graphique simplifié -->
            <div class="space-y-3">
              <div v-for="(stat, index) in evolutionVentes" :key="index" class="space-y-2">
                <div class="flex justify-between items-center">
                  <span class="text-sm font-medium text-gray-700">{{ stat.periode }}</span>
                  <span class="text-sm font-semibold text-gray-900">{{ formatMontant(stat.montant) }} FCFA</span>
                </div>
                <div class="w-full bg-gray-200 rounded-full h-3">
                  <div
                    class="bg-blue-500 h-3 rounded-full transition-all"
                    :style="{ width: `${(stat.montant / maxVentePeriode) * 100}%` }"
                  ></div>
                </div>
                <div class="flex justify-between text-xs text-gray-500">
                  <span>{{ stat.nombreVentes }} ventes</span>
                  <span v-if="stat.variation !== null" :class="stat.variation >= 0 ? 'text-blue-600' : 'text-red-600'">
                    <i :class="stat.variation >= 0 ? 'pi pi-arrow-up' : 'pi pi-arrow-down'"></i>
                    {{ Math.abs(stat.variation).toFixed(1) }}%
                  </span>
                </div>
              </div>
            </div>

            <div v-if="evolutionVentes.length === 0" class="text-center text-gray-500 py-8">
              <i class="pi pi-chart-line text-4xl mb-2 block"></i>
              <p>Aucune évolution à afficher</p>
            </div>

            <!-- Tendance -->
            <div v-if="evolutionVentes.length > 0" class="border-t pt-4">
              <h4 class="font-semibold text-gray-900 mb-3">Analyse de tendance</h4>
              <div class="space-y-2">
                <div class="flex items-center gap-2">
                  <i class="pi pi-trending-up text-green-600"></i>
                  <span class="text-sm text-gray-700">Meilleure période: <strong>{{ meilleurePeriode?.periode }}</strong></span>
                </div>
                <div class="flex items-center gap-2">
                  <i class="pi pi-calendar text-blue-600"></i>
                  <span class="text-sm text-gray-700">Croissance moyenne: <strong>{{ tendanceMoyenne.toFixed(1) }}%</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Colonne 3: Détails boutique sélectionnée -->
        <div class="bg-white rounded-lg shadow-md overflow-hidden">
          <div class="bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-4">
            <h3 class="text-lg font-semibold text-white flex items-center gap-2">
              <i class="pi pi-info-circle"></i>
              Détails Boutique
            </h3>
          </div>

          <div v-if="!boutiqueSelectionnee" class="p-8 text-center text-gray-500">
            <i class="pi pi-arrow-left text-4xl mb-3 block"></i>
            <p>Sélectionnez une boutique pour voir les détails</p>
          </div>

          <div v-else class="p-6 space-y-6">
            <!-- Info boutique -->
            <div>
              <h4 class="text-xl font-bold text-gray-900 mb-2">{{ boutiqueSelectionnee.nom }}</h4>
              <p class="text-sm text-gray-600">{{ boutiqueSelectionnee.adresse }}</p>
              <div v-if="boutiqueSelectionnee.compte" class="mt-2 text-sm text-gray-600">
                <i class="pi pi-user mr-1"></i>
                Gestionnaire: <strong>{{ boutiqueSelectionnee.compte.identifiant }}</strong>
              </div>
            </div>

            <!-- Statistiques détaillées -->
            <div class="space-y-4">
              <div class="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
                <p class="text-sm text-blue-700 mb-1">Chiffre d'affaires</p>
                <p class="text-2xl font-bold text-blue-900">
                  {{ formatMontant(detailsBoutique.totalVentes) }} <span class="text-base">FCFA</span>
                </p>
              </div>

              <div class="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
                <p class="text-sm text-blue-700 mb-1">Nombre de ventes</p>
                <p class="text-2xl font-bold text-blue-900">{{ detailsBoutique.nombreVentes }}</p>
              </div>

              <div class="bg-gradient-to-r from-indigo-50 to-indigo-100 p-4 rounded-lg">
                <p class="text-sm text-indigo-700 mb-1">Panier moyen</p>
                <p class="text-2xl font-bold text-indigo-900">
                  {{ formatMontant(detailsBoutique.panierMoyen) }} <span class="text-base">FCFA</span>
                </p>
              </div>
            </div>

            <!-- Top produits de cette boutique -->
            <div class="border-t pt-4">
              <h4 class="font-semibold text-gray-900 mb-3">Top 5 Articles</h4>
              <div class="space-y-2">
                <div
                  v-for="(article, index) in detailsBoutique.topArticles"
                  :key="article.id"
                  class="flex items-center justify-between p-2 bg-gray-50 rounded"
                >
                  <div class="flex items-center gap-2">
                    <span class="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold">
                      {{ index + 1 }}
                    </span>
                    <span class="text-sm text-gray-900">{{ article.nom }}</span>
                  </div>
                  <span class="text-sm font-semibold text-gray-900">{{ article.quantite }} vendus</span>
                </div>

                <div v-if="detailsBoutique.topArticles.length === 0" class="text-center text-gray-500 py-4">
                  <p class="text-sm">Aucun article vendu</p>
                </div>
              </div>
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
const ventes = ref([])
const boutiqueSelectionnee = ref(null)

const filters = ref({
  dateDebut: '',
  dateFin: ''
})

// Statistiques globales
const statistiquesGlobales = computed(() => {
  const ventesValidees = ventes.value.filter(v => v.statut === 'VALIDEE')
  const totalVentes = ventesValidees.reduce((sum, v) => sum + (v.montanttotal || 0), 0)
  const nombreVentes = ventesValidees.length
  const boutiquesAvecVentes = new Set(ventesValidees.map(v => v.idboutique)).size

  return {
    totalVentes,
    nombreVentes,
    panierMoyen: nombreVentes > 0 ? totalVentes / nombreVentes : 0,
    boutiquesActives: boutiquesAvecVentes
  }
})

// Statistiques par boutique
const statistiquesParBoutique = computed(() => {
  const stats = []
  
  boutiques.value.forEach(boutique => {
    const ventesBoutique = ventes.value.filter(v => 
      v.idboutique === boutique.id && v.statut === 'VALIDEE'
    )
    
    const totalVentes = ventesBoutique.reduce((sum, v) => sum + (v.montanttotal || 0), 0)
    const nombreVentes = ventesBoutique.length
    
    if (nombreVentes > 0) {
      stats.push({
        boutique,
        totalVentes,
        nombreVentes,
        panierMoyen: totalVentes / nombreVentes
      })
    }
  })
  
  return stats.sort((a, b) => b.totalVentes - a.totalVentes)
})

// Évolution temporelle
const evolutionVentes = computed(() => {
  const ventesValidees = ventes.value.filter(v => v.statut === 'VALIDEE')
  const groupes = {}
  
  ventesValidees.forEach(v => {
    if (!v.date) return
    const date = new Date(v.date)
    const cle = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
    
    if (!groupes[cle]) {
      groupes[cle] = {
        periode: date.toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' }),
        montant: 0,
        nombreVentes: 0
      }
    }
    
    groupes[cle].montant += v.montanttotal || 0
    groupes[cle].nombreVentes++
  })
  
  const periodes = Object.values(groupes).sort((a, b) => {
    const dateA = new Date(a.periode)
    const dateB = new Date(b.periode)
    return dateA - dateB
  })
  
  // Calculer les variations
  periodes.forEach((p, index) => {
    if (index > 0) {
      const precedent = periodes[index - 1].montant
      p.variation = precedent > 0 ? ((p.montant - precedent) / precedent) * 100 : 0
    } else {
      p.variation = null
    }
  })
  
  return periodes
})

const maxVentePeriode = computed(() => {
  return Math.max(...evolutionVentes.value.map(e => e.montant), 1)
})

const meilleurePeriode = computed(() => {
  if (evolutionVentes.value.length === 0) return null
  return evolutionVentes.value.reduce((max, p) => p.montant > max.montant ? p : max)
})

const tendanceMoyenne = computed(() => {
  const variations = evolutionVentes.value.filter(e => e.variation !== null).map(e => e.variation)
  if (variations.length === 0) return 0
  return variations.reduce((sum, v) => sum + v, 0) / variations.length
})

// Détails boutique sélectionnée
const detailsBoutique = computed(() => {
  if (!boutiqueSelectionnee.value) {
    return {
      totalVentes: 0,
      nombreVentes: 0,
      panierMoyen: 0,
      topArticles: []
    }
  }
  
  const ventesBoutique = ventes.value.filter(v => 
    v.idboutique === boutiqueSelectionnee.value.id && v.statut === 'VALIDEE'
  )
  
  const totalVentes = ventesBoutique.reduce((sum, v) => sum + (v.montanttotal || 0), 0)
  const nombreVentes = ventesBoutique.length
  
  // Top articles (simulé - nécessite détails des ventes)
  const topArticles = [
    { id: 1, nom: 'Article A', quantite: 45 },
    { id: 2, nom: 'Article B', quantite: 38 },
    { id: 3, nom: 'Article C', quantite: 32 },
    { id: 4, nom: 'Article D', quantite: 28 },
    { id: 5, nom: 'Article E', quantite: 21 }
  ]
  
  return {
    totalVentes,
    nombreVentes,
    panierMoyen: nombreVentes > 0 ? totalVentes / nombreVentes : 0,
    topArticles
  }
})

const chargerStatistiques = async () => {
  loading.value = true
  try {
    // Charger les boutiques
    const boutiquesRes = await fetch('http://localhost:8080/backendEJB-1.0-SNAPSHOT/api/pos/boutiques')
    boutiques.value = await boutiquesRes.json()
    
    // Charger les ventes (simulé pour l'instant)
    // TODO: Remplacer par vrai endpoint quand disponible
    ventes.value = genererVentesTest()
    
  } catch (error) {
    console.error('Erreur chargement statistiques:', error)
  } finally {
    loading.value = false
  }
}

const genererVentesTest = () => {
  // Générer des ventes de test pour démonstration
  const ventesTest = []
  const now = new Date()
  
  boutiques.value.forEach((boutique, bIndex) => {
    // 10-50 ventes par boutique sur les 6 derniers mois
    const nbVentes = Math.floor(Math.random() * 40) + 10
    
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
  
  return ventesTest.sort((a, b) => new Date(b.date) - new Date(a.date))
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

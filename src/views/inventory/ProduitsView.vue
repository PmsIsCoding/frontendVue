<template>
  <DashboardLayout>
    <div class="space-y-6">
      <!-- Header - Updated -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Gestion des Produits</h1>
          <p class="text-sm text-gray-600 mt-1">Sélection en cascade : Catalogue → Famille → Produit</p>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Total Catalogues</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ catalogues.length }}</p>
            </div>
            <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-book text-2xl text-blue-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Total Familles</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ familles.length }}</p>
            </div>
            <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-sitemap text-2xl text-purple-600"></i>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow p-6">
          <div class="flex items-center justify-between">
            <div>
              <p class="text-sm text-gray-600">Total Produits</p>
              <p class="text-2xl font-bold text-gray-900 mt-1">{{ produits.length }}</p>
            </div>
            <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <i class="pi pi-box text-2xl text-green-600"></i>
            </div>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="text-center py-12">
        <i class="pi pi-spin pi-spinner text-4xl text-blue-500"></i>
        <p class="mt-2 text-gray-500">Chargement...</p>
      </div>

      <!-- Grid 3 colonnes -->
      <div v-else class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Colonne 1: Catalogues -->
        <div class="bg-white rounded-lg shadow flex flex-col h-[500px]">
          <div class="border-b px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div>
              <h3 class="font-semibold text-gray-900">Catalogues</h3>
              <p class="text-xs text-gray-500 mt-0.5">{{ catalogues.length }} catalogue(s)</p>
            </div>
          </div>

          <div class="p-4 flex-1 overflow-y-auto">
            <div v-if="catalogues.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-book text-4xl mb-4"></i>
              <p>Aucun catalogue</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="cat in catalogues"
                :key="cat.id"
                @click="selectCatalogue(cat)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedCatalogue?.id === cat.id
                    ? 'bg-blue-50 border-blue-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ cat.label }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ cat.reference }}</p>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-xs text-gray-500">{{ getFamillesByCatalogue(cat.id).length }} familles</span>
                    <i class="pi pi-chevron-right text-gray-400 text-sm"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Colonne 2: Familles -->
        <div class="bg-white rounded-lg shadow flex flex-col h-[500px]">
          <div class="border-b px-4 py-3 flex-shrink-0">
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-semibold text-gray-900">Familles</h3>
                <p v-if="selectedCatalogue" class="text-xs text-gray-600 mt-1">
                  Catalogue: {{ selectedCatalogue.label }}
                </p>
              </div>
            </div>
          </div>

          <div class="p-4 flex-1 overflow-y-auto">
            <div v-if="!selectedCatalogue" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez un catalogue</p>
            </div>

            <div v-else-if="filteredFamilles.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-folder text-4xl mb-4"></i>
              <p>Aucune famille</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="fam in filteredFamilles"
                :key="fam.id"
                @click="selectFamille(fam)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedFamille?.id === fam.id
                    ? 'bg-green-50 border-green-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ fam.label }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ fam.reference }}</p>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-xs text-gray-500">{{ getProduitsByFamille(fam.id).length }} produits</span>
                    <i class="pi pi-chevron-right text-gray-400 text-sm"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Colonne 3: Produits -->
        <div class="bg-white rounded-lg shadow flex flex-col h-[500px]">
          <div class="border-b px-4 py-3 flex-shrink-0">
            <div class="flex items-center justify-between mb-2">
              <div>
                <h3 class="font-semibold text-gray-900">Produits</h3>
                <p v-if="selectedFamille" class="text-xs text-gray-600 mt-1">
                  Famille: {{ selectedFamille.label }}
                </p>
              </div>
              <button
                @click="openProduitModal()"
                :disabled="!selectedFamille"
                class="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouveau
              </button>
            </div>
          </div>

          <div class="p-4 flex-1 overflow-y-auto">
            <div v-if="!selectedFamille" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez une famille</p>
            </div>

            <div v-else-if="filteredProduits.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-box text-4xl mb-4"></i>
              <p>Aucun produit</p>
              <button 
                @click="openProduitModal()"
                class="mt-3 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
              >
                Créer le premier produit
              </button>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="prod in filteredProduits"
                :key="prod.id"
                class="p-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition"
              >
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <div class="flex items-center gap-2">
                      <h4 class="font-semibold text-gray-900">{{ prod.designation }}</h4>
                      <span :class="[
                        'px-2 py-0.5 text-xs rounded-full',
                        prod.etat ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                      ]">
                        {{ prod.etat ? 'Actif' : 'Inactif' }}
                      </span>
                    </div>
                    <p v-if="prod.codedescription" class="text-xs text-gray-600 mt-1 line-clamp-2">{{ prod.codedescription }}</p>
                    
                    <!-- Variétés Tags -->
                    <div class="flex flex-wrap gap-1 mt-2">
                      <span
                        v-for="tv in getProduitVarietes(prod.id)"
                        :key="tv.id"
                        class="px-2 py-0.5 bg-purple-100 text-purple-700 rounded text-xs"
                      >
                        {{ tv.typeVariete?.label || tv.label }}
                      </span>
                      <span 
                        v-if="getProduitVarietes(prod.id).length === 0" 
                        class="text-gray-400 text-xs italic"
                      >
                        Aucune variété
                      </span>
                    </div>
                  </div>
                  
                  <!-- Actions -->
                  <div class="flex items-center gap-1">
                    <button
                      @click.stop="viewArticles(prod)"
                      class="p-1.5 text-gray-600 hover:bg-gray-200 rounded transition flex items-center gap-1"
                      title="Voir les articles"
                    >
                      <i class="pi pi-list text-sm"></i>
                      <span 
                        v-if="produitArticlesCount[prod.id] !== undefined" 
                        class="text-xs bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded-full min-w-[20px] text-center"
                      >
                        {{ produitArticlesCount[prod.id] }}
                      </span>
                    </button>
                    <button
                      @click.stop="openProduitModal(prod)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteProduit(prod)"
                      class="p-1.5 text-red-600 hover:bg-red-100 rounded transition"
                      title="Supprimer"
                    >
                      <i class="pi pi-trash text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Produit avec gestion des Variétés -->
      <div v-if="showProduitModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
          <h3 class="text-xl font-bold text-gray-900 mb-4">
            {{ editingProduit ? 'Modifier le produit' : 'Nouveau produit' }}
          </h3>
          
          <!-- Info famille sélectionnée -->
          <div class="mb-4 p-3 bg-gray-50 rounded-lg border">
            <div class="text-xs text-gray-500 mb-1">Famille sélectionnée</div>
            <div class="font-medium text-gray-900">
              {{ selectedCatalogue?.label }} → {{ selectedFamille?.label }}
            </div>
          </div>
          
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Désignation *</label>
              <input
                v-model="produitForm.designation"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Ex: iPhone 15 Pro"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                v-model="produitForm.codedescription"
                rows="2"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Description du produit..."
              ></textarea>
            </div>
            <div class="flex items-center gap-2">
              <input
                type="checkbox"
                v-model="produitForm.etat"
                id="produitEtat"
                class="w-4 h-4 text-blue-600 rounded"
              />
              <label for="produitEtat" class="text-sm text-gray-700">Actif</label>
            </div>
            
            <!-- Section Variétés du produit -->
            <div class="border-t pt-4">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Variétés du produit</label>
                  <p class="text-xs text-gray-500">Les caractéristiques pour lesquelles on renseignera des valeurs lors de la création d'articles</p>
                </div>
              </div>
              
              <!-- Variétés sélectionnées pour ce produit -->
              <div v-if="selectedVarieteIds.length > 0" class="mb-4">
                <p class="text-xs text-gray-600 mb-2 font-medium">Variétés associées à ce produit :</p>
                <div class="flex flex-wrap gap-2">
                  <div 
                    v-for="varId in selectedVarieteIds" 
                    :key="varId"
                    class="flex items-center gap-2 px-3 py-1.5 bg-purple-100 text-purple-800 rounded-lg"
                  >
                    <i class="pi pi-tag text-sm"></i>
                    <span class="text-sm font-medium">{{ getVarieteLabel(varId) }}</span>
                    <button
                      type="button"
                      @click="removeVarieteFromProduct(varId)"
                      class="ml-1 text-purple-600 hover:text-red-600 transition"
                      title="Retirer cette variété"
                    >
                      <i class="pi pi-times text-xs"></i>
                    </button>
                  </div>
                </div>
              </div>
              <div v-else class="mb-4 p-3 bg-gray-50 rounded-lg text-center text-gray-500 text-sm">
                <i class="pi pi-info-circle mr-1"></i>
                Aucune variété associée. Ajoutez-en ci-dessous.
              </div>
              
              <!-- Formulaire pour créer une nouvelle variété -->
              <div class="mb-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                <h4 class="text-sm font-semibold text-gray-800 mb-3">
                  <i class="pi pi-plus-circle mr-1 text-blue-600"></i>
                  Créer et ajouter une nouvelle variété
                </h4>
                <div class="flex gap-2">
                  <input
                    v-model="newVarieteLabel"
                    type="text"
                    class="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                    placeholder="Nom de la variété (ex: Couleur, Taille, Capacité...)"
                    @keyup.enter="createAndAddVariete"
                  />
                  <select 
                    v-model="newVarieteType"
                    class="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="texte">Texte</option>
                    <option value="nombre">Nombre</option>
                    <option value="liste">Liste</option>
                  </select>
                  <button
                    type="button"
                    @click="createAndAddVariete"
                    :disabled="!newVarieteLabel.trim() || creatingVariete"
                    class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 disabled:opacity-50 transition flex items-center gap-1"
                  >
                    <i class="pi pi-plus"></i>
                    <span>{{ creatingVariete ? 'Création...' : 'Créer' }}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
          
          <div class="flex gap-3 mt-6">
            <button
              @click="closeProduitModal"
              class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition"
            >
              Annuler
            </button>
            <button
              @click="saveProduit"
              :disabled="!produitForm.designation || saving"
              class="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
            >
              {{ saving ? 'Enregistrement...' : 'Enregistrer' }}
            </button>
          </div>
        </div>
      </div>

      <!-- Modal de confirmation suppression avec détails lots -->
      <div v-if="showDeleteConfirmModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
          <!-- Header -->
          <div class="bg-red-600 px-6 py-4 flex items-center gap-3">
            <i class="pi pi-exclamation-triangle text-white text-2xl"></i>
            <h2 class="text-xl font-semibold text-white">Confirmer la suppression</h2>
          </div>
          
          <!-- Content -->
          <div class="p-6 overflow-y-auto max-h-[60vh]">
            <div class="mb-4">
              <p class="text-gray-700 text-lg">
                Vous allez supprimer le produit : 
                <strong class="text-red-600">{{ produitToDelete?.designation }}</strong>
              </p>
            </div>
            
            <!-- Loading lots -->
            <div v-if="loadingLots" class="flex items-center justify-center py-8">
              <i class="pi pi-spin pi-spinner text-3xl text-gray-400"></i>
              <span class="ml-3 text-gray-500">Chargement des lots associés...</span>
            </div>
            
            <!-- No lots -->
            <div v-else-if="lotsToDelete.length === 0" class="bg-green-50 border border-green-200 rounded-lg p-4">
              <div class="flex items-center gap-2 text-green-700">
                <i class="pi pi-check-circle"></i>
                <span>Aucun lot associé à ce produit. La suppression est sans risque.</span>
              </div>
            </div>
            
            <!-- List lots -->
            <div v-else class="space-y-4">
              <div class="bg-amber-50 border border-amber-200 rounded-lg p-4">
                <div class="flex items-start gap-2 text-amber-700">
                  <i class="pi pi-exclamation-circle mt-0.5"></i>
                  <div>
                    <p class="font-semibold">Attention : {{ lotsToDelete.length }} lot(s) seront supprimés !</p>
                    <p class="text-sm mt-1">Cette action supprimera également tous les articles et mouvements de stock associés à ces lots.</p>
                  </div>
                </div>
              </div>
              
              <div class="border rounded-lg overflow-hidden">
                <table class="w-full">
                  <thead class="bg-gray-100">
                    <tr>
                      <th class="px-4 py-2 text-left text-sm font-medium text-gray-700">N° Lot</th>
                      <th class="px-4 py-2 text-left text-sm font-medium text-gray-700">Stock</th>
                      <th class="px-4 py-2 text-left text-sm font-medium text-gray-700">Date d'entrée</th>
                      <th class="px-4 py-2 text-left text-sm font-medium text-gray-700">Date d'expiration</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-gray-200">
                    <tr v-for="lot in lotsToDelete" :key="lot.id" class="hover:bg-red-50">
                      <td class="px-4 py-3 text-sm text-gray-800">{{ lot.numero || lot.id }}</td>
                      <td class="px-4 py-3 text-sm text-gray-600">{{ lot.stock?.designation || 'N/A' }}</td>
                      <td class="px-4 py-3 text-sm text-gray-600">{{ formatDate(lot.dateentree) }}</td>
                      <td class="px-4 py-3 text-sm" :class="isExpired(lot.datexpiration) ? 'text-red-600 font-medium' : 'text-gray-600'">
                        {{ formatDate(lot.datexpiration) }}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
          
          <!-- Footer -->
          <div class="bg-gray-50 px-6 py-4 flex gap-3 justify-end border-t">
            <button
              @click="closeDeleteModal"
              :disabled="deleting"
              class="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition disabled:opacity-50"
            >
              Annuler
            </button>
            <button
              @click="confirmDeleteProduit"
              :disabled="deleting || loadingLots"
              class="px-5 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50 flex items-center gap-2"
            >
              <i v-if="deleting" class="pi pi-spin pi-spinner"></i>
              <span>{{ deleting ? 'Suppression...' : 'Confirmer la suppression' }}</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Modal Articles du produit (avec création) -->
      <div v-if="showArticlesModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden">
          <!-- Header -->
          <div class="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <i class="pi pi-box text-white text-2xl"></i>
              <div>
                <h2 class="text-xl font-semibold text-white">
                  {{ articleModalMode === 'create' ? 'Créer un article' : 'Articles du produit' }}
                </h2>
                <p class="text-blue-100 text-sm">{{ selectedProduitForArticles?.designation }}</p>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button 
                v-if="articleModalMode === 'list'"
                @click="openCreateArticleForm"
                class="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition flex items-center gap-2"
              >
                <i class="pi pi-plus"></i>
                <span>Nouvel article</span>
              </button>
              <button 
                v-if="articleModalMode === 'create'"
                @click="articleModalMode = 'list'"
                class="px-4 py-2 bg-white/20 text-white rounded-lg hover:bg-white/30 transition flex items-center gap-2"
              >
                <i class="pi pi-arrow-left"></i>
                <span>Retour</span>
              </button>
              <button 
                @click="closeArticlesModal"
                class="text-white hover:bg-white/20 rounded-full p-2 transition"
              >
                <i class="pi pi-times text-lg"></i>
              </button>
            </div>
          </div>
          
          <!-- Content: Liste des articles -->
          <div v-if="articleModalMode === 'list'" class="p-6 overflow-y-auto max-h-[65vh]">
            <!-- Loading -->
            <div v-if="loadingArticles" class="flex flex-col items-center justify-center py-12">
              <i class="pi pi-spin pi-spinner text-4xl text-blue-500 mb-3"></i>
              <span class="text-gray-500">Chargement des articles...</span>
            </div>
            
            <!-- No articles -->
            <div v-else-if="produitArticles.length === 0" class="text-center py-12">
              <i class="pi pi-inbox text-6xl text-gray-300 mb-4"></i>
              <p class="text-gray-500 text-lg">Aucun article pour ce produit</p>
              <p class="text-gray-400 text-sm mt-2">Créez votre premier article avec ses variétés</p>
              <button 
                @click="openCreateArticleForm"
                class="mt-4 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition inline-flex items-center gap-2"
              >
                <i class="pi pi-plus"></i>
                <span>Créer un article</span>
              </button>
            </div>
            
            <!-- Articles List -->
            <div v-else class="space-y-3">
              <div class="flex items-center justify-between mb-4">
                <span class="text-sm text-gray-600">
                  <strong>{{ produitArticles.length }}</strong> article(s) trouvé(s)
                </span>
              </div>
              
              <div class="grid gap-3">
                <div
                  v-for="article in produitArticles"
                  :key="article.id"
                  class="border border-gray-200 rounded-lg p-4 hover:shadow-md transition group"
                >
                  <div class="flex items-start gap-4">
                    <!-- Image de l'article (mise en avant) -->
                    <div class="flex-shrink-0">
                      <div 
                        v-if="article.images && article.images.length > 0"
                        class="w-24 h-24 rounded-lg overflow-hidden border border-gray-200 shadow-sm"
                      >
                        <img 
                          :src="getImageUrl(article.images[0].path)" 
                          :alt="'Article #' + article.id"
                          class="w-full h-full object-cover"
                          @error="$event.target.src = 'https://via.placeholder.com/96x96?text=No+Image'"
                        />
                      </div>
                      <div v-else class="w-24 h-24 rounded-lg border-2 border-dashed border-gray-300 bg-gray-50 flex flex-col items-center justify-center">
                        <i class="pi pi-image text-2xl text-gray-300"></i>
                        <span class="text-xs text-gray-400 mt-1">Pas d'image</span>
                      </div>
                    </div>

                    <!-- Contenu principal -->
                    <div class="flex-1 min-w-0">
                      <!-- Variétés comme titre principal (tags colorés) -->
                      <div v-if="article.varietes && article.varietes.length > 0" class="flex flex-wrap gap-2 mb-3">
                        <span 
                          v-for="v in article.varietes" 
                          :key="v.id"
                          :style="getVarieteStyle(v)"
                          class="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium shadow-sm border"
                        >
                          <span class="opacity-70 mr-1">{{ v.typeVariete?.label }}:</span>
                          <span class="font-semibold">{{ v.valeur }}</span>
                        </span>
                      </div>
                      <div v-else class="text-gray-400 text-sm italic mb-3">
                        Aucune variété définie
                      </div>
                      
                      <!-- Infos essentielles : Prix achat, Prix vente, TVA -->
                      <div class="flex flex-wrap items-center gap-6 text-sm">
                        <div>
                          <span class="text-gray-400 text-xs uppercase tracking-wide">Prix achat</span>
                          <p class="text-gray-800 font-bold text-lg">
                            {{ article.prixachat ? article.prixachat.toLocaleString('fr-FR') : '-' }} <span class="text-xs font-normal text-gray-500">FCFA</span>
                          </p>
                        </div>
                        <div>
                          <span class="text-gray-400 text-xs uppercase tracking-wide">Prix vente</span>
                          <p class="text-green-600 font-bold text-lg">
                            {{ article.prixvente ? article.prixvente.toLocaleString('fr-FR') : '-' }} <span class="text-xs font-normal text-gray-500">FCFA</span>
                          </p>
                        </div>
                        <div>
                          <span class="text-gray-400 text-xs uppercase tracking-wide">TVA</span>
                          <p class="text-gray-800 font-bold text-lg">
                            {{ article.tva ? article.tva + '%' : '-' }}
                          </p>
                        </div>
                        <div v-if="article.promotion">
                          <span class="text-gray-400 text-xs uppercase tracking-wide">Promotion</span>
                          <p class="text-orange-600 font-bold text-lg flex items-center gap-1">
                            <i class="pi pi-tag text-sm"></i>
                            -{{ article.promotion.pourcentagereduction }}%
                          </p>
                        </div>
                      </div>

                      <!-- Statut discret -->
                      <div class="mt-3 flex items-center gap-3 text-xs text-gray-400">
                        <span>ID: {{ article.id }}</span>
                        <span :class="article.etat ? 'text-green-500' : 'text-gray-400'">
                          <i :class="article.etat ? 'pi pi-check-circle' : 'pi pi-times-circle'" class="mr-1"></i>
                          {{ article.etat ? 'Actif' : 'Inactif' }}
                        </span>
                      </div>
                    </div>

                    <!-- QR Code (petit format à droite) -->
                    <div v-if="article.qrcode" class="flex-shrink-0 text-center">
                      <img 
                        :src="'https://api.qrserver.com/v1/create-qr-code/?size=50x50&data=' + encodeURIComponent(article.qrcode)"
                        :alt="article.qrcode"
                        class="w-12 h-12 border border-gray-200 rounded"
                      />
                      <p class="text-[10px] text-gray-400 mt-1 font-mono truncate max-w-[50px]" :title="article.qrcode">
                        {{ article.qrcode.length > 6 ? article.qrcode.substring(0, 6) + '..' : article.qrcode }}
                      </p>
                    </div>
                    
                    <!-- Actions -->
                    <div class="flex flex-col gap-1">
                      <button
                        @click="showArticleDetails(article)"
                        class="p-2 text-gray-400 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition"
                        title="Voir les détails"
                      >
                        <i class="pi pi-eye"></i>
                      </button>
                      <button
                        @click="editArticle(article)"
                        class="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-600 rounded-lg transition"
                        title="Modifier"
                      >
                        <i class="pi pi-pencil"></i>
                      </button>
                      <button
                        @click="deleteArticle(article)"
                        class="p-2 text-gray-400 hover:bg-red-50 hover:text-red-600 rounded-lg transition"
                        title="Supprimer"
                      >
                        <i class="pi pi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Content: Formulaire de création d'article -->
          <div v-if="articleModalMode === 'create'" class="p-6 overflow-y-auto max-h-[65vh]">
            <div class="space-y-6">
              <!-- Section 1: Informations de base -->
              <div class="bg-gray-50 rounded-lg p-4">
                <h3 class="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <i class="pi pi-info-circle text-blue-600"></i>
                  Informations de l'article
                </h3>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Prix d'achat (FCFA) *</label>
                    <input
                      v-model.number="articleForm.prixachat"
                      type="number"
                      min="0"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">Prix de vente (FCFA) *</label>
                    <input
                      v-model.number="articleForm.prixvente"
                      type="number"
                      min="0"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">TVA (%)</label>
                    <input
                      v-model.number="articleForm.tva"
                      type="number"
                      min="0"
                      max="100"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      placeholder="18"
                    />
                  </div>
                  <div>
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      <i class="pi pi-tag text-orange-500 mr-1"></i>
                      Promotion
                    </label>
                    <select
                      v-model="articleForm.promotionId"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    >
                      <option :value="null">Aucune promotion</option>
                      <option 
                        v-for="promo in activePromotions" 
                        :key="promo.id" 
                        :value="promo.id"
                      >
                        {{ promo.titrepromotion }} (-{{ promo.pourcentagereduction }}%)
                      </option>
                    </select>
                  </div>
                  <div class="md:col-span-2">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      Code QR / Code-barres
                      <span class="text-xs text-gray-400 ml-1">(généré automatiquement si vide)</span>
                    </label>
                    <div class="flex gap-2">
                      <input
                        v-model="articleForm.qrcode"
                        type="text"
                        class="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        placeholder="Sera généré automatiquement"
                      />
                      <button
                        type="button"
                        @click="articleForm.qrcode = generateQRCode()"
                        class="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition flex items-center gap-2"
                      >
                        <i class="pi pi-sync"></i>
                        Générer
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Section 2: Variétés (si le produit en a) -->
              <div v-if="produitTypeVarietesForArticle.length > 0" class="bg-purple-50 rounded-lg p-4">
                <h3 class="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <i class="pi pi-palette text-purple-600"></i>
                  Variétés de l'article
                </h3>
                <p class="text-sm text-gray-600 mb-4">
                  Définissez les valeurs pour chaque type de variété du produit
                </p>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div v-for="typeVar in produitTypeVarietesForArticle" :key="typeVar.id">
                    <label class="block text-sm font-medium text-gray-700 mb-1">
                      {{ typeVar.label }} 
                      <span class="text-xs text-gray-400">({{ typeVar.typevaleur || 'texte' }})</span>
                    </label>
                    <input
                      v-model="articleVarietesValues[typeVar.id]"
                      :type="typeVar.typevaleur === 'nombre' ? 'number' : 'text'"
                      class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500"
                      :placeholder="'Ex: ' + (typeVar.label === 'Couleur' ? 'Noir' : typeVar.label === 'Taille' ? 'XL' : '...')"
                    />
                  </div>
                </div>
              </div>

              <!-- Section 3: Images -->
              <div class="bg-gray-50 rounded-lg p-4">
                <h3 class="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <i class="pi pi-images text-green-600"></i>
                  Images de l'article
                </h3>
                <p class="text-sm text-gray-600 mb-4">
                  {{ editingArticle ? 'Gérez les images de l\'article' : 'Ajoutez des photos pour illustrer l\'article (facultatif)' }}
                </p>
                
                <!-- Images existantes (mode modification) -->
                <div v-if="editingArticle && editingArticle.images && editingArticle.images.length > 0" class="mb-4">
                  <p class="text-xs text-gray-500 mb-2 font-medium">Images actuelles :</p>
                  <div class="flex flex-wrap gap-3">
                    <div 
                      v-for="img in editingArticle.images.filter(i => !imagesToDelete.includes(i.id))" 
                      :key="img.id"
                      class="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200 group"
                    >
                      <img :src="getImageUrl(img.path)" class="w-full h-full object-cover" />
                      <button
                        type="button"
                        @click="markImageForDeletion(img.id)"
                        class="absolute inset-0 bg-black bg-opacity-50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition"
                        title="Supprimer cette image"
                      >
                        <i class="pi pi-trash text-xl"></i>
                      </button>
                    </div>
                  </div>
                  <p v-if="imagesToDelete.length > 0" class="text-xs text-red-500 mt-2">
                    <i class="pi pi-info-circle mr-1"></i>
                    {{ imagesToDelete.length }} image(s) seront supprimée(s) à l'enregistrement
                  </p>
                </div>
                
                <!-- Nouvelles images sélectionnées -->
                <div v-if="articleImagesToUpload.length > 0" class="mb-4">
                  <p class="text-xs text-gray-500 mb-2 font-medium">Nouvelles images à ajouter :</p>
                  <div class="flex flex-wrap gap-3">
                    <div 
                      v-for="(img, idx) in articleImagesToUpload" 
                      :key="idx"
                      class="relative w-24 h-24 rounded-lg overflow-hidden border border-green-300 bg-green-50"
                    >
                      <img :src="img.preview" class="w-full h-full object-cover" />
                      <button
                        type="button"
                        @click="removeImageToUpload(idx)"
                        class="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full text-xs hover:bg-red-600"
                      >
                        <i class="pi pi-times"></i>
                      </button>
                    </div>
                  </div>
                </div>
                
                <!-- Bouton ajouter image -->
                <button
                  type="button"
                  @click="selectImagesToUpload"
                  class="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-green-500 hover:text-green-600 hover:bg-green-50 transition flex items-center justify-center gap-2"
                >
                  <i class="pi pi-plus"></i>
                  <span>Ajouter des images</span>
                </button>
              </div>
            </div>
          </div>
          
          <!-- Footer -->
          <div class="bg-gray-50 px-6 py-4 border-t flex justify-between">
            <button
              v-if="articleModalMode === 'create'"
              @click="articleModalMode = 'list'"
              class="px-5 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition"
            >
              Annuler
            </button>
            <div v-else></div>
            
            <div class="flex gap-3">
              <button
                @click="closeArticlesModal"
                class="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
              >
                Fermer
              </button>
              <button
                v-if="articleModalMode === 'create'"
                @click="saveArticle"
                :disabled="savingArticle || !articleForm.prixvente"
                class="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50 flex items-center gap-2"
              >
                <i v-if="savingArticle" class="pi pi-spin pi-spinner"></i>
                <span>{{ savingArticle ? 'Création...' : 'Créer l\'article' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Détails Article -->
      <div v-if="showArticleDetailModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div class="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
          <!-- Header -->
          <div class="bg-gray-800 px-6 py-4 flex items-center justify-between">
            <div class="flex items-center gap-3">
              <i class="pi pi-info-circle text-white text-2xl"></i>
              <div>
                <h2 class="text-xl font-semibold text-white">Détails de l'article #{{ selectedArticleForDetail?.id }}</h2>
                <p class="text-gray-300 text-sm">{{ selectedProduitForArticles?.designation }}</p>
              </div>
            </div>
            <button 
              @click="closeArticleDetailModal"
              class="text-white hover:bg-white/20 rounded-full p-2 transition"
            >
              <i class="pi pi-times text-lg"></i>
            </button>
          </div>
          
          <!-- Content -->
          <div class="p-6 overflow-y-auto max-h-[70vh]">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <!-- Colonne gauche: Images -->
              <div>
                <h3 class="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                  <i class="pi pi-images text-blue-600"></i>
                  Images
                </h3>
                
                <!-- Image principale -->
                <div v-if="selectedArticleForDetail?.images?.length > 0" class="space-y-3">
                  <div class="aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                    <img 
                      :src="getImageUrl(selectedArticleForDetail.images[selectedImageIndex || 0]?.path)"
                      class="w-full h-full object-contain"
                      @error="$event.target.src = 'https://via.placeholder.com/400x400?text=Image+non+disponible'"
                    />
                  </div>
                  <!-- Thumbnails -->
                  <div v-if="selectedArticleForDetail.images.length > 1" class="flex gap-2 overflow-x-auto pb-2">
                    <button
                      v-for="(img, idx) in selectedArticleForDetail.images"
                      :key="img.id"
                      @click="selectedImageIndex = idx"
                      :class="[
                        'w-16 h-16 rounded-lg overflow-hidden border-2 flex-shrink-0 transition',
                        selectedImageIndex === idx ? 'border-blue-500' : 'border-gray-200 hover:border-gray-400'
                      ]"
                    >
                      <img :src="getImageUrl(img.path)" class="w-full h-full object-cover" />
                    </button>
                  </div>
                </div>
                <div v-else class="aspect-square rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
                  <div class="text-center text-gray-400">
                    <i class="pi pi-image text-5xl mb-2"></i>
                    <p>Aucune image</p>
                  </div>
                </div>
              </div>
              
              <!-- Colonne droite: Infos -->
              <div class="space-y-6">
                <!-- QR Code -->
                <div v-if="selectedArticleForDetail?.qrcode" class="bg-gray-50 rounded-lg p-4">
                  <h3 class="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <i class="pi pi-qrcode text-gray-600"></i>
                    Code QR
                  </h3>
                  <div class="flex items-center gap-4">
                    <img 
                      :src="'https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=' + encodeURIComponent(selectedArticleForDetail.qrcode)"
                      class="w-28 h-28 border border-gray-200 rounded-lg bg-white p-1"
                    />
                    <div>
                      <p class="font-mono text-sm text-gray-700 break-all">{{ selectedArticleForDetail.qrcode }}</p>
                      <button
                        @click="copyToClipboard(selectedArticleForDetail.qrcode)"
                        class="mt-2 text-xs text-blue-600 hover:underline flex items-center gap-1"
                      >
                        <i class="pi pi-copy"></i>
                        Copier
                      </button>
                    </div>
                  </div>
                </div>
                
                <!-- Variétés -->
                <div v-if="selectedArticleForDetail?.varietes?.length > 0">
                  <h3 class="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <i class="pi pi-palette text-purple-600"></i>
                    Variétés
                  </h3>
                  <div class="flex flex-wrap gap-2">
                    <span 
                      v-for="(v, idx) in selectedArticleForDetail.varietes" 
                      :key="v.id"
                      :class="[
                        'inline-flex items-center px-4 py-2 rounded-lg text-base font-semibold',
                        idx % 4 === 0 ? 'bg-blue-100 text-blue-800' :
                        idx % 4 === 1 ? 'bg-purple-100 text-purple-800' :
                        idx % 4 === 2 ? 'bg-amber-100 text-amber-800' :
                        'bg-emerald-100 text-emerald-800'
                      ]"
                    >
                      <span class="opacity-60 mr-2">{{ v.typeVariete?.label }}:</span>
                      <span class="font-bold">{{ v.valeur }}</span>
                    </span>
                  </div>
                </div>
                
                <!-- Prix et infos -->
                <div>
                  <h3 class="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <i class="pi pi-tag text-green-600"></i>
                    Informations tarifaires
                  </h3>
                  <div class="grid grid-cols-2 gap-4">
                    <div class="bg-gray-50 rounded-lg p-3">
                      <p class="text-xs text-gray-500">Prix de vente</p>
                      <p class="text-xl font-bold text-gray-900">
                        {{ selectedArticleForDetail?.prixvente?.toLocaleString('fr-FR') || '-' }} <span class="text-sm font-normal">FCFA</span>
                      </p>
                    </div>
                    <div class="bg-gray-50 rounded-lg p-3">
                      <p class="text-xs text-gray-500">Prix d'achat</p>
                      <p class="text-xl font-bold text-gray-900">
                        {{ selectedArticleForDetail?.prixachat?.toLocaleString('fr-FR') || '-' }} <span class="text-sm font-normal">FCFA</span>
                      </p>
                    </div>
                    <div class="bg-gray-50 rounded-lg p-3">
                      <p class="text-xs text-gray-500">TVA</p>
                      <p class="text-xl font-bold text-gray-900">
                        {{ selectedArticleForDetail?.tva || 0 }}%
                      </p>
                    </div>
                    <div class="bg-gray-50 rounded-lg p-3">
                      <p class="text-xs text-gray-500">Quantité disponible</p>
                      <p class="text-xl font-bold text-gray-900">
                        {{ selectedArticleForDetail?.quantitedisponible ?? 0 }}
                      </p>
                    </div>
                  </div>
                </div>
                
                <!-- Statut -->
                <div>
                  <h3 class="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                    <i class="pi pi-info text-gray-600"></i>
                    Statut
                  </h3>
                  <div class="flex items-center gap-4">
                    <span :class="[
                      'px-3 py-1 rounded-full text-sm font-medium',
                      selectedArticleForDetail?.etat ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
                    ]">
                      {{ selectedArticleForDetail?.etat ? 'Actif' : 'Inactif' }}
                    </span>
                    <span class="text-sm text-gray-500">
                      Créé le {{ formatDate(selectedArticleForDetail?.datecreation) }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- Footer -->
          <div class="bg-gray-50 px-6 py-4 border-t flex justify-end gap-3">
            <button
              @click="editArticle(selectedArticleForDetail); closeArticleDetailModal()"
              class="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition flex items-center gap-2"
            >
              <i class="pi pi-pencil"></i>
              Modifier
            </button>
            <button
              @click="closeArticleDetailModal"
              class="px-5 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>

    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import catalogueService from '@/services/inventory/catalogueService'
import familleService from '@/services/inventory/familleService'
import produitService from '@/services/inventory/produitService'
import typeVarieteService from '@/services/inventory/typeVarieteService'
import produitTypeVarieteService from '@/services/inventory/produitTypeVarieteService'
import articleService from '@/services/inventory/articleService'
import varieteService from '@/services/inventory/varieteService'
import lotService from '@/services/inventory/lotService'
import imageService from '@/services/imageService'
import promotionService from '@/services/inventory/promotionService'
import { useNotification } from '@/composables/useNotification'
import { useConfirmDialog } from '@/composables/useConfirmDialog'

const router = useRouter()
const { success, error: showError, handleError } = useNotification()
const { confirmDelete } = useConfirmDialog()

// État
const loading = ref(false)
const saving = ref(false)
const creatingVariete = ref(false)

// Modal de confirmation suppression avec détails lots
const showDeleteConfirmModal = ref(false)
const produitToDelete = ref(null)
const lotsToDelete = ref([])
const loadingLots = ref(false)
const deleting = ref(false)

// Modal Articles du produit
const showArticlesModal = ref(false)
const selectedProduitForArticles = ref(null)
const produitArticles = ref([])
const loadingArticles = ref(false)
const articleModalMode = ref('list') // 'list' ou 'create'
const savingArticle = ref(false)
const editingArticle = ref(null)

// Formulaire Article
const articleForm = ref({
  prixachat: null,
  prixvente: null,
  tva: 18,
  qrcode: '',
  promotionId: null
})
const articleVarietesValues = ref({}) // Map: typeVarieteId -> valeur
const articleImagesToUpload = ref([]) // Images à uploader lors de la création
const imagesToDelete = ref([]) // IDs des images à supprimer lors de la modification

// Promotions disponibles
const promotions = ref([])

// Promotions actives (en cours de validité)
const activePromotions = computed(() => {
  const now = new Date()
  return promotions.value.filter(promo => {
    if (!promo.datedebut || !promo.datefin) return true
    const debut = new Date(promo.datedebut)
    const fin = new Date(promo.datefin)
    return now >= debut && now <= fin
  })
})

// Modal Détails Article
const showArticleDetailModal = ref(false)
const selectedArticleForDetail = ref(null)
const selectedImageIndex = ref(0)
const articleImages = ref([])
const loadingArticleImages = ref(false)

// Données pour le formulaire article
const produitTypeVarietesForArticle = ref([])

// Données
const catalogues = ref([])
const familles = ref([])
const produits = ref([])
const varietes = ref([]) // TypeVariete = Variétés (table typevariete)
const produitVarietes = ref({}) // Map: produitId -> [variete, ...]
const produitArticlesCount = ref({}) // Map: produitId -> nombre d'articles

// Sélection cascade
const selectedCatalogue = ref(null)
const selectedFamille = ref(null)

// Modal Produit
const showProduitModal = ref(false)
const editingProduit = ref(null)
const produitForm = ref({
  designation: '',
  codedescription: '',
  etat: true
})

// Variétés dans le modal
const selectedVarieteIds = ref([])
const newVarieteLabel = ref('')
const newVarieteType = ref('texte')

// Computed - Familles filtrées par catalogue sélectionné
const filteredFamilles = computed(() => {
  if (!selectedCatalogue.value) return []
  return familles.value.filter(f => f.catalogue?.id === selectedCatalogue.value.id)
})

// Computed - Produits filtrés par famille sélectionnée
const filteredProduits = computed(() => {
  if (!selectedFamille.value) return []
  return produits.value.filter(p => p.famille?.id === selectedFamille.value.id)
})

// Computed - Variétés disponibles (non encore associées au produit en cours)
const availableVarietes = computed(() => {
  return varietes.value.filter(v => !selectedVarieteIds.value.includes(v.id))
})

// Méthodes
const loadData = async () => {
  loading.value = true
  try {
    const [catRes, famRes, prodRes, varRes, promoRes] = await Promise.all([
      catalogueService.getAll(),
      familleService.getAll(),
      produitService.getAll(),
      typeVarieteService.getAll(),
      promotionService.getAll()
    ])
    catalogues.value = catRes.data || []
    familles.value = famRes.data || []
    produits.value = prodRes.data || []
    varietes.value = varRes.data || []
    promotions.value = promoRes.data || []
    
    // Charger les variétés et le comptage d'articles pour chaque produit
    await Promise.all([
      loadAllProduitVarietes(),
      loadAllProduitArticlesCount()
    ])
  } catch (error) {
    console.error('Erreur chargement:', error)
    showError('Erreur lors du chargement des données')
  } finally {
    loading.value = false
  }
}

// Charger le nombre d'articles pour chaque produit
const loadAllProduitArticlesCount = async () => {
  try {
    // Charger tous les articles une seule fois
    const articlesRes = await articleService.getAll()
    const allArticles = articlesRes.data || []
    
    // Compter par produit
    const countMap = {}
    produits.value.forEach(prod => {
      countMap[prod.id] = allArticles.filter(a => a.produit?.id === prod.id).length
    })
    produitArticlesCount.value = countMap
  } catch (e) {
    console.error('Erreur chargement articles count:', e)
    produitArticlesCount.value = {}
  }
}

// Générer un code QR unique
const generateQRCode = () => {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `ART-${timestamp}-${random}`
}

const loadAllProduitVarietes = async () => {
  const map = {}
  for (const prod of produits.value) {
    try {
      const res = await produitTypeVarieteService.getByProduitId(prod.id)
      map[prod.id] = res.data || []
    } catch (e) {
      map[prod.id] = []
    }
  }
  produitVarietes.value = map
}

const getProduitVarietes = (produitId) => {
  return produitVarietes.value[produitId] || []
}

const getFamillesByCatalogue = (catalogueId) => {
  return familles.value.filter(f => f.catalogue?.id === catalogueId)
}

const getProduitsByFamille = (familleId) => {
  return produits.value.filter(p => p.famille?.id === familleId)
}

// Obtenir le label d'une variété par son ID
const getVarieteLabel = (varId) => {
  const v = varietes.value.find(x => x.id === varId)
  return v?.label || 'N/A'
}

// Sélection cascade
const selectCatalogue = (cat) => {
  selectedCatalogue.value = cat
  selectedFamille.value = null // Reset famille quand on change de catalogue
}

const selectFamille = (fam) => {
  selectedFamille.value = fam
}

// Ouvrir le modal des articles du produit
const viewArticles = async (produit) => {
  selectedProduitForArticles.value = produit
  showArticlesModal.value = true
  articleModalMode.value = 'list'
  loadingArticles.value = true
  produitArticles.value = []
  
  try {
    // Charger les types de variétés du produit
    const typeVarRes = await produitTypeVarieteService.getByProduitId(produit.id)
    produitTypeVarietesForArticle.value = typeVarRes.data || []
    
    // Récupérer les articles du produit directement
    const articlesRes = await articleService.getByProduit(produit.id)
    produitArticles.value = articlesRes.data || []
  } catch (error) {
    handleError(error, 'Erreur lors du chargement des articles')
  } finally {
    loadingArticles.value = false
  }
}

// Ouvrir le formulaire de création d'article
const openCreateArticleForm = () => {
  articleModalMode.value = 'create'
  editingArticle.value = null
  articleForm.value = {
    prixachat: null,
    prixvente: null,
    tva: 18,
    qrcode: ''
  }
  // Reset les valeurs des variétés
  articleVarietesValues.value = {}
  produitTypeVarietesForArticle.value.forEach(tv => {
    articleVarietesValues.value[tv.id] = ''
  })
  // Reset les images à uploader
  articleImagesToUpload.value = []
}

// Modifier un article existant
const editArticle = (article) => {
  articleModalMode.value = 'create'
  editingArticle.value = article
  articleForm.value = {
    prixachat: article.prixachat,
    prixvente: article.prixvente,
    tva: article.tva,
    qrcode: article.qrcode || '',
    promotionId: article.promotion?.id || null
  }
  // Charger les valeurs des variétés existantes
  articleVarietesValues.value = {}
  if (article.varietes) {
    article.varietes.forEach(v => {
      if (v.typeVariete) {
        articleVarietesValues.value[v.typeVariete.id] = v.valeur
      }
    })
  }
  // Reset les images à uploader et à supprimer
  articleImagesToUpload.value = []
  imagesToDelete.value = []
}

// Supprimer un article
const deleteArticle = async (article) => {
  const confirmed = await confirmDelete(
    'Supprimer l\'article',
    `Êtes-vous sûr de vouloir supprimer l'article #${article.id} ?`
  )
  if (!confirmed) return
  
  try {
    await articleService.delete(article.id)
    success('Article supprimé avec succès')
    // Recharger les articles
    const articlesRes = await articleService.getByProduit(selectedProduitForArticles.value.id)
    produitArticles.value = articlesRes.data || []
    // Mettre à jour le compteur
    produitArticlesCount.value[selectedProduitForArticles.value.id] = produitArticles.value.length
  } catch (error) {
    handleError(error, 'Erreur lors de la suppression de l\'article')
  }
}

// Gestion des images
const getImageUrl = (path) => {
  return imageService.getImageUrl(path)
}

// Style des variétés (couleurs pour type couleur, gris pour les autres)
const getVarieteStyle = (variete) => {
  if (!variete?.typeVariete?.label) {
    return { backgroundColor: '#f3f4f6', color: '#374151', borderColor: '#d1d5db' }
  }
  
  const typeName = variete.typeVariete.label.toLowerCase()
  
  // Si c'est un type couleur, utiliser la valeur comme couleur de fond
  if (typeName.includes('couleur') || typeName.includes('color')) {
    const colorValue = variete.valeur?.toLowerCase() || ''
    // Vérifier si c'est un code hex ou un nom de couleur valide
    const isHex = /^#[0-9A-Fa-f]{6}$/.test(colorValue) || /^#[0-9A-Fa-f]{3}$/.test(colorValue)
    const isColorName = ['rouge', 'bleu', 'vert', 'jaune', 'noir', 'blanc', 'orange', 'rose', 'violet', 'gris', 'marron', 'beige', 'red', 'blue', 'green', 'yellow', 'black', 'white', 'pink', 'purple', 'gray', 'brown'].includes(colorValue)
    
    if (isHex) {
      const luminance = getLuminance(colorValue)
      return { 
        backgroundColor: colorValue, 
        color: luminance > 0.5 ? '#000000' : '#ffffff',
        borderColor: luminance > 0.5 ? '#d1d5db' : colorValue
      }
    } else if (isColorName) {
      const colorMap = {
        'rouge': '#ef4444', 'red': '#ef4444',
        'bleu': '#3b82f6', 'blue': '#3b82f6',
        'vert': '#22c55e', 'green': '#22c55e',
        'jaune': '#eab308', 'yellow': '#eab308',
        'noir': '#1f2937', 'black': '#1f2937',
        'blanc': '#f9fafb', 'white': '#f9fafb',
        'orange': '#f97316',
        'rose': '#ec4899', 'pink': '#ec4899',
        'violet': '#8b5cf6', 'purple': '#8b5cf6',
        'gris': '#6b7280', 'gray': '#6b7280',
        'marron': '#92400e', 'brown': '#92400e',
        'beige': '#d4c4a8'
      }
      const bgColor = colorMap[colorValue] || '#f3f4f6'
      const luminance = getLuminance(bgColor)
      return { 
        backgroundColor: bgColor, 
        color: luminance > 0.5 ? '#000000' : '#ffffff',
        borderColor: luminance > 0.5 ? '#d1d5db' : bgColor
      }
    }
  }
  
  // Pour les autres types, fond gris neutre
  return { backgroundColor: '#f3f4f6', color: '#374151', borderColor: '#e5e7eb' }
}

const getLuminance = (hexColor) => {
  if (!hexColor || !hexColor.startsWith('#')) return 0.5
  const hex = hexColor.replace('#', '')
  const r = parseInt(hex.length === 3 ? hex[0]+hex[0] : hex.substring(0, 2), 16)
  const g = parseInt(hex.length === 3 ? hex[1]+hex[1] : hex.substring(2, 4), 16)
  const b = parseInt(hex.length === 3 ? hex[2]+hex[2] : hex.substring(4, 6), 16)
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255
}

const openImageUpload = (article) => {
  // Créer un input file caché
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.onchange = async (e) => {
    const file = e.target.files[0]
    if (file) {
      await uploadImage(article.id, file)
    }
  }
  input.click()
}

const uploadImage = async (articleId, file) => {
  try {
    await imageService.uploadAndSave(articleId, file)
    success('Image ajoutée avec succès')
    // Recharger les articles pour voir la nouvelle image
    const articlesRes = await articleService.getByProduit(selectedProduitForArticles.value.id)
    produitArticles.value = articlesRes.data || []
    // Mettre à jour le modal de détail si ouvert
    if (selectedArticleForDetail.value && selectedArticleForDetail.value.id === articleId) {
      selectedArticleForDetail.value = produitArticles.value.find(a => a.id === articleId)
    }
  } catch (error) {
    handleError(error, 'Erreur lors de l\'upload de l\'image')
  }
}

// Sélectionner des images pour l'upload lors de la création
const selectImagesToUpload = () => {
  const input = document.createElement('input')
  input.type = 'file'
  input.accept = 'image/*'
  input.multiple = true
  input.onchange = (e) => {
    const files = Array.from(e.target.files)
    files.forEach(file => {
      const reader = new FileReader()
      reader.onload = (e) => {
        articleImagesToUpload.value.push({
          file: file,
          preview: e.target.result
        })
      }
      reader.readAsDataURL(file)
    })
  }
  input.click()
}

// Supprimer une image de la liste d'upload
const removeImageToUpload = (idx) => {
  articleImagesToUpload.value.splice(idx, 1)
}

// Marquer une image existante pour suppression
const markImageForDeletion = (imageId) => {
  if (!imagesToDelete.value.includes(imageId)) {
    imagesToDelete.value.push(imageId)
  }
}

// Modal détails article - fonctions
const showArticleDetails = (article) => {
  selectedArticleForDetail.value = article
  selectedImageIndex.value = 0
  showArticleDetailModal.value = true
}

const closeArticleDetailModal = () => {
  showArticleDetailModal.value = false
  selectedArticleForDetail.value = null
  selectedImageIndex.value = 0
}

// Copier dans le presse-papier
const copyToClipboard = (text) => {
  navigator.clipboard.writeText(text)
  success('Copié dans le presse-papier')
}

// Formater une date
const formatDate = (date) => {
  if (!date) return '-'
  return new Date(date).toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric'
  })
}

// Sauvegarder l'article (création ou modification)
const saveArticle = async () => {
  if (!articleForm.value.prixvente) {
    showError('Le prix de vente est obligatoire')
    return
  }
  
  savingArticle.value = true
  
  try {
    let articleId
    
    if (editingArticle.value) {
      // Modification
      const articleData = {
        ...editingArticle.value,
        prixachat: articleForm.value.prixachat,
        prixvente: articleForm.value.prixvente,
        tva: articleForm.value.tva,
        qrcode: articleForm.value.qrcode || editingArticle.value.qrcode,
        promotion: articleForm.value.promotionId ? { id: articleForm.value.promotionId } : null
      }
      const res = await articleService.update(editingArticle.value.id, articleData)
      articleId = res.data.id
      success('Article modifié avec succès')
    } else {
      // Création
      // Générer un QR code unique si non fourni
      const qrcode = articleForm.value.qrcode || generateQRCode()
      
      const articleData = {
        produit: { id: selectedProduitForArticles.value.id },
        prixachat: articleForm.value.prixachat,
        prixvente: articleForm.value.prixvente,
        tva: articleForm.value.tva,
        qrcode: qrcode,
        etat: true,
        statut: true,
        quantiteinitial: 0,
        quantitedisponible: 0,
        promotion: articleForm.value.promotionId ? { id: articleForm.value.promotionId } : null
      }
      
      const res = await articleService.create(articleData)
      articleId = res.data.id
      
      // Créer les variétés associées
      for (const [typeVarId, valeur] of Object.entries(articleVarietesValues.value)) {
        // Convertir en string pour éviter l'erreur .trim() sur les nombres
        const valeurStr = String(valeur || '').trim()
        if (valeurStr) {
          try {
            await varieteService.create({
              article: { id: articleId },
              typeVariete: { id: parseInt(typeVarId) },
              valeur: valeurStr,
              etat: true
            })
          } catch (e) {
            console.error('Erreur création variété:', e)
          }
        }
      }
      
      success('Article créé avec succès')
    }
    
    // Supprimer les images marquées pour suppression (mode modification)
    if (imagesToDelete.value.length > 0) {
      for (const imageId of imagesToDelete.value) {
        try {
          await imageService.delete(imageId)
        } catch (e) {
          console.error('Erreur suppression image:', e)
        }
      }
      imagesToDelete.value = []
    }
    
    // Uploader les nouvelles images sélectionnées
    if (articleImagesToUpload.value.length > 0) {
      for (const img of articleImagesToUpload.value) {
        try {
          await imageService.uploadAndSave(articleId, img.file)
        } catch (e) {
          console.error('Erreur upload image:', e)
        }
      }
      articleImagesToUpload.value = []
    }
    
    // Recharger les articles
    const articlesRes = await articleService.getByProduit(selectedProduitForArticles.value.id)
    produitArticles.value = articlesRes.data || []
    
    // Mettre à jour le compteur
    produitArticlesCount.value[selectedProduitForArticles.value.id] = produitArticles.value.length
    
    // Retourner à la liste
    articleModalMode.value = 'list'
    
  } catch (error) {
    handleError(error, 'Erreur lors de la sauvegarde de l\'article')
  } finally {
    savingArticle.value = false
  }
}

// Fermer le modal des articles
const closeArticlesModal = () => {
  showArticlesModal.value = false
  selectedProduitForArticles.value = null
  produitArticles.value = []
  articleModalMode.value = 'list'
  articleImagesToUpload.value = []
}

// Naviguer vers l'article (ouvrir ArticlesView avec cet article)
const goToArticle = (article) => {
  router.push({ 
    path: '/inventory/articles',
    query: { articleId: article.id }
  })
}

// Créer une nouvelle variété ET l'ajouter au produit
const createAndAddVariete = async () => {
  if (!newVarieteLabel.value.trim()) return
  
  creatingVariete.value = true
  try {
    const res = await typeVarieteService.create({
      label: newVarieteLabel.value.trim(),
      typevaleur: newVarieteType.value,
      etat: true
    })
    
    // Ajouter la nouvelle variété à la liste globale et la sélectionner pour ce produit
    const newVar = res.data
    varietes.value.push(newVar)
    selectedVarieteIds.value.push(newVar.id)
    
    // Reset le formulaire
    newVarieteLabel.value = ''
    newVarieteType.value = 'texte'
  } catch (error) {
    console.error('Erreur création variété:', error)
    handleError(error, 'Erreur lors de la création de la variété')
  } finally {
    creatingVariete.value = false
  }
}

// Ajouter une variété existante au produit
const addExistingVarieteToProduct = (varId) => {
  if (!selectedVarieteIds.value.includes(varId)) {
    selectedVarieteIds.value.push(varId)
  }
}

// Retirer une variété du produit
const removeVarieteFromProduct = (varId) => {
  selectedVarieteIds.value = selectedVarieteIds.value.filter(id => id !== varId)
}

// Style pour le type de variété
const getTypeClass = (type) => {
  switch (type) {
    case 'nombre': return 'bg-blue-100 text-blue-700'
    case 'liste': return 'bg-green-100 text-green-700'
    case 'booleen': return 'bg-orange-100 text-orange-700'
    default: return 'bg-gray-100 text-gray-700'
  }
}

// Fermer le modal produit
const closeProduitModal = () => {
  showProduitModal.value = false
  editingProduit.value = null
  selectedVarieteIds.value = []
  newVarieteLabel.value = ''
  newVarieteType.value = 'texte'
  produitForm.value = { designation: '', codedescription: '', etat: true }
}

// CRUD Produit
const openProduitModal = (produit = null) => {
  editingProduit.value = produit
  newVarieteLabel.value = ''
  newVarieteType.value = 'texte'
  
  if (produit) {
    produitForm.value = {
      designation: produit.designation || '',
      codedescription: produit.codedescription || '',
      etat: produit.etat !== false
    }
    // Pré-sélectionner les variétés déjà associées
    const existing = produitVarietes.value[produit.id] || []
    selectedVarieteIds.value = existing.map(pv => pv.id).filter(Boolean)
  } else {
    produitForm.value = { 
      designation: '', 
      codedescription: '', 
      etat: true 
    }
    selectedVarieteIds.value = []
  }
  showProduitModal.value = true
}

const saveProduit = async () => {
  saving.value = true
  try {
    const data = {
      famille: selectedFamille.value,
      designation: produitForm.value.designation,
      codedescription: produitForm.value.codedescription,
      etat: produitForm.value.etat
    }
    
    let produitId
    let savedProduit
    
    if (editingProduit.value) {
      // En modification, garder la famille existante
      data.famille = editingProduit.value.famille
      const res = await produitService.update(editingProduit.value.id, data)
      savedProduit = res.data
      produitId = editingProduit.value.id
      
      // Mettre à jour le produit dans la liste locale
      const index = produits.value.findIndex(p => p.id === produitId)
      if (index !== -1) {
        produits.value[index] = { ...produits.value[index], ...data }
      }
    } else {
      const res = await produitService.create(data)
      savedProduit = res.data
      produitId = res.data.id
      
      // Ajouter le nouveau produit à la liste locale
      produits.value.unshift(savedProduit)
    }
    
    // Sauvegarder les variétés associées au produit
    if (produitId) {
      await produitTypeVarieteService.assignTypesToProduit(produitId, selectedVarieteIds.value)
      
      // Mettre à jour le cache des variétés pour ce produit
      const selectedVars = varietes.value.filter(v => selectedVarieteIds.value.includes(v.id))
      produitVarietes.value[produitId] = selectedVars
    }
    
    closeProduitModal()
    success(editingProduit.value ? 'Produit modifié avec succès' : 'Produit créé avec succès')
  } catch (err) {
    handleError(err, 'Erreur lors de la sauvegarde du produit')
  } finally {
    saving.value = false
  }
}

const deleteProduit = async (produit) => {
  // Afficher modal de confirmation avec chargement des lots
  produitToDelete.value = produit
  loadingLots.value = true
  showDeleteConfirmModal.value = true
  
  try {
    const res = await lotService.getByProduit(produit.id)
    lotsToDelete.value = res.data || []
  } catch (err) {
    console.error('Erreur chargement lots:', err)
    lotsToDelete.value = []
  } finally {
    loadingLots.value = false
  }
}

const closeDeleteModal = () => {
  showDeleteConfirmModal.value = false
  produitToDelete.value = null
  lotsToDelete.value = []
}

const confirmDeleteProduit = async () => {
  if (!produitToDelete.value) return
  
  deleting.value = true
  try {
    await produitService.delete(produitToDelete.value.id)
    // Retirer le produit de la liste locale
    produits.value = produits.value.filter(p => p.id !== produitToDelete.value.id)
    // Nettoyer les variétés associées du cache
    delete produitVarietes.value[produitToDelete.value.id]
    success('Produit et ses lots supprimés avec succès')
    closeDeleteModal()
  } catch (err) {
    handleError(err, 'Erreur lors de la suppression du produit')
  } finally {
    deleting.value = false
  }
}

const isExpired = (dateStr) => {
  if (!dateStr) return false
  try {
    return new Date(dateStr) < new Date()
  } catch {
    return false
  }
}

onMounted(() => {
  loadData()
})
</script>

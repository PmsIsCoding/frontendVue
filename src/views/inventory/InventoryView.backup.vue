<template>
  <DashboardLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Gestion Inventaire</h1>
          <p class="text-sm text-gray-600 mt-1">Gérez vos catalogues, stocks et articles</p>
        </div>
      </div>

      <!-- Tabs -->
      <div class="bg-white rounded-lg shadow">
        <div class="border-b">
          <nav class="flex -mb-px">
            <button
              @click="activeTab = 'catalogues'"
              :class="[
                'px-6 py-3 text-sm font-medium border-b-2 transition',
                activeTab === 'catalogues'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              <i class="pi pi-book mr-2"></i>
              Catalogues & Produits
            </button>
            <button
              @click="activeTab = 'stocks'"
              :class="[
                'px-6 py-3 text-sm font-medium border-b-2 transition',
                activeTab === 'stocks'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              <i class="pi pi-inbox mr-2"></i>
              Stocks & Lots
            </button>
            <button
              @click="activeTab = 'articles'"
              :class="[
                'px-6 py-3 text-sm font-medium border-b-2 transition',
                activeTab === 'articles'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              <i class="pi pi-shopping-bag mr-2"></i>
              Articles & Variétés
            </button>
            <button
              @click="activeTab = 'config'"
              :class="[
                'px-6 py-3 text-sm font-medium border-b-2 transition',
                activeTab === 'config'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              ]"
            >
              <i class="pi pi-cog mr-2"></i>
              Configuration
            </button>
          </nav>
        </div>
      </div>

      <!-- Tab Catalogues & Produits -->
      <div v-show="activeTab === 'catalogues'" class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Colonne 1: Catalogues -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3 flex items-center justify-between">
            <div>
              <h3 class="font-semibold text-gray-900">Catalogues</h3>
              <p class="text-xs text-gray-500 mt-0.5">{{ catalogues.length }} catalogue(s)</p>
            </div>
            <button
              @click="openCatalogueModal()"
              class="px-3 py-1.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700 transition"
            >
              <i class="pi pi-plus mr-1"></i>
              Nouveau
            </button>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="catalogues.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-book text-4xl mb-4"></i>
              <p>Aucun catalogue</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="catalogue in catalogues"
                :key="catalogue.id"
                @click="selectCatalogue(catalogue)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedCatalogue?.id === catalogue.id
                    ? 'bg-blue-50 border-blue-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ catalogue.label }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ catalogue.reference }}</p>
                    <p v-if="catalogue.description" class="text-xs text-gray-500 mt-1 line-clamp-2">{{ catalogue.description }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openCatalogueModal(catalogue)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteCatalogue(catalogue.id)"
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

        <!-- Colonne 2: Familles -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3">
            <div class="flex items-center justify-between mb-2">
              <div>
                <h3 class="font-semibold text-gray-900">Familles</h3>
                <p v-if="selectedCatalogue" class="text-xs text-gray-600 mt-1">
                  Catalogue: {{ selectedCatalogue.label }}
                </p>
              </div>
              <button
                @click="openFamilleModal()"
                :disabled="!selectedCatalogue"
                class="px-3 py-1.5 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouveau
              </button>
            </div>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="!selectedCatalogue" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez un catalogue</p>
            </div>

            <div v-else-if="filteredFamilles.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-sitemap text-4xl mb-4"></i>
              <p>Aucune famille</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="famille in filteredFamilles"
                :key="famille.id"
                @click="selectFamille(famille)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedFamille?.id === famille.id
                    ? 'bg-green-50 border-green-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ famille.label }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ famille.reference }}</p>
                    <p v-if="famille.description" class="text-xs text-gray-500 mt-1 line-clamp-2">{{ famille.description }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openFamilleModal(famille)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteFamille(famille.id)"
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

        <!-- Colonne 3: Produits -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3">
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
                class="px-3 py-1.5 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouveau
              </button>
            </div>
          </div>

          <div class="p-4 max-h-[calc(100vh-280px)] overflow-y-auto">
            <div v-if="!selectedFamille" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez une famille</p>
            </div>

            <div v-else-if="filteredProduits.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-tag text-4xl mb-4"></i>
              <p>Aucun produit</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="produit in filteredProduits"
                :key="produit.id"
                class="p-3 rounded-lg border hover:bg-gray-50 border-gray-200 transition"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ produit.designation }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ produit.codeqr }}</p>
                    <div class="flex items-center gap-3 mt-2 text-xs">
                      <span class="text-green-600 font-semibold">{{ formatCurrency(produit.prixunitair) }}</span>
                      <span class="text-gray-500">Seuil: {{ produit.seuilalert }}</span>
                    </div>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openProduitModal(produit)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteProduit(produit.id)"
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

      <!-- Tab Stocks & Lots -->
      <div v-show="activeTab === 'stocks'" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Colonne 1: Stocks -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3 flex items-center justify-between">
            <div>
              <h3 class="font-semibold text-gray-900">Stocks</h3>
              <p class="text-xs text-gray-500 mt-0.5">{{ stocks.length }} stock(s)</p>
            </div>
            <button
              @click="openStockModal()"
              class="px-3 py-1.5 bg-teal-600 text-white text-sm rounded-lg hover:bg-teal-700 transition"
            >
              <i class="pi pi-plus mr-1"></i>
              Nouveau
            </button>
          </div>

          <div class="p-4 max-h-[calc(100vh-340px)] overflow-y-auto">
            <div v-if="stocks.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-inbox text-4xl mb-4"></i>
              <p>Aucun stock</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="stock in stocks"
                :key="stock.id"
                @click="selectStock(stock)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedStock?.id === stock.id
                    ? 'bg-teal-50 border-teal-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ stock.designation }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ stock.qrcode }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openStockModal(stock)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteStock(stock.id)"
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

        <!-- Colonne 2: Lots -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3">
            <div class="flex items-center justify-between mb-2">
              <div>
                <h3 class="font-semibold text-gray-900">Lots</h3>
                <p v-if="selectedStock" class="text-xs text-gray-600 mt-1">
                  Stock: {{ selectedStock.designation }}
                </p>
              </div>
              <button
                @click="openLotModal()"
                :disabled="!selectedStock"
                class="px-3 py-1.5 bg-orange-600 text-white text-sm rounded-lg hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouveau
              </button>
            </div>
          </div>

          <div class="p-4 max-h-[calc(100vh-340px)] overflow-y-auto">
            <div v-if="!selectedStock" class="py-16 text-center text-gray-500">
              <i class="pi pi-arrow-left text-4xl mb-4"></i>
              <p>Sélectionnez un stock</p>
            </div>

            <div v-else-if="filteredLots.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-box text-4xl mb-4"></i>
              <p>Aucun lot</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="lot in filteredLots"
                :key="lot.id"
                @click="selectLot(lot)"
                :class="[
                  'p-3 rounded-lg border cursor-pointer transition',
                  selectedLot?.id === lot.id
                    ? 'bg-orange-50 border-orange-500'
                    : 'hover:bg-gray-50 border-gray-200'
                ]"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ lot.libelle }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ lot.description }}</p>
                    <p v-if="lot.produit" class="text-xs text-purple-600 mt-1">Produit: {{ lot.produit.designation }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openLotModal(lot)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteLot(lot.id)"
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

      <!-- Tab Articles & Variétés -->
      <div v-show="activeTab === 'articles'">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          
          <!-- Articles -->
          <div class="bg-white rounded-lg shadow">
            <div class="border-b px-4 py-3 flex items-center justify-between">
              <div>
                <h3 class="font-semibold text-gray-900">Articles</h3>
                <p class="text-xs text-gray-500 mt-0.5">{{ articles.length }} article(s)</p>
              </div>
              <button
                @click="openArticleModal()"
                class="px-3 py-1.5 bg-indigo-600 text-white text-sm rounded-lg hover:bg-indigo-700 transition"
              >
                <i class="pi pi-plus mr-1"></i>
                Nouveau
              </button>
            </div>

            <div class="p-4 max-h-[calc(100vh-340px)] overflow-y-auto">
              <div v-if="articles.length === 0" class="py-16 text-center text-gray-500">
                <i class="pi pi-shopping-bag text-4xl mb-4"></i>
                <p>Aucun article</p>
              </div>

              <div v-else class="space-y-2">
                <div
                  v-for="article in articles"
                  :key="article.id"
                  @click="selectArticle(article)"
                  :class="[
                    'p-3 rounded-lg border cursor-pointer transition',
                    selectedArticle?.id === article.id
                      ? 'bg-indigo-50 border-indigo-500'
                      : 'hover:bg-gray-50 border-gray-200'
                  ]"
                >
                  <div class="flex items-center justify-between">
                    <div class="flex-1">
                      <h4 class="font-semibold text-gray-900">Article #{{ article.id }}</h4>
                      <p class="text-xs text-gray-500 mt-1">{{ article.qrcode }}</p>
                      <div class="flex items-center gap-3 mt-2 text-xs">
                        <span class="text-green-600 font-semibold">Vente: {{ formatCurrency(article.prixvente) }}</span>
                        <span class="text-blue-600">Achat: {{ formatCurrency(article.prixachat) }}</span>
                      </div>
                      <p v-if="article.lot" class="text-xs text-orange-600 mt-1">Lot: {{ article.lot.libelle }}</p>
                    </div>
                    <div class="flex gap-1">
                      <button
                        @click.stop="openArticleModal(article)"
                        class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                        title="Modifier"
                      >
                        <i class="pi pi-pencil text-sm"></i>
                      </button>
                      <button
                        @click.stop="deleteArticle(article.id)"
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

          <!-- Variétés de l'article sélectionné -->
          <div class="bg-white rounded-lg shadow">
            <div class="border-b px-4 py-3">
              <div class="flex items-center justify-between mb-2">
                <div>
                  <h3 class="font-semibold text-gray-900">Variétés</h3>
                  <p v-if="selectedArticle" class="text-xs text-gray-600 mt-1">
                    Article #{{ selectedArticle.id }}
                  </p>
                </div>
                <button
                  @click="openVarieteModal()"
                  :disabled="!selectedArticle"
                  class="px-3 py-1.5 bg-purple-600 text-white text-sm rounded-lg hover:bg-purple-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <i class="pi pi-plus mr-1"></i>
                  Nouveau
                </button>
              </div>
            </div>

            <div class="p-4 max-h-[calc(100vh-340px)] overflow-y-auto">
              <div v-if="!selectedArticle" class="py-16 text-center text-gray-500">
                <i class="pi pi-arrow-left text-4xl mb-4"></i>
                <p>Sélectionnez un article</p>
              </div>

              <div v-else-if="filteredVarietes.length === 0" class="py-16 text-center text-gray-500">
                <i class="pi pi-tags text-4xl mb-4"></i>
                <p>Aucune variété</p>
              </div>

              <div v-else class="space-y-2">
                <div
                  v-for="variete in filteredVarietes"
                  :key="variete.id"
                  class="p-3 rounded-lg border hover:bg-gray-50 border-gray-200 transition"
                >
                  <div class="flex items-center justify-between">
                    <div class="flex-1">
                      <h4 class="font-semibold text-gray-900">{{ variete.typeVariete?.label }}</h4>
                      <p class="text-xs text-gray-500 mt-1">{{ variete.valeur }}</p>
                    </div>
                    <div class="flex gap-1">
                      <button
                        @click.stop="openVarieteModal(variete)"
                        class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                        title="Modifier"
                      >
                        <i class="pi pi-pencil text-sm"></i>
                      </button>
                      <button
                        @click.stop="deleteVariete(variete.id)"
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
      </div>

      <!-- Tab Configuration -->
      <div v-show="activeTab === 'config'" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <!-- Types de Variétés -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3 flex items-center justify-between">
            <div>
              <h3 class="font-semibold text-gray-900">Types de Variétés</h3>
              <p class="text-xs text-gray-500 mt-0.5">{{ typeVarietes.length }} type(s)</p>
            </div>
            <button
              @click="openTypeVarieteModal()"
              class="px-3 py-1.5 bg-yellow-600 text-white text-sm rounded-lg hover:bg-yellow-700 transition"
            >
              <i class="pi pi-plus mr-1"></i>
              Nouveau
            </button>
          </div>

          <div class="p-4 max-h-[calc(100vh-340px)] overflow-y-auto">
            <div v-if="typeVarietes.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-cog text-4xl mb-4"></i>
              <p>Aucun type</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="type in typeVarietes"
                :key="type.id"
                class="p-3 rounded-lg border hover:bg-gray-50 border-gray-200 transition"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ type.label }}</h4>
                    <p class="text-xs text-gray-500 mt-1">Type: {{ type.typevaleur }}</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openTypeVarieteModal(type)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deleteTypeVariete(type.id)"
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

        <!-- Promotions -->
        <div class="bg-white rounded-lg shadow">
          <div class="border-b px-4 py-3 flex items-center justify-between">
            <div>
              <h3 class="font-semibold text-gray-900">Promotions</h3>
              <p class="text-xs text-gray-500 mt-0.5">{{ promotions.length }} promotion(s)</p>
            </div>
            <button
              @click="openPromotionModal()"
              class="px-3 py-1.5 bg-red-600 text-white text-sm rounded-lg hover:bg-red-700 transition"
            >
              <i class="pi pi-plus mr-1"></i>
              Nouvelle
            </button>
          </div>

          <div class="p-4 max-h-[calc(100vh-340px)] overflow-y-auto">
            <div v-if="promotions.length === 0" class="py-16 text-center text-gray-500">
              <i class="pi pi-percentage text-4xl mb-4"></i>
              <p>Aucune promotion</p>
            </div>

            <div v-else class="space-y-2">
              <div
                v-for="promo in promotions"
                :key="promo.id"
                class="p-3 rounded-lg border hover:bg-gray-50 border-gray-200 transition"
              >
                <div class="flex items-center justify-between">
                  <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">{{ promo.titrepromotion }}</h4>
                    <p class="text-xs text-gray-500 mt-1">{{ promo.codepromo }}</p>
                    <p class="text-xs text-red-600 mt-1">-{{ promo.pourcentagereduction }}%</p>
                  </div>
                  <div class="flex gap-1">
                    <button
                      @click.stop="openPromotionModal(promo)"
                      class="p-1.5 text-blue-600 hover:bg-blue-100 rounded transition"
                      title="Modifier"
                    >
                      <i class="pi pi-pencil text-sm"></i>
                    </button>
                    <button
                      @click.stop="deletePromotion(promo.id)"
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

      <!-- Modales -->
      
      <!-- Modal Stock -->
      <div v-if="showStockModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeStockModal">
        <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div class="border-b px-6 py-4 flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingStock ? 'Modifier le Stock' : 'Nouveau Stock' }}
            </h3>
            <button @click="closeStockModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>

          <form @submit.prevent="saveStock" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Désignation <span class="text-red-500">*</span>
              </label>
              <input
                v-model="stockForm.designation"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent transition"
                placeholder="Entrez la désignation"
              />
            </div>

            <div class="flex items-center">
              <input
                v-model="stockForm.etat"
                type="checkbox"
                id="stockEtat"
                class="h-4 w-4 text-teal-600 focus:ring-teal-500 border-gray-300 rounded"
              />
              <label for="stockEtat" class="ml-2 block text-sm text-gray-900">
                Stock actif
              </label>
            </div>

            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="closeStockModal"
                class="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="flex-1 px-4 py-2.5 bg-teal-600 text-white rounded-lg hover:bg-teal-700 font-medium transition"
              >
                {{ editingStock ? 'Modifier' : 'Créer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Lot -->
      <div v-if="showLotModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeLotModal">
        <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div class="border-b px-6 py-4 flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingLot ? 'Modifier le Lot' : 'Nouveau Lot' }}
            </h3>
            <button @click="closeLotModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>

          <form @submit.prevent="saveLot" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Libellé <span class="text-red-500">*</span>
              </label>
              <input
                v-model="lotForm.libelle"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                placeholder="Entrez le libellé"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                v-model="lotForm.description"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition resize-none"
                placeholder="Description du lot"
              ></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Produit <span class="text-red-500">*</span>
              </label>
              <select
                v-model="lotForm.produitId"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
              >
                <option value="">Sélectionnez un produit</option>
                <option v-for="produit in produits" :key="produit.id" :value="produit.id">
                  {{ produit.designation }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Statut
              </label>
              <input
                v-model="lotForm.statut"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition"
                placeholder="Statut du lot"
              />
            </div>

            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="closeLotModal"
                class="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="flex-1 px-4 py-2.5 bg-orange-600 text-white rounded-lg hover:bg-orange-700 font-medium transition"
              >
                {{ editingLot ? 'Modifier' : 'Créer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Article -->
      <div v-if="showArticleModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeArticleModal">
        <div class="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          <div class="border-b px-6 py-4 flex items-center justify-between sticky top-0 bg-white">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingArticle ? 'Modifier l\'Article' : 'Nouvel Article' }}
            </h3>
            <button @click="closeArticleModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>

          <form @submit.prevent="saveArticle" class="p-6 space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Lot
                </label>
                <select
                  v-model="articleForm.lotId"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                >
                  <option value="">Aucun</option>
                  <option v-for="lot in lots" :key="lot.id" :value="lot.id">
                    {{ lot.libelle }}
                  </option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Promotion
                </label>
                <select
                  v-model="articleForm.promotionId"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                >
                  <option value="">Aucune</option>
                  <option v-for="promo in promotions" :key="promo.id" :value="promo.id">
                    {{ promo.titrepromotion }}
                  </option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Prix Vente <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="articleForm.prixvente"
                  type="number"
                  step="0.01"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Prix Achat <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="articleForm.prixachat"
                  type="number"
                  step="0.01"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Quantité Stock <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="articleForm.quantitestock"
                  type="number"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Quantité Disponible <span class="text-red-500">*</span>
                </label>
                <input
                  v-model.number="articleForm.quantitedispo"
                  type="number"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                TVA (%)
              </label>
              <input
                v-model.number="articleForm.tva"
                type="number"
                step="0.01"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Date Fabrication
                </label>
                <input
                  v-model="articleForm.datefabrication"
                  type="date"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Date Expiration
                </label>
                <input
                  v-model="articleForm.dateexpiration"
                  type="date"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div class="flex items-center gap-6">
              <div class="flex items-center">
                <input
                  v-model="articleForm.etat"
                  type="checkbox"
                  id="articleEtat"
                  class="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                />
                <label for="articleEtat" class="ml-2 block text-sm text-gray-900">
                  Article actif
                </label>
              </div>

              <div class="flex-1">
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Statut
                </label>
                <input
                  v-model="articleForm.statut"
                  type="text"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="closeArticleModal"
                class="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="flex-1 px-4 py-2.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium transition"
              >
                {{ editingArticle ? 'Modifier' : 'Créer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Variété -->
      <div v-if="showVarieteModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeVarieteModal">
        <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div class="border-b px-6 py-4 flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingVariete ? 'Modifier la Variété' : 'Nouvelle Variété' }}
            </h3>
            <button @click="closeVarieteModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>

          <form @submit.prevent="saveVariete" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Type de Variété <span class="text-red-500">*</span>
              </label>
              <select
                v-model="varieteForm.typeVarieteId"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
              >
                <option value="">Sélectionnez un type</option>
                <option v-for="type in typeVarietes" :key="type.id" :value="type.id">
                  {{ type.label }}
                </option>
              </select>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Valeur <span class="text-red-500">*</span>
              </label>
              <input
                v-model="varieteForm.valeur"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                placeholder="Entrez la valeur"
              />
            </div>

            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="closeVarieteModal"
                class="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="flex-1 px-4 py-2.5 bg-purple-600 text-white rounded-lg hover:bg-purple-700 font-medium transition"
              >
                {{ editingVariete ? 'Modifier' : 'Créer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Type Variété -->
      <div v-if="showTypeVarieteModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeTypeVarieteModal">
        <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div class="border-b px-6 py-4 flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingTypeVariete ? 'Modifier le Type' : 'Nouveau Type de Variété' }}
            </h3>
            <button @click="closeTypeVarieteModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>

          <form @submit.prevent="saveTypeVariete" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Label <span class="text-red-500">*</span>
              </label>
              <input
                v-model="typeVarieteForm.label"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
                placeholder="Ex: Couleur, Taille, Matériau"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Type de Valeur <span class="text-red-500">*</span>
              </label>
              <select
                v-model="typeVarieteForm.typevaleur"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition"
              >
                <option value="">Sélectionnez</option>
                <option value="texte">Texte</option>
                <option value="nombre">Nombre</option>
                <option value="liste">Liste</option>
                <option value="booleen">Booléen</option>
              </select>
            </div>

            <div class="flex items-center">
              <input
                v-model="typeVarieteForm.etat"
                type="checkbox"
                id="typeVarieteEtat"
                class="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
              />
              <label for="typeVarieteEtat" class="ml-2 block text-sm text-gray-900">
                Type actif
              </label>
            </div>

            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="closeTypeVarieteModal"
                class="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="flex-1 px-4 py-2.5 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 font-medium transition"
              >
                {{ editingTypeVariete ? 'Modifier' : 'Créer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Promotion -->
      <div v-if="showPromotionModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closePromotionModal">
        <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div class="border-b px-6 py-4 flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingPromotion ? 'Modifier la Promotion' : 'Nouvelle Promotion' }}
            </h3>
            <button @click="closePromotionModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>

          <form @submit.prevent="savePromotion" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Titre <span class="text-red-500">*</span>
              </label>
              <input
                v-model="promotionForm.titrepromotion"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                placeholder="Titre de la promotion"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Code Promo
              </label>
              <input
                v-model="promotionForm.codepromo"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                placeholder="Ex: SOLDES2024"
              />
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                v-model="promotionForm.description"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition resize-none"
                placeholder="Description de la promotion"
              ></textarea>
            </div>

            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Réduction (%) <span class="text-red-500">*</span>
              </label>
              <input
                v-model.number="promotionForm.pourcentagereduction"
                type="number"
                step="0.01"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                placeholder="Ex: 20"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Date Début
                </label>
                <input
                  v-model="promotionForm.datedebut"
                  type="date"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Date Fin
                </label>
                <input
                  v-model="promotionForm.datefin"
                  type="date"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Utilisations Max
                </label>
                <input
                  v-model.number="promotionForm.utilisationsmaximales"
                  type="number"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                  placeholder="0 = illimité"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Utilisations Actuelles
                </label>
                <input
                  v-model.number="promotionForm.utilisationsactuelles"
                  type="number"
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div class="flex gap-3 pt-4">
              <button
                type="button"
                @click="closePromotionModal"
                class="flex-1 px-4 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                class="flex-1 px-4 py-2.5 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition"
              >
                {{ editingPromotion ? 'Modifier' : 'Créer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Catalogue -->
      <div v-if="showCatalogueModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeCatalogueModal">
        <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div class="border-b px-6 py-4 flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingCatalogue ? 'Modifier le Catalogue' : 'Nouveau Catalogue' }}
            </h3>
            <button @click="closeCatalogueModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>
          <form @submit.prevent="saveCatalogue" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Libellé *</label>
              <input
                v-model="catalogueForm.label"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Ex: Électronique"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                v-model="catalogueForm.description"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Description du catalogue..."
              ></textarea>
            </div>
            <div class="flex items-center gap-2">
              <input
                v-model="catalogueForm.etat"
                type="checkbox"
                id="catalogueEtat"
                class="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
              />
              <label for="catalogueEtat" class="text-sm font-medium text-gray-700">Catalogue actif</label>
            </div>
            <div class="flex gap-3 justify-end pt-4">
              <button
                type="button"
                @click="closeCatalogueModal"
                class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                :disabled="loading"
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
              >
                {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Famille -->
      <div v-if="showFamilleModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeFamilleModal">
        <div class="bg-white rounded-xl shadow-xl max-w-md w-full">
          <div class="border-b px-6 py-4 flex items-center justify-between">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingFamille ? 'Modifier la Famille' : 'Nouvelle Famille' }}
            </h3>
            <button @click="closeFamilleModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>
          <form @submit.prevent="saveFamille" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Libellé *</label>
              <input
                v-model="familleForm.label"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Ex: Smartphones"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                v-model="familleForm.description"
                rows="3"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Description de la famille..."
              ></textarea>
            </div>
            <div class="flex items-center gap-2">
              <input
                v-model="familleForm.etat"
                type="checkbox"
                id="familleEtat"
                class="w-4 h-4 text-green-600 rounded focus:ring-2 focus:ring-green-500"
              />
              <label for="familleEtat" class="text-sm font-medium text-gray-700">Famille active</label>
            </div>
            <div class="flex gap-3 justify-end pt-4">
              <button
                type="button"
                @click="closeFamilleModal"
                class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                :disabled="loading"
                class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition disabled:opacity-50"
              >
                {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Produit -->
      <div v-if="showProduitModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" @click.self="closeProduitModal">
        <div class="bg-white rounded-xl shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
          <div class="border-b px-6 py-4 flex items-center justify-between sticky top-0 bg-white">
            <h3 class="text-xl font-semibold text-gray-900">
              {{ editingProduit ? 'Modifier le Produit' : 'Nouveau Produit' }}
            </h3>
            <button @click="closeProduitModal" class="text-gray-400 hover:text-gray-600 transition">
              <i class="pi pi-times text-xl"></i>
            </button>
          </div>
          <form @submit.prevent="saveProduit" class="p-6 space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Désignation *</label>
              <input
                v-model="produitForm.designation"
                type="text"
                required
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: iPhone 15 Pro"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Code Description</label>
              <input
                v-model="produitForm.codedescription"
                type="text"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Ex: IP15PRO"
              />
            </div>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Prix Unitaire *</label>
                <input
                  v-model.number="produitForm.prixunitair"
                  type="number"
                  step="0.01"
                  min="0"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">Seuil d'Alerte *</label>
                <input
                  v-model.number="produitForm.seuilalert"
                  type="number"
                  min="0"
                  required
                  class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="10"
                />
              </div>
            </div>
            <div class="flex items-center gap-2">
              <input
                v-model="produitForm.etat"
                type="checkbox"
                id="produitEtat"
                class="w-4 h-4 text-purple-600 rounded focus:ring-2 focus:ring-purple-500"
              />
              <label for="produitEtat" class="text-sm font-medium text-gray-700">Produit actif</label>
            </div>
            <div class="flex gap-3 justify-end pt-4">
              <button
                type="button"
                @click="closeProduitModal"
                class="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition"
              >
                Annuler
              </button>
              <button
                type="submit"
                :disabled="loading"
                class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
              >
                {{ loading ? 'Enregistrement...' : 'Enregistrer' }}
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  </DashboardLayout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import DashboardLayout from '@/layouts/DashboardLayout.vue'
import catalogueService from '@/services/inventory/catalogueService'
import familleService from '@/services/inventory/familleService'
import produitService from '@/services/inventory/produitService'
import stockService from '@/services/inventory/stockService'
import lotService from '@/services/inventory/lotService'
import articleService from '@/services/inventory/articleService'
import varieteService from '@/services/inventory/varieteService'
import typeVarieteService from '@/services/inventory/typeVarieteService'
import promotionService from '@/services/inventory/promotionService'

// State
const loading = ref(false)
const activeTab = ref('catalogues')

// Data lists
const catalogues = ref([])
const familles = ref([])
const produits = ref([])
const stocks = ref([])
const lots = ref([])
const articles = ref([])
const varietes = ref([])
const typeVarietes = ref([])
const promotions = ref([])

// Selection state
const selectedCatalogue = ref(null)
const selectedFamille = ref(null)
const selectedStock = ref(null)
const selectedLot = ref(null)
const selectedArticle = ref(null)

// Modal states
const showCatalogueModal = ref(false)
const showFamilleModal = ref(false)
const showProduitModal = ref(false)
const showStockModal = ref(false)
const showLotModal = ref(false)
const showArticleModal = ref(false)
const showVarieteModal = ref(false)
const showTypeVarieteModal = ref(false)
const showPromotionModal = ref(false)

const editingCatalogue = ref(null)
const editingFamille = ref(null)
const editingProduit = ref(null)
const editingStock = ref(null)
const editingLot = ref(null)
const editingArticle = ref(null)
const editingVariete = ref(null)
const editingTypeVariete = ref(null)
const editingPromotion = ref(null)

// Forms
const catalogueForm = ref({
  label: '',
  description: '',
  etat: true
})

const familleForm = ref({
  label: '',
  description: '',
  etat: true
})

const produitForm = ref({
  designation: '',
  codedescription: '',
  prixunitair: '',
  seuilalert: '',
  etat: true
})

const stockForm = ref({
  designation: '',
  etat: true
})

const lotForm = ref({
  libelle: '',
  description: '',
  produitId: '',
  statut: ''
})

const articleForm = ref({
  lotId: '',
  promotionId: '',
  prixvente: '',
  prixachat: '',
  quantitestock: '',
  quantitedispo: '',
  tva: '',
  datefabrication: '',
  dateexpiration: '',
  etat: true,
  statut: ''
})

const varieteForm = ref({
  typeVarieteId: '',
  valeur: ''
})

const typeVarieteForm = ref({
  label: '',
  typevaleur: '',
  etat: true
})

const promotionForm = ref({
  titrepromotion: '',
  codepromo: '',
  description: '',
  pourcentagereduction: '',
  datedebut: '',
  datefin: '',
  utilisationsmaximales: '',
  utilisationsactuelles: ''
})

// Computed filters
const filteredFamilles = computed(() => {
  if (!selectedCatalogue.value) return []
  return familles.value.filter(f => f.catalogue?.id === selectedCatalogue.value.id)
})

const filteredProduits = computed(() => {
  if (!selectedFamille.value) return []
  return produits.value.filter(p => p.famille?.id === selectedFamille.value.id)
})

const filteredLots = computed(() => {
  if (!selectedStock.value) return []
  return lots.value.filter(l => l.stock?.id === selectedStock.value.id)
})

const filteredVarietes = computed(() => {
  if (!selectedArticle.value) return []
  return varietes.value.filter(v => v.article?.id === selectedArticle.value.id)
})

// Currency format with CFA
const formatCurrency = (amount) => {
  if (!amount) return '0 FCFA'
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XOF'
  }).format(amount).replace('XOF', 'FCFA')
}

// Selection functions
const selectCatalogue = (catalogue) => {
  selectedCatalogue.value = catalogue
  selectedFamille.value = null
}

const selectFamille = (famille) => {
  selectedFamille.value = famille
}

// Catalogue CRUD
const openCatalogueModal = (catalogue = null) => {
  editingCatalogue.value = catalogue
  if (catalogue) {
    catalogueForm.value = {
      label: catalogue.label || '',
      description: catalogue.description || '',
      etat: catalogue.etat ?? true
    }
  } else {
    catalogueForm.value = {
      label: '',
      description: '',
      etat: true
    }
  }
  showCatalogueModal.value = true
}

const closeCatalogueModal = () => {
  showCatalogueModal.value = false
  editingCatalogue.value = null
  catalogueForm.value = { label: '', description: '', etat: true }
}

const saveCatalogue = async () => {
  try {
    loading.value = true
    
    const data = {
      label: catalogueForm.value.label,
      description: catalogueForm.value.description,
      etat: catalogueForm.value.etat
    }
    
    if (editingCatalogue.value) {
      await catalogueService.update(editingCatalogue.value.id, { ...data, id: editingCatalogue.value.id })
      alert('Catalogue modifié avec succès')
    } else {
      await catalogueService.create(data)
      alert('Catalogue créé avec succès')
    }
    
    await loadCatalogues()
    closeCatalogueModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deleteCatalogue = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer ce catalogue ?')) return
  
  try {
    loading.value = true
    await catalogueService.delete(id)
    alert('Catalogue supprimé avec succès')
    await loadCatalogues()
    if (selectedCatalogue.value?.id === id) {
      selectedCatalogue.value = null
      selectedFamille.value = null
    }
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// Famille CRUD
const openFamilleModal = (famille = null) => {
  if (!selectedCatalogue.value && !famille) return
  
  editingFamille.value = famille
  if (famille) {
    familleForm.value = {
      label: famille.label || '',
      description: famille.description || '',
      etat: famille.etat ?? true
    }
  } else {
    familleForm.value = {
      label: '',
      description: '',
      etat: true
    }
  }
  showFamilleModal.value = true
}

const closeFamilleModal = () => {
  showFamilleModal.value = false
  editingFamille.value = null
  familleForm.value = { label: '', description: '', etat: true }
}

const saveFamille = async () => {
  try {
    loading.value = true
    
    const data = {
      catalogue: { id: editingFamille.value ? editingFamille.value.catalogue?.id : selectedCatalogue.value.id },
      label: familleForm.value.label,
      description: familleForm.value.description,
      etat: familleForm.value.etat
    }
    
    if (editingFamille.value) {
      await familleService.update(editingFamille.value.id, { ...data, id: editingFamille.value.id })
      alert('Famille modifiée avec succès')
    } else {
      await familleService.create(data)
      alert('Famille créée avec succès')
    }
    
    await loadFamilles()
    closeFamilleModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deleteFamille = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette famille ?')) return
  
  try {
    loading.value = true
    await familleService.delete(id)
    alert('Famille supprimée avec succès')
    await loadFamilles()
    if (selectedFamille.value?.id === id) {
      selectedFamille.value = null
    }
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// Produit CRUD
const openProduitModal = (produit = null) => {
  if (!selectedFamille.value && !produit) return
  
  editingProduit.value = produit
  if (produit) {
    produitForm.value = {
      designation: produit.designation || '',
      codedescription: produit.codedescription || '',
      prixunitair: produit.prixunitair || '',
      seuilalert: produit.seuilalert || '',
      etat: produit.etat ?? true
    }
  } else {
    produitForm.value = {
      designation: '',
      codedescription: '',
      prixunitair: '',
      seuilalert: '',
      etat: true
    }
  }
  showProduitModal.value = true
}

const closeProduitModal = () => {
  showProduitModal.value = false
  editingProduit.value = null
  produitForm.value = { designation: '', codedescription: '', prixunitair: '', seuilalert: '', etat: true }
}

const saveProduit = async () => {
  try {
    loading.value = true
    
    const data = {
      famille: { id: editingProduit.value ? editingProduit.value.famille?.id : selectedFamille.value.id },
      designation: produitForm.value.designation,
      codedescription: produitForm.value.codedescription,
      prixunitair: parseFloat(produitForm.value.prixunitair),
      seuilalert: parseInt(produitForm.value.seuilalert),
      etat: produitForm.value.etat
    }
    
    if (editingProduit.value) {
      await produitService.update(editingProduit.value.id, { ...data, id: editingProduit.value.id })
      alert('Produit modifié avec succès')
    } else {
      await produitService.create(data)
      alert('Produit créé avec succès')
    }
    
    await loadProduits()
    closeProduitModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deleteProduit = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) return
  
  try {
    loading.value = true
    await produitService.delete(id)
    alert('Produit supprimé avec succès')
    await loadProduits()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// Stock CRUD
const selectStock = (stock) => {
  selectedStock.value = stock
  selectedLot.value = null
}

const openStockModal = (stock = null) => {
  editingStock.value = stock
  if (stock) {
    stockForm.value = {
      designation: stock.designation || '',
      etat: stock.etat ?? true
    }
  } else {
    stockForm.value = {
      designation: '',
      etat: true
    }
  }
  showStockModal.value = true
}

const closeStockModal = () => {
  showStockModal.value = false
  editingStock.value = null
  stockForm.value = { designation: '', etat: true }
}

const saveStock = async () => {
  try {
    loading.value = true
    
    const data = {
      designation: stockForm.value.designation,
      etat: stockForm.value.etat
    }
    
    if (editingStock.value) {
      await stockService.update(editingStock.value.id, { ...data, id: editingStock.value.id })
      alert('Stock modifié avec succès')
    } else {
      await stockService.create(data)
      alert('Stock créé avec succès')
    }
    
    await loadStocks()
    closeStockModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deleteStock = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer ce stock ?')) return
  
  try {
    loading.value = true
    await stockService.delete(id)
    alert('Stock supprimé avec succès')
    await loadStocks()
    if (selectedStock.value?.id === id) {
      selectedStock.value = null
    }
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// Lot CRUD
const selectLot = (lot) => {
  selectedLot.value = lot
}

const openLotModal = (lot = null) => {
  if (!selectedStock.value && !lot) return
  
  editingLot.value = lot
  if (lot) {
    lotForm.value = {
      libelle: lot.libelle || '',
      description: lot.description || '',
      produitId: lot.produit?.id || '',
      statut: lot.statut || ''
    }
  } else {
    lotForm.value = {
      libelle: '',
      description: '',
      produitId: '',
      statut: ''
    }
  }
  showLotModal.value = true
}

const closeLotModal = () => {
  showLotModal.value = false
  editingLot.value = null
  lotForm.value = { libelle: '', description: '', produitId: '', statut: '' }
}

const saveLot = async () => {
  try {
    loading.value = true
    
    const data = {
      stock: { id: editingLot.value ? editingLot.value.stock?.id : selectedStock.value.id },
      produit: { id: parseInt(lotForm.value.produitId) },
      libelle: lotForm.value.libelle,
      description: lotForm.value.description,
      statut: lotForm.value.statut
    }
    
    if (editingLot.value) {
      await lotService.update(editingLot.value.id, { ...data, id: editingLot.value.id })
      alert('Lot modifié avec succès')
    } else {
      await lotService.create(data)
      alert('Lot créé avec succès')
    }
    
    await loadLots()
    closeLotModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deleteLot = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer ce lot ?')) return
  
  try {
    loading.value = true
    await lotService.delete(id)
    alert('Lot supprimé avec succès')
    await loadLots()
    if (selectedLot.value?.id === id) {
      selectedLot.value = null
    }
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// Article CRUD
const selectArticle = (article) => {
  selectedArticle.value = article
}

const openArticleModal = (article = null) => {
  editingArticle.value = article
  if (article) {
    articleForm.value = {
      lotId: article.lot?.id || '',
      promotionId: article.promotion?.id || '',
      prixvente: article.prixvente || '',
      prixachat: article.prixachat || '',
      quantitestock: article.quantitestock || '',
      quantitedispo: article.quantitedispo || '',
      tva: article.tva || '',
      datefabrication: article.datefabrication || '',
      dateexpiration: article.dateexpiration || '',
      etat: article.etat ?? true,
      statut: article.statut || ''
    }
  } else {
    articleForm.value = {
      lotId: '',
      promotionId: '',
      prixvente: '',
      prixachat: '',
      quantitestock: '',
      quantitedispo: '',
      tva: '',
      datefabrication: '',
      dateexpiration: '',
      etat: true,
      statut: ''
    }
  }
  showArticleModal.value = true
}

const closeArticleModal = () => {
  showArticleModal.value = false
  editingArticle.value = null
}

const saveArticle = async () => {
  try {
    loading.value = true
    
    const data = {
      prixvente: parseFloat(articleForm.value.prixvente),
      prixachat: parseFloat(articleForm.value.prixachat),
      quantitestock: parseInt(articleForm.value.quantitestock),
      quantitedispo: parseInt(articleForm.value.quantitedispo),
      tva: articleForm.value.tva ? parseFloat(articleForm.value.tva) : null,
      datefabrication: articleForm.value.datefabrication || null,
      dateexpiration: articleForm.value.dateexpiration || null,
      etat: articleForm.value.etat,
      statut: articleForm.value.statut
    }
    
    if (articleForm.value.lotId) {
      data.lot = { id: parseInt(articleForm.value.lotId) }
    }
    
    if (articleForm.value.promotionId) {
      data.promotion = { id: parseInt(articleForm.value.promotionId) }
    }
    
    if (editingArticle.value) {
      await articleService.update(editingArticle.value.id, { ...data, id: editingArticle.value.id })
      alert('Article modifié avec succès')
    } else {
      await articleService.create(data)
      alert('Article créé avec succès')
    }
    
    await loadArticles()
    closeArticleModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deleteArticle = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cet article ?')) return
  
  try {
    loading.value = true
    await articleService.delete(id)
    alert('Article supprimé avec succès')
    await loadArticles()
    if (selectedArticle.value?.id === id) {
      selectedArticle.value = null
    }
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// Variété CRUD
const openVarieteModal = (variete = null) => {
  if (!selectedArticle.value && !variete) return
  
  editingVariete.value = variete
  if (variete) {
    varieteForm.value = {
      typeVarieteId: variete.typeVariete?.id || '',
      valeur: variete.valeur || ''
    }
  } else {
    varieteForm.value = {
      typeVarieteId: '',
      valeur: ''
    }
  }
  showVarieteModal.value = true
}

const closeVarieteModal = () => {
  showVarieteModal.value = false
  editingVariete.value = null
  varieteForm.value = { typeVarieteId: '', valeur: '' }
}

const saveVariete = async () => {
  try {
    loading.value = true
    
    const data = {
      article: { id: editingVariete.value ? editingVariete.value.article?.id : selectedArticle.value.id },
      typeVariete: { id: parseInt(varieteForm.value.typeVarieteId) },
      valeur: varieteForm.value.valeur
    }
    
    if (editingVariete.value) {
      await varieteService.update(editingVariete.value.id, { ...data, id: editingVariete.value.id })
      alert('Variété modifiée avec succès')
    } else {
      await varieteService.create(data)
      alert('Variété créée avec succès')
    }
    
    await loadVarietes()
    closeVarieteModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deleteVariete = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette variété ?')) return
  
  try {
    loading.value = true
    await varieteService.delete(id)
    alert('Variété supprimée avec succès')
    await loadVarietes()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// TypeVariété CRUD
const openTypeVarieteModal = (type = null) => {
  editingTypeVariete.value = type
  if (type) {
    typeVarieteForm.value = {
      label: type.label || '',
      typevaleur: type.typevaleur || '',
      etat: type.etat ?? true
    }
  } else {
    typeVarieteForm.value = {
      label: '',
      typevaleur: '',
      etat: true
    }
  }
  showTypeVarieteModal.value = true
}

const closeTypeVarieteModal = () => {
  showTypeVarieteModal.value = false
  editingTypeVariete.value = null
  typeVarieteForm.value = { label: '', typevaleur: '', etat: true }
}

const saveTypeVariete = async () => {
  try {
    loading.value = true
    
    const data = {
      label: typeVarieteForm.value.label,
      typevaleur: typeVarieteForm.value.typevaleur,
      etat: typeVarieteForm.value.etat
    }
    
    if (editingTypeVariete.value) {
      await typeVarieteService.update(editingTypeVariete.value.id, { ...data, id: editingTypeVariete.value.id })
      alert('Type de variété modifié avec succès')
    } else {
      await typeVarieteService.create(data)
      alert('Type de variété créé avec succès')
    }
    
    await loadTypeVarietes()
    closeTypeVarieteModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deleteTypeVariete = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer ce type de variété ?')) return
  
  try {
    loading.value = true
    await typeVarieteService.delete(id)
    alert('Type de variété supprimé avec succès')
    await loadTypeVarietes()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// Promotion CRUD
const openPromotionModal = (promo = null) => {
  editingPromotion.value = promo
  if (promo) {
    promotionForm.value = {
      titrepromotion: promo.titrepromotion || '',
      codepromo: promo.codepromo || '',
      description: promo.description || '',
      pourcentagereduction: promo.pourcentagereduction || '',
      datedebut: promo.datedebut || '',
      datefin: promo.datefin || '',
      utilisationsmaximales: promo.utilisationsmaximales || '',
      utilisationsactuelles: promo.utilisationsactuelles || ''
    }
  } else {
    promotionForm.value = {
      titrepromotion: '',
      codepromo: '',
      description: '',
      pourcentagereduction: '',
      datedebut: '',
      datefin: '',
      utilisationsmaximales: '',
      utilisationsactuelles: ''
    }
  }
  showPromotionModal.value = true
}

const closePromotionModal = () => {
  showPromotionModal.value = false
  editingPromotion.value = null
}

const savePromotion = async () => {
  try {
    loading.value = true
    
    const data = {
      titrepromotion: promotionForm.value.titrepromotion,
      codepromo: promotionForm.value.codepromo,
      description: promotionForm.value.description,
      pourcentagereduction: parseFloat(promotionForm.value.pourcentagereduction),
      datedebut: promotionForm.value.datedebut || null,
      datefin: promotionForm.value.datefin || null,
      utilisationsmaximales: promotionForm.value.utilisationsmaximales ? parseInt(promotionForm.value.utilisationsmaximales) : null,
      utilisationsactuelles: promotionForm.value.utilisationsactuelles ? parseInt(promotionForm.value.utilisationsactuelles) : 0
    }
    
    if (editingPromotion.value) {
      await promotionService.update(editingPromotion.value.id, { ...data, id: editingPromotion.value.id })
      alert('Promotion modifiée avec succès')
    } else {
      await promotionService.create(data)
      alert('Promotion créée avec succès')
    }
    
    await loadPromotions()
    closePromotionModal()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de l\'enregistrement: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

const deletePromotion = async (id) => {
  if (!confirm('Êtes-vous sûr de vouloir supprimer cette promotion ?')) return
  
  try {
    loading.value = true
    await promotionService.delete(id)
    alert('Promotion supprimée avec succès')
    await loadPromotions()
  } catch (error) {
    console.error('Erreur:', error)
    alert('Erreur lors de la suppression: ' + (error.response?.data?.error || error.message))
  } finally {
    loading.value = false
  }
}

// Load functions
const loadCatalogues = async () => {
  try {
    const response = await catalogueService.getAll()
    catalogues.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des catalogues:', error)
  }
}

const loadFamilles = async () => {
  try {
    const response = await familleService.getAll()
    familles.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des familles:', error)
  }
}

const loadProduits = async () => {
  try {
    const response = await produitService.getAll()
    produits.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des produits:', error)
  }
}

const loadStocks = async () => {
  try {
    const response = await stockService.getAll()
    stocks.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des stocks:', error)
  }
}

const loadLots = async () => {
  try {
    const response = await lotService.getAll()
    lots.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des lots:', error)
  }
}

const loadArticles = async () => {
  try {
    const response = await articleService.getAll()
    articles.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des articles:', error)
  }
}

const loadVarietes = async () => {
  try {
    const response = await varieteService.getAll()
    varietes.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des variétés:', error)
  }
}

const loadTypeVarietes = async () => {
  try {
    const response = await typeVarieteService.getAll()
    typeVarietes.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des types de variétés:', error)
  }
}

const loadPromotions = async () => {
  try {
    const response = await promotionService.getAll()
    promotions.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des promotions:', error)
  }
}

// Mount
onMounted(async () => {
  await Promise.all([
    loadCatalogues(),
    loadFamilles(),
    loadProduits(),
    loadStocks(),
    loadLots(),
    loadArticles(),
    loadVarietes(),
    loadTypeVarietes(),
    loadPromotions()
  ])
})
</script>

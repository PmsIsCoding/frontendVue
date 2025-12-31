<template>
  <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4" @click.self="close">
    <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" @click.stop>
      <!-- Header -->
      <div class="bg-gradient-to-r from-red-500 to-red-600 p-6 rounded-t-2xl">
        <div class="flex items-center text-white">
          <i class="pi pi-exclamation-triangle text-4xl mr-4"></i>
          <div>
            <h3 class="text-2xl font-bold">Erreur de suppression</h3>
            <p class="text-red-100 text-sm mt-1">Impossible de supprimer cet élément</p>
          </div>
        </div>
      </div>

      <!-- Body -->
      <div class="p-6 space-y-6">
        <!-- Error Message -->
        <div class="bg-red-50 border-2 border-red-200 rounded-xl p-4">
          <h4 class="font-bold text-red-900 mb-2 flex items-center">
            <i class="pi pi-info-circle mr-2"></i>
            Raison
          </h4>
          <p class="text-red-800 leading-relaxed">{{ errorMessage }}</p>
        </div>

        <!-- Dependencies Section -->
        <div v-if="dependencies && dependencies.length > 0" class="bg-amber-50 border-2 border-amber-200 rounded-xl p-4">
          <h4 class="font-bold text-amber-900 mb-3 flex items-center">
            <i class="pi pi-link mr-2"></i>
            Éléments dépendants ({{ dependencies.length }})
          </h4>
          <div class="space-y-2">
            <div 
              v-for="(dep, index) in dependencies" 
              :key="index"
              class="bg-white rounded-lg p-3 border border-amber-300 hover:shadow-md transition"
            >
              <div class="flex items-center justify-between">
                <div class="flex items-center">
                  <span class="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center font-bold text-sm mr-3">
                    {{ index + 1 }}
                  </span>
                  <div>
                    <p class="font-semibold text-gray-900">{{ dep.type }}</p>
                    <p class="text-sm text-gray-600">{{ dep.label || dep.name || `ID: ${dep.id}` }}</p>
                  </div>
                </div>
                <i class="pi pi-angle-right text-amber-500"></i>
              </div>
            </div>
          </div>
        </div>

        <!-- Solution Section -->
        <div class="bg-blue-50 border-2 border-blue-200 rounded-xl p-4">
          <h4 class="font-bold text-blue-900 mb-2 flex items-center">
            <i class="pi pi-lightbulb mr-2"></i>
            Solution
          </h4>
          <ul class="text-blue-800 space-y-2 list-disc list-inside">
            <li>Supprimez d'abord tous les éléments dépendants listés ci-dessus</li>
            <li>Ou modifiez les éléments dépendants pour supprimer leurs références</li>
            <li>Une fois les dépendances résolues, vous pourrez supprimer cet élément</li>
          </ul>
        </div>

        <!-- Technical Details (collapsible) -->
        <div v-if="technicalDetails" class="border border-gray-200 rounded-xl overflow-hidden">
          <button 
            @click="showTechnical = !showTechnical"
            class="w-full px-4 py-3 bg-gray-50 hover:bg-gray-100 transition flex items-center justify-between text-left"
          >
            <span class="font-semibold text-gray-700 flex items-center">
              <i class="pi pi-code mr-2"></i>
              Détails techniques
            </span>
            <i :class="['pi', showTechnical ? 'pi-chevron-up' : 'pi-chevron-down', 'text-gray-500']"></i>
          </button>
          <div v-show="showTechnical" class="p-4 bg-gray-50 border-t border-gray-200">
            <pre class="text-xs text-gray-700 whitespace-pre-wrap font-mono">{{ technicalDetails }}</pre>
          </div>
        </div>
      </div>

      <!-- Footer -->
      <div class="border-t border-gray-200 p-6 bg-gray-50 rounded-b-2xl">
        <button
          @click="close"
          class="w-full px-6 py-3 bg-gradient-to-r from-gray-600 to-gray-700 text-white rounded-lg hover:from-gray-700 hover:to-gray-800 shadow-md hover:shadow-lg transition-all duration-200 font-medium"
        >
          <i class="pi pi-times mr-2"></i>
          Fermer
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps({
  show: Boolean,
  errorMessage: String,
  dependencies: Array,
  technicalDetails: String
})

const emit = defineEmits(['close'])

const showTechnical = ref(false)

const close = () => {
  showTechnical.value = false
  emit('close')
}
</script>

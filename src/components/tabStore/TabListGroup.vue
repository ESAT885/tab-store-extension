<script setup lang="ts">
import { ref } from 'vue'

// Hangi tab seçili onu tutacağız
const activeTab = ref('tab1')

// Her tabın grubu için data
const tabGroups = [
  { id: 'tab1', label: 'Sekme 1', content: 'Bu Sekme 1 içeriği' },
  { id: 'tab2', label: 'Sekme 2', content: 'Bu Sekme 2 içeriği' },
  { id: 'tab3', label: 'Sekme 3', content: 'Bu Sekme 3 içeriği' },
]
</script>

<template>
  <div class="w-full max-w-md mx-auto p-4">
    <!-- Tabs Header -->
    <div class="tabs tabs-boxed">
      <button
        v-for="tab in tabGroups"
        :key="tab.id"
        @click="activeTab = tab.id"
        :class="{'tab-active': activeTab === tab.id}"
        class="tab"
      >
        {{ tab.label }}
      </button>
    </div>

    <!-- Tabs Content -->
    <div class="mt-4">
      <div v-for="tab in tabGroups" :key="tab.id" v-show="activeTab === tab.id">
        {{ tab.content }}
      </div>
    </div>
  </div>
</template>

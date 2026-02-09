<script setup lang="ts">
import TabItem from './TabItem.vue'

const props = defineProps<{ tabs: any[] }>()
const emit = defineEmits<{
  (e: 'open', url: string): void
  (e: 'delete', url: string): void
}>()
</script>

<template>
  <ul class="list mt-1 bg-base-100 rounded-xl shadow-inner max-h-[260px] overflow-y-auto divide-y divide-gray-200 dark:divide-gray-700">
    <li v-if="props.tabs.length === 0" class="p-4 text-center text-gray-400 dark:text-gray-500 opacity-70">
      Henüz kayıtlı sekme yok 👀
    </li>

    <TabItem
      v-for="tab in props.tabs"
      :key="tab.url"
      :tab="tab"
      @open="url => emit('open', url)"
      @delete="url => emit('delete', url)"
    />
  </ul>
</template>

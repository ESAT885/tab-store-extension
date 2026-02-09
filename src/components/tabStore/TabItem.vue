<script setup lang="ts">

type Tab = {
  url: string
  title: string
  domain: string
  favIconUrl: string
}

const props = defineProps<{ tab: Tab }>()
const emit = defineEmits<{
  (e: 'open', url: string): void
  (e: 'delete', url: string): void
}>()
</script>

<template>
  <li
    class="list-row flex items-center gap-3 p-3 hover:bg-indigo-50 dark:hover:bg-indigo-900 transition rounded-lg tooltip "
    :data-tip="props.tab.title"
  >
    <!-- Favicon -->
    <img class="w-8 h-8 rounded-sm" :src="props.tab.favIconUrl"
      @error="(e) => (e.target as HTMLImageElement).src='https://via.placeholder.com/32'" />

    <!-- Tab Info -->
    <div class="flex-1 min-w-0">
      <div class="font-medium truncate">{{ props.tab.title }}</div>
      <div class="text-xs uppercase font-semibold opacity-60 truncate">{{ props.tab.domain }}</div>
    </div>

    <!-- Actions -->
    <div class="flex gap-1">
      <!-- Open Tab Button -->
      <button @click="$emit('open', props.tab.url)" class="btn btn-square btn-ghost text-indigo-500 hover:text-indigo-600 transition">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 7h6m0 0v6m0-6L10 16" />
        </svg>
      </button>

      <!-- Delete Tab Button -->
      <button @click="$emit('delete', props.tab.url)" class="btn btn-square btn-ghost text-red-500 hover:text-red-600 transition">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5-4h4a1 1 0 011 1v1H9V4a1 1 0 011-1z" />
        </svg>
      </button>
    </div>
  </li>
</template>

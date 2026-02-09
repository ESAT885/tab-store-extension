<script setup lang="ts">


const props = defineProps<{
  tabsLength: number
  toggleDark: () => void
  exportJSON: () => void
}>()
</script>

<template>
  <header class="mb-4 flex items-center justify-between">
    <div>
      <h1 class="text-lg font-bold flex items-center gap-2">🗂 Tab Store</h1>
      <p class="text-xs text-gray-500 dark:text-gray-400">{{ props.tabsLength }} kayıtlı sekme</p>
    </div>

    <!-- Dropdown Ayarlar -->
    <div class="dropdown dropdown-end">
      <label tabindex="0" class="btn btn-sm btn-outline rounded-full text-[10px] flex items-center gap-1">
        ⚙️ Ayarlar
      </label>
      <ul tabindex="0"
        class="dropdown-content menu p-2 shadow-lg bg-base-100 rounded-box w-52 border border-gray-200 dark:border-gray-700">
        <!-- <li><a @click="props.toggleDark" class="hover:bg-indigo-100 dark:hover:bg-indigo-800 transition">Tema Değiştir</a></li> -->
        <li><a @click="props.exportJSON" class="hover:bg-indigo-100 dark:hover:bg-indigo-800 transition">Export JSON</a></li>
        <!-- <li><a class="hover:bg-indigo-100 dark:hover:bg-indigo-800 transition">Hakkında v1.0</a></li> -->
      </ul>
    </div>
  </header>
</template>

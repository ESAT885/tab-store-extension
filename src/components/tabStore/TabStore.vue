<script setup lang="ts">
import { ref, onMounted, watch } from 'vue'
import TabHeader from './TabHeader.vue'
import TabList from './TabList.vue'
import TabListGroup from './TabListGroup.vue'
type SavedTab = {
  url: string
  title: string
  domain: string
  savedAt: number
  favIconUrl: string
}

const tabs = ref<SavedTab[]>([])
const loading = ref(false)
const dark = ref(false)

// ------------------- DATA -------------------
const loadTabs = () => {
  chrome.runtime.sendMessage({ type: 'GET_SAVED_TABS' }, (res: SavedTab[]) => {
    tabs.value = res || []
  })
}

// ------------------- ACTIONS -------------------
const saveAllTabs = () => {
  loading.value = true
  chrome.runtime.sendMessage({ type: 'SAVE_ALL_TABS' }, () => {
    loadTabs()
    loading.value = false
  })
}

const deleteTab = (url: string) => {
  chrome.runtime.sendMessage({ type: 'DELETE_TAB', url }, loadTabs)
}

const openTab = (url: string) => chrome.tabs.create({ url })

const exportJSON = () => {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(tabs.value, null, 2))
  const a = document.createElement('a')
  a.href = dataStr
  a.download = 'tabs.json'
  a.click()
}

// ------------------- DARK MODE -------------------
const toggleDark = () => {
  dark.value = !dark.value
  chrome.storage.local.set({ darkMode: dark.value })
}

onMounted(() => {
  loadTabs()
  chrome.storage.local.get({ darkMode: false }, (res: { darkMode: boolean }) => {
    dark.value = res.darkMode
  })
})


const selectedTab = ref(1)

// Tab değiştirme fonksiyonu
function selectTab(tabNumber: number) {
  selectedTab.value = tabNumber
}
</script>

<template>
  <div class="relative w-[460px] p-4 font-sans transition-colors duration-300 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 rounded-2xl shadow-lg">

    <TabHeader :tabsLength="tabs.length" :toggleDark="toggleDark" :exportJSON="exportJSON" />

    <div role="tablist" class="tabs tabs-box bg-transparent">
      <a :class="{ 'tab-active': selectedTab === 1 }" @click="selectTab(1)" role="tab" class="tab ">Liste</a>
      <a :class="{ 'tab-active': selectedTab === 2 }" @click="selectTab(2)" role="tab" class="tab ">Gruplar</a>

    </div>
    <div v-show="selectedTab === 1">
      <TabList :tabs="tabs" @open="openTab" @delete="deleteTab" />

      <div class="mt-4 flex flex-col gap-2">
        <button @click="saveAllTabs" :disabled="loading"
          class="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-2 font-medium flex items-center justify-center gap-2 transition disabled:opacity-50">
          <span v-if="loading" class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          {{ loading ? 'Kaydediliyor…' : '+ Tüm Sekmeleri Kaydet' }}
        </button>
      </div>
    </div>
    <div v-show="selectedTab === 2">
      <p class="p-4 text-center text-gray-400 dark:text-gray-500 opacity-70">
        Sekme gruplama özelliği yakında geliyor 🚧</p>
    </div>
  </div>
</template>

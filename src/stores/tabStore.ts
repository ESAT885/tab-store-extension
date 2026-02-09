import { defineStore } from 'pinia'
import { ref } from 'vue'

export type SavedTab = {
  url: string
  title: string
  domain: string
  savedAt: number
  favIconUrl: string
}

export const useTabStore = defineStore('tabStore', () => {
  const tabs = ref<SavedTab[]>([])
  const loading = ref(false)
  const dark = ref(false)

  const loadTabs = () => {
    chrome.runtime.sendMessage({ type: 'GET_SAVED_TABS' }, (res: SavedTab[]) => {
      tabs.value = res || []
    })
  }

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

  const toggleDark = () => {
    dark.value = !dark.value
    chrome.storage.local.set({ darkMode: dark.value })
  }

  return { tabs, loading, dark, loadTabs, saveAllTabs, deleteTab, openTab, exportJSON, toggleDark }
})

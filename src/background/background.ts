
chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {

  // 🔹 TÜM TABLERİ KAYDET
  if (msg.type === 'SAVE_ALL_TABS') {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const data = tabs
        .filter(t => t.url && t.title)
        .map(t => ({
          url: t.url!,
          title: t.title!,
          domain: new URL(t.url!).hostname,
          favIconUrl: t.favIconUrl || `https://www.google.com/s2/favicons?domain=${new URL(t.url!).hostname}&sz=32`,
          savedAt: Date.now()
        }))

      chrome.storage.local.get({ savedTabs: [] }, (res) => {
        const existing = res.savedTabs as any[]

        const merged = [
          ...existing,
          ...data.filter(d => !existing.some(e => e.url === d.url))
        ]

        chrome.storage.local.set({ savedTabs: merged }, () => {
          sendResponse({
            message: `✅ ${data.length} sekme kaydedildi`
          })
        })
      })
    })

    return true
  }

  // 🔹 KAYITLI TABLERİ GETİR
  if (msg.type === 'GET_SAVED_TABS') {
    chrome.storage.local.get({ savedTabs: [] }, (res) => {
      sendResponse(res.savedTabs)
    })
    return true
  }

  // 🔹 TAB SİL
  if (msg.type === 'DELETE_TAB') {
    chrome.storage.local.get({ savedTabs: [] }, (res) => {
      const existing = res.savedTabs as any[]
      const filtered = existing.filter(
        (t: any) => t.url !== msg.url
      )
      chrome.storage.local.set({ savedTabs: filtered }, () => {
        sendResponse(true)
      })
    })
    return true
  }

  // 🔹 TAB AÇ
  if (msg.type === 'OPEN_TAB') {
    chrome.tabs.create({ url: msg.url })
  }
})

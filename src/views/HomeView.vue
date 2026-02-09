<script setup lang="ts">
const getCurrentTab = async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  })
  alert(tab?.url)
}
</script>

<template>
  <div style="width:300px;padding:12px">
    <h3>Vue Chrome Extension 🚀</h3>
    <button @click="getCurrentTab">
      Aktif Sekme URL
    </button>
  </div>
</template>

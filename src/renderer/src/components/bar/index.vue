<!--
 * @Author: rk
 * @Description:
 * @Date: 2025-09-02 18:10:19
 * @LastEditors: rk
 * @LastEditTime: 2025-09-04 08:38:02
-->
<template>
  <div class="title-bar" :style="{ width: expandState ? '' : '510px' }">
    <div
      class="title-bar-left"
      :style="{ backgroundColor: expandState ? 'rgba(221,228,234,0.9)' : '#fff' }"
    >
      <img src="~@/assets/bar/logo.svg" alt="图标" class="icon" />
      <div class="title">流量监控系统</div>
    </div>

    <div class="title-bar-right">
      <div class="operating-button close-button" @click="closeWindow">
        <img src="~@/assets/bar/close.svg" alt="" />
      </div>
      <div class="operating-button minimum-button" @click="minimumWindow">
        <img src="~@/assets/bar/minimum.svg" alt="" />
      </div>
      <div v-if="expandState" class="operating-button expand-button" @click="expandWindow">
        <img src="~@/assets/bar/expand.svg" alt="" />
      </div>
      <div style="width: 10px"></div>
    </div>
  </div>
</template>

<script setup name="TitleBar">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
const route = useRoute()
const expandState = ref(false)

const closeWindow = () => {
  window.close()
}

const minimumWindow = () => {
  window.ipcRenderer.send('minimizing')
}

const expandWindow = () => {
  window.ipcRenderer.send('expandWindow', {
    screenWidth: window.screen.width,
    screenHeight: window.screen.height
  })
}
onMounted(() => {
  expandState.value = !(route.path === '/' || route.path === '/login')
})
</script>

<style>
@import './index.css';
</style>

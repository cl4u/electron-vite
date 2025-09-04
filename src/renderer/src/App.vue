<template>
  <div>
    <bar :key="barIndex" />
    <router-view @updateBar="updateBar"></router-view>
  </div>
</template>
<script setup>
import { ref } from 'vue'
import bar from './components/bar/index.vue'

const barIndex = ref('bar-default')

const updateBar = () => {
  barIndex.value = new Date().getTime()
}
</script>
<style lang="less">
@import './assets/css/style.less';
</style>

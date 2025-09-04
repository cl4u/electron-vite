<template>
  <div class="flow-main" :style="{ height: screenHeight + 'px' }">
    <div class="flow-main-left">
      <sidebar />
    </div>
    <div class="flow-main-right">
      <router-view />
    </div>
  </div>
</template>

<script setup name="index">
import sidebar from '../../components/sidebar/index.vue'
import { ref, onMounted, onUnmounted } from 'vue'
const screenWidth = ref((window.screen.width / 5) * 3 + 100)
const screenHeight = ref(window.innerHeight - 50)

const emit = defineEmits(['updateBar'])

emit('updateBar')
const updateHeight = () => {
  screenHeight.value = window.innerHeight - 50
}
onMounted(() => {
  updateHeight()
  window.addEventListener('resize', updateHeight)
})
onUnmounted(() => {
  window.removeEventListener('resize', updateHeight)
})
</script>

<style>
.flow-main {
  width: auto;
  border-left: 1px solid #d9d9d9;
  border-bottom: 1px solid #d9d9d9;
  border-right: 1px solid #d9d9d9;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1);
  overflow-y: hidden;
  color: #151717;
}
.flow-main-left {
  width: 25%;
  height: 100%; /* 左侧自适应父容器高度 */
  float: left;
  background-color: rgba(221, 228, 234, 0.9);
  border-bottom-left-radius: 20px;
}
.flow-main-right {
  width: 75%;
  height: 100%; /* 右侧自适应父容器高度 */
  float: left;
  background-color: white;
}
</style>

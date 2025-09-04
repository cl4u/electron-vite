<template>
  <div class="face-main">
    <div class="faceMain"></div>
    <button v-loading="backLoading" class="btn" @click="backReturn">返回登录</button>
  </div>
</template>

<script setup name="">
import 'face-effet/effet/effet.css'
import effet from 'face-effet/effet/effet'
import { onUnmounted, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const backLoading = ref(false)
const faceEffet = ref(effet)
const backReturn = () => {
  if (backLoading.value) {
    return
  }
  // 先销毁人脸容器
  faceEffet.value.close()
  backLoading.value = true
  setTimeout(() => {
    backLoading.value = false
    router.push({
      path: '/login'
    })
  }, 1000)
}

const callBack = (data) => {
  // 判断阶段是否成功
  if (data.progressMessage === 'success') {
    if (!data.base64Array || data.base64Array.length === 0) {
      return
    }
    Promise.all(data.base64Array)
      .then((base64Strings) => {
        // 人脸数据：base64Strings
        // 这里调用后端
        if (base64Strings) {
          faceEffet.value.close()
          setTimeout(() => {
            router.push({
              path: '/main',
              query: {
                base64: base64Strings[0]
              }
            })
            const screenWith = window.screen.width
            const screenHeight = window.screen.height
            window.ipcRenderer.send('toMain', {
              username: 'admin',
              token: '',
              screenWith,
              screenHeight
            })
          }, 1000)
        }
      })
      .catch((error) => {
        console.error(error)
      })
  }
}

onMounted(() => {
  faceEffet.value.init({
    el: 'faceMain',
    callback: callBack
  })
})
onUnmounted(() => {
  if (faceEffet.value) {
    faceEffet.value.close()
  }
})
</script>

<style>
.face-main {
  width: 510px;
  height: 500px;
  background-color: white;
  border-bottom: 1px solid #d9d9d9;
  border-left: 1px solid #d9d9d9;
  border-right: 1px solid #d9d9d9;
  box-shadow: 0px 4px 6px rgba(0, 0, 0, 0.1); /* 添加阴影 */
  user-select: none;
  -webkit-app-region: no-drag;
  border-bottom-left-radius: 20px;
  border-bottom-right-radius: 20px;
  display: flex;
  justify-content: center;
  align-content: center;
}

.faceMain {
  margin-top: -70px;
}

.face-main .btn {
  width: 10em;
  height: 2.3em;
  margin: 0.5em;
  background: #151717;
  color: white;
  border: none;
  border-radius: 0.325em;
  font-size: 20px;
  font-weight: bold;
  cursor: pointer;
  z-index: 1;
  overflow: hidden;
  position: absolute;
  bottom: 100px;
}
</style>

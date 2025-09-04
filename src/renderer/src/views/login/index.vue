<template>
  <div class="login-main" v-loading="changeRegLoading || submitLoading">
    <form class="form" @submit.prevent="submit">
      <div class="flex-column">
        <label>账户</label>
      </div>
      <div class="inputForm">
        <img src="~@/assets/login/email.svg" alt="email" />
        <input type="text" class="input" v-model="loginObj.username" placeholder="您的账户" />
      </div>
      <div class="flex-column">
        <label>密码</label>
      </div>
      <div class="inputForm">
        <img src="~@/assets/login/pass.svg" alt="pass" />
        <input
          :type="showPassword ? 'text' : 'password'"
          class="input"
          v-model="loginObj.password"
          placeholder="您的密码"
        />
        <img
          src="~@/assets/login/eye.svg"
          alt="toggle password visibility"
          class="eye-icon"
          @click="togglePasswordVisibility"
        />
      </div>

      <div v-if="regState" class="flex-column">
        <label>确认密码</label>
      </div>
      <div v-if="regState" class="inputForm">
        <img src="~@/assets/login/pass.svg" alt="" />
        <input
          :type="showConfirmPassword ? 'text' : 'password'"
          class="input"
          v-model="loginObj.confirmPassword"
          placeholder="确认密码"
        />
        <img
          src="~@/assets/login/eye.svg"
          alt="toggle password visibility"
          class="eye-icon"
          @click="toggleConfirmPasswordVisibility"
        />
      </div>

      <div v-if="!regState" class="flex-row">
        <span class="span">忘记密码?</span>
      </div>

      <button type="submit" class="button-submit">{{ regState ? '注 册' : '登 录' }}</button>

      <p v-if="!regState" class="p">
        没有账户?
        <span class="span" @click="toggleRegisterState">注 册</span>
      </p>
      <p v-else class="p">
        点击返回
        <span class="span" @click="toggleRegisterState">登 录</span>
      </p>

      <p class="p line">或者以下方式登录</p>

      <div class="flex-row">
        <button type="button" class="btn google" @click="showServiceUpgradeMessage('face')">
          <img src="~@/assets/login/face.svg" alt="google" width="25" height="25" />
          人脸登录
        </button>
        <button type="button" class="btn apple" @click="showServiceUpgradeMessage('sso')">
          <img src="~@/assets/login/sso.svg" alt="apple" width="25" height="25" />
          网页SSO登录
        </button>
      </div>
    </form>
  </div>
</template>

<script setup name="">
import { getCurrentInstance, ref } from 'vue'
import { useRouter } from 'vue-router'

const proxy = getCurrentInstance().proxy
const router = useRouter()
const changeRegLoading = ref(false)
const submitLoading = ref(false)
const regState = ref(false)
const showPassword = ref(false)
const showConfirmPassword = ref(false)
const loginObj = ref({
  username: '',
  password: '',
  confirmPassword: ''
})

const emits = defineEmits(['updateBar'])
emits('updateBar')
const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value
}
const toggleConfirmPasswordVisibility = () => {
  showConfirmPassword.value = !showConfirmPassword.value
}

const toggleRegisterState = () => {
  changeRegLoading.value = true
  setTimeout(() => {
    regState.value = !regState.value
    if (!regState.value) {
      loginObj.value = {
        username: '',
        password: '',
        confirmPassword: ''
      }
    }
    changeRegLoading.value = false
  }, 1000)
}
const showServiceUpgradeMessage = (type) => {
  if (type === 'face') {
    router.push('/face')
  } else {
    window.open('https://www.baidu.com', '_blank')
  }
}
const submit = () => {
  if (!loginObj.value.username || !loginObj.value.password) {
    proxy.$message.info('请输入完整的账户信息')
    return
  }
  if (regState.value && loginObj.password !== loginObj.confirmPassword) {
    proxy.$message.info('请输入相同的密码')
    return
  }
  submitLoading.value = true
  setTimeout(() => {
    router.push('/main')
    const screenWidth = window.screen.width
    const screenHeight = window.screen.height

    window.ipcRenderer.send('toMain', {
      username: loginObj.value.username,
      token: '',
      screenWidth,
      screenHeight
    })

    submitLoading.value = false
  }, 1000)
}
</script>

<style>
@import './index.css';
.el-loading-spinner .path {
  stroke: #151717 !important;
}
.el-loading-mask {
  border-radius: 20px !important;
  width: 510px !important;
}
</style>

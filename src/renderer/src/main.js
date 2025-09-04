import { createApp } from 'vue'
import 'typeface-roboto'
import ElementPlus, { ElMessage } from 'element-plus'
import 'element-plus/dist/index.css'
import App from './App.vue'

import router from './router'

const app = createApp(App)
app.use(router)
app.use(ElementPlus)

app.config.globalProperties.$message = ElMessage

app.mount('#app')

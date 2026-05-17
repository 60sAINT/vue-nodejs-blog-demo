// ES Modules (import) - 现代浏览器/打包工具使用
// 对比 CommonJS: const x = require('x')  vs  import x from 'x'
import { createApp } from 'vue'
import { createPinia } from 'pinia'
import 'virtual:uno.css'
import './style.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(createPinia())  // 注册 Pinia 状态管理
app.use(router)         // 注册路由
app.mount('#app')

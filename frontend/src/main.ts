import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store, { useAppStore } from './store'

// Mock 数据（生产环境也启用，正式上线时删除此行）
import './mock'

// 样式
import '@/styles/index.scss'
import 'element-plus/es/components/message/style/css'
import 'element-plus/es/components/message-box/style/css'
import 'element-plus/es/components/notification/style/css'

// Element Plus 图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

const app = createApp(App)

// 注册所有图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 挂载插件
app.use(store)
app.use(router)

// 初始化应用配置
const appStore = useAppStore()
appStore.initTheme()

app.mount('#app')

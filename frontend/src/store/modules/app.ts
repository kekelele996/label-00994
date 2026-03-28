import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore(
  'app',
  () => {
    // State
    const sidebarCollapsed = ref(false)
    const device = ref<'desktop' | 'mobile'>('desktop')
    const theme = ref<'light' | 'dark'>('light')
    const language = ref('zh-CN')
    const size = ref<'default' | 'small' | 'large'>('default')
    const siteName = ref('Vue3 Enterprise')

    // Getters
    const isDark = computed(() => theme.value === 'dark')
    const isMobile = computed(() => device.value === 'mobile')

    // Actions
    function toggleSidebar() {
      sidebarCollapsed.value = !sidebarCollapsed.value
    }

    function setDevice(val: 'desktop' | 'mobile') {
      device.value = val
    }

    function toggleTheme() {
      theme.value = theme.value === 'light' ? 'dark' : 'light'
      updateTheme()
    }

    function setTheme(val: 'light' | 'dark') {
      theme.value = val
      updateTheme()
    }

    function updateTheme() {
      if (theme.value === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
    }

    function setLanguage(val: string) {
      language.value = val
    }

    function setSize(val: 'default' | 'small' | 'large') {
      size.value = val
    }

    function setSiteName(val: string) {
      siteName.value = val
    }

    // 获取站点名称缩写（用于折叠状态）
    const siteNameShort = computed(() => {
      if (!siteName.value) return 'V3'
      const name = siteName.value.trim()
      if (!name) return 'V3'
      
      // 如果是中文，取前两个字符
      if (/[\u4e00-\u9fa5]/.test(name.charAt(0))) {
        return name.substring(0, 2) || name.charAt(0)
      } else {
        // 英文或其他，取前两个字符并转为大写
        return name.substring(0, 2).toUpperCase() || name.charAt(0).toUpperCase()
      }
    })

    // 初始化主题
    function initTheme() {
      updateTheme()
    }

    return {
      // State
      sidebarCollapsed,
      device,
      theme,
      language,
      size,
      siteName,
      // Getters
      isDark,
      isMobile,
      siteNameShort,
      // Actions
      toggleSidebar,
      setDevice,
      toggleTheme,
      setTheme,
      setLanguage,
      setSize,
      setSiteName,
      initTheme,
    }
  },
  {
    persist: {
      key: 'app-store',
      paths: ['sidebarCollapsed', 'theme', 'language', 'size', 'siteName'],
    },
  }
)

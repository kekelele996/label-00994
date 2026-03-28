import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { userApi, type UserInfo, type LoginParams } from '@/api/user'
import router from '@/router'

export const useUserStore = defineStore(
  'user',
  () => {
    // State
    const token = ref('')
    const refreshToken = ref('')
    const userInfo = ref<UserInfo>({
      id: '',
      username: '',
      name: '',
      avatar: '',
      role: '',
      permissions: [],
    })

    // Getters
    const isLoggedIn = computed(() => !!token.value)
    const userName = computed(() => userInfo.value.name || userInfo.value.username)
    const userAvatar = computed(
      () => userInfo.value.avatar || 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png'
    )
    const hasPermission = (permission: string) => userInfo.value.permissions?.includes(permission) ?? false

    // Actions
    async function login(params: LoginParams) {
      try {
        const res = await userApi.login(params)
        token.value = res.token
        if (res.refreshToken) {
          refreshToken.value = res.refreshToken
        }
        await getUserInfo()
        return res
      } catch (error) {
        throw error
      }
    }

    async function getUserInfo() {
      try {
        const res = await userApi.getUserInfo()
        userInfo.value = res
        return res
      } catch (error) {
        throw error
      }
    }

    async function logout() {
      try {
        if (token.value) {
          await userApi.logout().catch(() => {})
        }
      } finally {
        resetState()
        router.push('/login')
      }
    }

    function resetState() {
      token.value = ''
      refreshToken.value = ''
      userInfo.value = {
        id: '',
        username: '',
        name: '',
        avatar: '',
        role: '',
        permissions: [],
      }
    }

    function setToken(t: string) {
      token.value = t
    }

    return {
      // State
      token,
      refreshToken,
      userInfo,
      // Getters
      isLoggedIn,
      userName,
      userAvatar,
      hasPermission,
      // Actions
      login,
      getUserInfo,
      logout,
      resetState,
      setToken,
    }
  },
  {
    persist: {
      key: 'user-store',
      paths: ['token', 'refreshToken', 'userInfo'],
    },
  }
)

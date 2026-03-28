<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useUserStore } from '@/store/modules/user'
import type { FormInstance, FormRules } from 'element-plus'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const formRef = ref<FormInstance>()
const loading = ref(false)

const form = reactive({
  username: '',
  password: '',
  remember: false,
})

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码至少6位', trigger: 'blur' },
  ],
}

const handleLogin = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) return

  loading.value = true
  try {
    await userStore.login({
      username: form.username,
      password: form.password,
    })
    const redirect = (route.query.redirect as string) || '/'
    router.push(redirect)
  } catch (error) {
    console.error('登录失败:', error)
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-container">
    <div class="login-banner">
      <div class="banner-content">
        <div class="logo-section">
          <div class="logo-icon">
            <el-icon :size="48"><Monitor /></el-icon>
          </div>
          <h1 class="logo-title">Vue3 Enterprise</h1>
        </div>
        <p class="banner-desc">基于 Vue3 + TypeScript + Element Plus 的企业级后台管理系统</p>
        <div class="feature-list">
          <div class="feature-item">
            <el-icon><Check /></el-icon>
            <span>开箱即用的中后台解决方案</span>
          </div>
          <div class="feature-item">
            <el-icon><Check /></el-icon>
            <span>完善的权限管理与路由守卫</span>
          </div>
          <div class="feature-item">
            <el-icon><Check /></el-icon>
            <span>丰富的组件与工具函数封装</span>
          </div>
        </div>
      </div>
      <div class="banner-decoration">
        <div class="circle circle-1"></div>
        <div class="circle circle-2"></div>
        <div class="circle circle-3"></div>
      </div>
    </div>

    <div class="login-main">
      <div class="login-card">
        <div class="login-header">
          <h2 class="login-title">欢迎回来</h2>
          <p class="login-subtitle">请输入您的账号信息登录系统</p>
        </div>

        <el-form ref="formRef" :model="form" :rules="rules" class="login-form" size="large">
          <el-form-item prop="username">
            <el-input v-model="form.username" placeholder="用户名" prefix-icon="User" clearable />
          </el-form-item>
          <el-form-item prop="password">
            <el-input v-model="form.password" type="password" placeholder="密码" prefix-icon="Lock" show-password @keyup.enter="handleLogin" />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" class="login-btn" :loading="loading" @click="handleLogin">
              {{ loading ? '登录中...' : '登 录' }}
            </el-button>
          </el-form-item>
        </el-form>



        <div class="demo-account">
          <el-alert type="info" :closable="false" show-icon>
            <template #title>演示账号：admin / 123456 或 user / 123456</template>
          </el-alert>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.login-container {
  display: flex;
  min-height: 100vh;
  background: #f1f5f9;
}

.login-banner {
  position: relative;
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #1e293b 0%, #334155 100%);
  overflow: hidden;
  @media (max-width: 900px) { display: none; }
}

.banner-content {
  position: relative;
  z-index: 1;
  padding: 40px;
  color: #fff;
  max-width: 480px;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
}

.logo-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 72px;
  height: 72px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 16px;
}

.logo-title {
  font-size: 32px;
  font-weight: 700;
  margin: 0;
}

.banner-desc {
  font-size: 16px;
  color: #94a3b8;
  margin: 0 0 32px;
  line-height: 1.6;
}

.feature-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: #cbd5e1;
  .el-icon { color: #10b981; }
}

.banner-decoration {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.03);
}
.circle-1 { width: 400px; height: 400px; top: -100px; right: -100px; }
.circle-2 { width: 300px; height: 300px; bottom: -50px; left: -50px; }
.circle-3 { width: 200px; height: 200px; top: 50%; left: 50%; transform: translate(-50%, -50%); }

.login-main {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 520px;
  padding: 40px;
  background: #fff;
  @media (max-width: 900px) { width: 100%; }
}

.login-card {
  width: 100%;
  max-width: 380px;
}

.login-header {
  margin-bottom: 32px;
}

.login-title {
  font-size: 28px;
  font-weight: 600;
  color: #1e293b;
  margin: 0 0 8px;
}

.login-subtitle {
  font-size: 14px;
  color: #64748b;
  margin: 0;
}

.login-form {
  :deep(.el-input__wrapper) {
    border-radius: 8px;
    box-shadow: 0 0 0 1px #e2e8f0 inset;
    &:hover, &.is-focus { box-shadow: 0 0 0 1px var(--el-color-primary) inset; }
  }
  :deep(.el-form-item) { margin-bottom: 20px; }
}


.login-btn {
  width: 100%;
  height: 44px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
}



.demo-account {
  margin-top: 24px;
  :deep(.el-alert) {
    border-radius: 8px;
    background: #f0f9ff;
    border: 1px solid #bae6fd;
    .el-alert__title { font-size: 12px; color: #0369a1; }
  }
}
</style>

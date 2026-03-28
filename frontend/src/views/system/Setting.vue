<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { storage } from '@/utils'
import { useAppStore } from '@/store'

const appStore = useAppStore()
const STORAGE_KEY = 'system-settings'

const form = reactive({
  siteName: appStore.siteName || 'Vue3 Enterprise',
  logo: '',
  copyright: '© 2024 Vue3 Enterprise. All rights reserved.',
  emailNotify: false,
  smsNotify: false,
  pushNotify: false,
})

onMounted(() => {
  const saved = storage.get(STORAGE_KEY)
  if (saved) {
    Object.assign(form, saved)
    // 同步站点名称到store
    if (saved.siteName) {
      appStore.setSiteName(saved.siteName)
    }
  } else {
    // 如果没有保存的设置，使用store中的值
    form.siteName = appStore.siteName
  }
})

const handleSave = async () => {
  try {
    await ElMessageBox.confirm('确定要保存当前设置吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
    
    storage.set(STORAGE_KEY, { ...form })
    // 同步更新store中的站点名称
    appStore.setSiteName(form.siteName)
    ElMessage.success('设置保存成功')
  } catch {
    // 用户取消操作，不执行任何操作
  }
}
</script>

<template>
  <div class="page-container">
    <el-card shadow="never">
      <template #header>
        <div class="card-title">
          <el-icon><Setting /></el-icon>
          <span>系统设置</span>
        </div>
      </template>

      <el-form :model="form" label-width="100px" style="max-width: 500px">
        <el-divider content-position="left">基本设置</el-divider>
        <el-form-item label="站点名称">
          <el-input 
            v-model="form.siteName" 
            :maxlength="20" 
            show-word-limit
            placeholder="请输入站点名称（最多20个字符）"
          />
        </el-form-item>
        <el-form-item label="版权信息">
          <el-input v-model="form.copyright" type="textarea" :rows="2" />
        </el-form-item>

        <el-divider content-position="left">通知设置</el-divider>
        <el-form-item label="邮件通知">
          <el-switch v-model="form.emailNotify" />
        </el-form-item>
        <el-form-item label="短信通知">
          <el-switch v-model="form.smsNotify" />
        </el-form-item>
        <el-form-item label="推送通知">
          <el-switch v-model="form.pushNotify" />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" @click="handleSave">保存设置</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}
.card-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 500;
}
</style>

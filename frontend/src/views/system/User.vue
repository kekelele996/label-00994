<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { storage, formatDate, validate } from '@/utils'

const STORAGE_KEY = 'user-list-data'

const loading = ref(false)
const dialogVisible = ref(false)
const dialogTitle = ref('新增用户')
const formRef = ref()

const searchForm = reactive({
  username: '',
  status: '',
})

// 实际用于筛选的条件（点击搜索后才更新）
const filterParams = reactive({
  username: '',
  status: '',
})

// 原始数据
const allData = ref<any[]>([])

// 默认初始数据
const defaultData = [
  { id: 1, username: 'zhangsan', name: '张三', email: 'zhangsan@example.com', role: '普通用户', status: 1, createTime: '2024-01-05 14:30:00' },
  { id: 2, username: 'lisi', name: '李四', email: 'lisi@example.com', role: '普通用户', status: 0, createTime: '2024-01-10 09:15:00' },
  { id: 3, username: 'wangwu', name: '王五', email: 'wangwu@example.com', role: '编辑', status: 1, createTime: '2024-01-15 16:45:00' },
]

// 过滤后的表格数据
const tableData = computed(() => {
  let result = [...allData.value]
  
  if (filterParams.username) {
    result = result.filter(item => 
      item.username.includes(filterParams.username) || 
      item.name.includes(filterParams.username)
    )
  }
  
  if (filterParams.status !== '') {
    result = result.filter(item => item.status === Number(filterParams.status))
  }
  
  return result
})

const form = reactive({
  id: 0,
  username: '',
  name: '',
  email: '',
  role: '',
  status: 1,
})

// 表单验证规则
const formRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { 
      validator: (_rule: any, value: string, callback: any) => {
        if (value && !validate.isEmail(value)) {
          callback(new Error('请输入正确的邮箱格式'))
        } else {
          callback()
        }
      }, 
      trigger: 'blur' 
    }
  ],
  role: [{ required: true, message: '请选择角色', trigger: 'change' }],
}

// 加载数据
const loadData = () => {
  const saved = storage.get(STORAGE_KEY)
  if (saved && Array.isArray(saved) && saved.length > 0) {
    allData.value = saved
  } else {
    allData.value = [...defaultData]
    saveData()
  }
}

// 保存数据
const saveData = () => {
  storage.set(STORAGE_KEY, allData.value)
}

// 生成新ID
const generateId = () => {
  if (allData.value.length === 0) return 1
  const maxId = Math.max(...allData.value.map(item => item.id))
  return maxId + 1
}

const handleSearch = () => {
  // 点击搜索时，将搜索条件同步到筛选参数
  filterParams.username = searchForm.username
  filterParams.status = searchForm.status
  ElMessage.success(`找到 ${tableData.value.length} 条数据`)
}

const handleReset = () => {
  searchForm.username = ''
  searchForm.status = ''
  filterParams.username = ''
  filterParams.status = ''
}

const handleAdd = () => {
  dialogTitle.value = '新增用户'
  Object.assign(form, { id: 0, username: '', name: '', email: '', role: '', status: 1 })
  dialogVisible.value = true
}

const handleEdit = (row: any) => {
  dialogTitle.value = '编辑用户'
  Object.assign(form, { ...row })
  dialogVisible.value = true
}

const handleDelete = (row: any) => {
  ElMessageBox.confirm(`确定删除用户「${row.name}」吗？`, '提示', {
    type: 'warning',
  }).then(() => {
    const index = allData.value.findIndex(item => item.id === row.id)
    if (index > -1) {
      allData.value.splice(index, 1)
      saveData()
      ElMessage.success('删除成功')
    }
  }).catch(() => {})
}

const handleSubmit = async () => {
  // 表单验证
  if (!formRef.value) return
  
  try {
    await formRef.value.validate()
  } catch {
    ElMessage.warning('请填写完整信息')
    return
  }

  // 邮箱格式验证
  if (!validate.isEmail(form.email)) {
    ElMessage.warning('请输入正确的邮箱格式')
    return
  }

  if (form.id === 0) {
    // 新增
    const newUser = {
      id: generateId(),
      username: form.username,
      name: form.name,
      email: form.email,
      role: form.role,
      status: form.status,
      createTime: formatDate(new Date()),
    }
    allData.value.push(newUser)
    saveData()
    ElMessage.success('新增成功')
  } else {
    // 编辑
    const index = allData.value.findIndex(item => item.id === form.id)
    if (index > -1) {
      allData.value[index] = {
        ...allData.value[index],
        username: form.username,
        name: form.name,
        email: form.email,
        role: form.role,
        status: form.status,
      }
      saveData()
      ElMessage.success('编辑成功')
    }
  }
  dialogVisible.value = false
}

// 初始化加载数据
onMounted(() => {
  loadData()
})
</script>

<template>
  <div class="page-container">
    <el-card class="search-card" shadow="never">
      <el-form :model="searchForm" inline>
        <el-form-item label="用户名">
          <el-input v-model="searchForm.username" placeholder="请输入用户名" clearable style="width: 200px" />
        </el-form-item>
        <el-form-item label="状态">
          <el-select v-model="searchForm.status" placeholder="请选择" clearable style="width: 120px">
            <el-option label="启用" value="1" />
            <el-option label="禁用" value="0" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><Refresh /></el-icon>重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <el-card class="table-card" shadow="never">
      <template #header>
        <div class="card-header">
          <span>用户列表</span>
          <el-button type="primary" @click="handleAdd">
            <el-icon><Plus /></el-icon>新增用户
          </el-button>
        </div>
      </template>

      <el-table :data="tableData" v-loading="loading" stripe>
        <el-table-column prop="username" label="用户名" width="120" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="email" label="邮箱" min-width="180" />
        <el-table-column prop="role" label="角色" width="120" />
        <el-table-column prop="status" label="状态" width="80">
          <template #default="{ row }">
            <el-tag :type="row.status === 1 ? 'success' : 'danger'">
              {{ row.status === 1 ? '启用' : '禁用' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column prop="createTime" label="创建时间" width="180" />
        <el-table-column label="操作" width="150" fixed="right">
          <template #default="{ row }">
            <el-button type="primary" link @click="handleEdit(row)">编辑</el-button>
            <el-button type="danger" link @click="handleDelete(row)">删除</el-button>
          </template>
        </el-table-column>
      </el-table>

      <div class="pagination-wrapper">
        <el-pagination 
          background 
          layout="total, sizes, prev, pager, next, jumper" 
          :total="tableData.length" 
          :page-size="10"
          :page-sizes="[10, 20, 50, 100]"
        />
      </div>
    </el-card>

    <el-dialog v-model="dialogVisible" :title="dialogTitle" width="500px">
      <el-form ref="formRef" :model="form" :rules="formRules" label-width="80px">
        <el-form-item label="用户名" prop="username">
          <el-input v-model="form.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="姓名" prop="name">
          <el-input v-model="form.name" placeholder="请输入姓名" />
        </el-form-item>
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" type="email" placeholder="请输入邮箱，如：user@example.com" />
        </el-form-item>
        <el-form-item label="角色" prop="role">
          <el-select v-model="form.role" placeholder="请选择角色" style="width: 100%">
            <el-option label="超级管理员" value="超级管理员" />
            <el-option label="普通用户" value="普通用户" />
            <el-option label="编辑" value="编辑" />
          </el-select>
        </el-form-item>
        <el-form-item label="状态">
          <el-radio-group v-model="form.status">
            <el-radio :value="1">启用</el-radio>
            <el-radio :value="0">禁用</el-radio>
          </el-radio-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="dialogVisible = false">取消</el-button>
        <el-button type="primary" @click="handleSubmit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.page-container {
  padding: 20px;
}
.search-card {
  margin-bottom: 16px;
  :deep(.el-card__body) { padding-bottom: 0; }
}
.table-card {
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
.pagination-wrapper {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>

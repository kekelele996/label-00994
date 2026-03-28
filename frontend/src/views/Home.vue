<script setup lang="ts">
import { useUserStore } from '@/store'
import { getGreeting } from '@/utils'

const userStore = useUserStore()

const todoList = [
  { id: 1, title: '完成项目需求文档', done: true },
  { id: 2, title: '代码审查', done: false },
  { id: 3, title: '部署测试环境', done: false },
  { id: 4, title: '团队周会', done: true },
]

const projectList = [
  { name: 'Vue3 Enterprise', progress: 75, status: '进行中', color: '#4f46e5' },
  { name: '移动端 App', progress: 45, status: '进行中', color: '#10b981' },
  { name: '数据分析平台', progress: 100, status: '已完成', color: '#6366f1' },
]
</script>

<template>
  <div class="home">
    <div class="welcome-section">
      <div class="welcome-left">
        <h1 class="welcome-title">{{ getGreeting() }}，{{ userStore.userName || '访客' }} 👋</h1>
        <p class="welcome-desc">欢迎使用 Vue3 企业级后台管理系统，祝您工作顺利！</p>
      </div>
      <div class="welcome-right">
        <img src="https://gw.alipayobjects.com/zos/rmsportal/RzwpdLnhmvDJToTdfDPe.png" alt="welcome" class="welcome-img" />
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon bg-blue-100 text-blue-600">
          <el-icon size="24"><User /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">1,234</span>
          <span class="stat-label">用户总数</span>
        </div>
        <div class="stat-trend up">
          <el-icon><Top /></el-icon> 12%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon bg-green-100 text-green-600">
          <el-icon size="24"><Document /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">567</span>
          <span class="stat-label">文档数量</span>
        </div>
        <div class="stat-trend up">
          <el-icon><Top /></el-icon> 8%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon bg-orange-100 text-orange-600">
          <el-icon size="24"><ChatDotRound /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">89</span>
          <span class="stat-label">消息通知</span>
        </div>
        <div class="stat-trend down">
          <el-icon><Bottom /></el-icon> 3%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon bg-purple-100 text-purple-600">
          <el-icon size="24"><TrendCharts /></el-icon>
        </div>
        <div class="stat-info">
          <span class="stat-value">99.9%</span>
          <span class="stat-label">系统可用率</span>
        </div>
        <div class="stat-trend up">
          <el-icon><Top /></el-icon> 0.1%
        </div>
      </div>
    </div>

    <div class="content-grid">
      <el-card class="project-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>项目进度</span>
          </div>
        </template>
        <div class="project-list">
          <div v-for="project in projectList" :key="project.name" class="project-item">
            <div class="project-info">
              <span class="project-name">{{ project.name }}</span>
              <el-tag :type="project.progress === 100 ? 'success' : 'primary'" size="small">
                {{ project.status }}
              </el-tag>
            </div>
            <el-progress :percentage="project.progress" :color="project.color" :stroke-width="8" />
          </div>
        </div>
      </el-card>

      <el-card class="todo-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>待办事项</span>
            <el-badge :value="todoList.filter(t => !t.done).length" type="danger">
            </el-badge>
          </div>
        </template>
        <div class="todo-list">
          <div v-for="item in todoList" :key="item.id" class="todo-item">
            <el-checkbox v-model="item.done" />
            <span :class="['todo-text', { done: item.done }]">{{ item.title }}</span>
          </div>
        </div>
      </el-card>

      <el-card class="activity-card" shadow="never">
        <template #header>
          <div class="card-header">
            <span>最近动态</span>
          </div>
        </template>
        <el-timeline>
          <el-timeline-item timestamp="今天 10:30" placement="top" color="#4f46e5">
            <p class="timeline-content">系统更新完成，新增用户管理模块</p>
          </el-timeline-item>
          <el-timeline-item timestamp="昨天 15:00" placement="top" color="#10b981">
            <p class="timeline-content">张三 提交了代码审查请求</p>
          </el-timeline-item>
          <el-timeline-item timestamp="2天前 09:00" placement="top" color="#f59e0b">
            <p class="timeline-content">项目 Vue3 Enterprise 进度更新至 75%</p>
          </el-timeline-item>
          <el-timeline-item timestamp="3天前 14:20" placement="top" color="#6366f1">
            <p class="timeline-content">数据分析平台项目已完成</p>
          </el-timeline-item>
        </el-timeline>
      </el-card>
    </div>
  </div>
</template>

<style scoped lang="scss">
.home {
  padding: 24px;
}

.welcome-section {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 32px;
  margin-bottom: 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 12px;
  color: #fff;
}

.welcome-left {
  flex: 1;
}

.welcome-title {
  font-size: 28px;
  font-weight: 600;
  margin: 0 0 8px;
}

.welcome-desc {
  font-size: 14px;
  opacity: 0.9;
  margin: 0;
}

.welcome-img {
  width: 180px;
  height: auto;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  position: relative;
}

.stat-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px;
  height: 56px;
  border-radius: 12px;
}

.stat-info {
  display: flex;
  flex-direction: column;
}

.stat-value {
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
}

.stat-label {
  font-size: 14px;
  color: #64748b;
}

.stat-trend {
  position: absolute;
  right: 20px;
  top: 20px;
  display: flex;
  align-items: center;
  gap: 2px;
  font-size: 12px;
  font-weight: 500;

  &.up {
    color: #10b981;
  }
  &.down {
    color: #ef4444;
  }
}

.content-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: 500;
}

.project-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.project-item {
  .project-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 8px;
  }
  .project-name {
    font-size: 14px;
    color: #1e293b;
  }
}

.todo-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 12px;
}

.todo-text {
  font-size: 14px;
  color: #1e293b;

  &.done {
    color: #94a3b8;
    text-decoration: line-through;
  }
}

.timeline-content {
  font-size: 14px;
  color: #475569;
  margin: 0;
}
</style>

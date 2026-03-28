# Vue3 Enterprise Template

## How to Run

### 使用 Docker Compose（推荐）

```bash
# 构建并启动服务
docker-compose up --build -d

# 查看服务状态
docker-compose ps

# 查看日志
docker-compose logs -f frontend

# 停止服务
docker-compose down
```

访问应用：http://localhost:8080

### 本地开发

```bash
# 进入前端目录
cd frontend

# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## Services

### Frontend Service

- **端口**: 8080
- **技术栈**: Vue 3 + Vite + TypeScript
- **UI框架**: Element Plus
- **样式**: TailwindCSS + SCSS
- **状态管理**: Pinia
- **路由**: Vue Router
- **HTTP客户端**: Axios

## 测试账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin  | 123456 | 管理员 |
| user   | 123456 | 普通用户 |

## 题目内容

帮我编写一套vue最新的基础开发框架，要求集成pinia、vue-router、vite、element-plus、tailwindCSS、scss、axios及对应的API请求封装（请求拦截和响应拦截、错误处理）、通用工具类函数封装、还有自动导入等等vite插件的集成，生成的框架最好能直接上手开发及二开。

### 核心技术栈

- **Vue 3**: 采用 Composition API，提供更好的代码组织和复用性
- **Vite**: 快速的构建工具，提供极速的开发体验
- **TypeScript**: 类型安全，提升代码质量和开发效率
- **Pinia**: Vue 3 官方推荐的状态管理库
- **Vue Router**: 官方路由管理器，支持路由守卫和动态路由
- **Element Plus**: 基于 Vue 3 的组件库，提供丰富的 UI 组件

### 样式方案

- **TailwindCSS**: 实用优先的 CSS 框架，快速构建现代化界面
- **SCSS**: CSS 预处理器，支持变量、嵌套、混入等高级特性

### HTTP 请求

- **Axios**: 基于 Promise 的 HTTP 客户端
- **请求拦截器**: 自动添加 Token、处理请求参数
- **响应拦截器**: 统一处理响应数据、错误处理
- **错误处理**: 完善的错误提示和异常处理机制

### 工具函数

- **通用工具类**: 日期格式化、防抖节流、深拷贝、数据转换等
- **存储工具**: 封装 localStorage 操作
- **验证工具**: 邮箱、手机号、身份证等格式验证

### Vite 插件集成

- **unplugin-auto-import**: 自动导入 Vue、Vue Router、Pinia 等 API
- **unplugin-vue-components**: 自动导入 Element Plus 组件
- **vite-plugin-mock**: Mock 数据支持，方便前后端分离开发

### 项目特性

- ✅ 开箱即用，配置完善
- ✅ 代码规范，TypeScript 支持
- ✅ 响应式设计，支持多端适配
- ✅ 权限管理，路由守卫
- ✅ 主题切换，暗色模式支持
- ✅ Mock 数据，开发友好
- ✅ 本地存储，数据持久化
- ✅ 表单验证，用户体验优化

### 项目结构

```
frontend/
├── src/
│   ├── api/           # API 接口定义
│   ├── assets/        # 静态资源
│   ├── components/    # 公共组件
│   ├── hooks/         # 组合式函数
│   ├── layout/        # 布局组件
│   ├── router/        # 路由配置
│   ├── store/         # 状态管理
│   ├── styles/        # 样式文件
│   ├── utils/         # 工具函数
│   └── views/         # 页面组件
├── mock/              # Mock 数据
├── public/             # 公共文件
└── dist/               # 构建输出
```

### 开发规范

- 使用 Composition API 编写组件
- 遵循 TypeScript 类型规范
- 组件命名采用 PascalCase
- 文件命名采用 kebab-case
- 代码提交前进行格式化检查

### 浏览器支持

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

### 许可证

MIT License

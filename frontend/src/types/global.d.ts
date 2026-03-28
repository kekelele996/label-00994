// 全局类型声明

// 分页参数
interface PageParams {
  page: number
  pageSize: number
}

// 分页响应
interface PageResult<T> {
  list: T[]
  total: number
  page: number
  pageSize: number
}

// 通用响应
interface ApiResult<T = any> {
  code: number
  data: T
  message: string
}

// 路由 Meta
declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    icon?: string
    hidden?: boolean
    affix?: boolean
    keepAlive?: boolean
    permissions?: string[]
  }
}

export {}

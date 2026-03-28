import axios, { type AxiosInstance, type AxiosRequestConfig, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios'
import { ElMessage, ElMessageBox } from 'element-plus'
import { useUserStore } from '@/store/modules/user'
import router from '@/router'

// 响应数据结构
interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
}

// 扩展请求配置
interface RequestConfig extends AxiosRequestConfig {
  loading?: boolean
  showError?: boolean
  retry?: number
  retryDelay?: number
}

// 错误码映射
const ERROR_MESSAGES: Record<number, string> = {
  400: '请求参数错误',
  401: '登录已过期，请重新登录',
  403: '没有权限访问',
  404: '请求资源不存在',
  405: '请求方法不允许',
  408: '请求超时',
  500: '服务器内部错误',
  502: '网关错误',
  503: '服务不可用',
  504: '网关超时',
}

// 业务错误码
const BUSINESS_ERROR_CODES = {
  SUCCESS: 200,
  TOKEN_EXPIRED: 401,
  FORBIDDEN: 403,
}

class Request {
  private instance: AxiosInstance
  private pendingRequests = new Map<string, AbortController>()

  constructor(config: AxiosRequestConfig) {
    this.instance = axios.create(config)
    this.setupInterceptors()
  }

  // 生成请求唯一标识
  private getRequestKey(config: AxiosRequestConfig): string {
    return `${config.method}-${config.url}-${JSON.stringify(config.params)}-${JSON.stringify(config.data)}`
  }

  // 取消重复请求
  private cancelDuplicateRequest(config: InternalAxiosRequestConfig): void {
    const key = this.getRequestKey(config)
    if (this.pendingRequests.has(key)) {
      this.pendingRequests.get(key)?.abort()
    }
    const controller = new AbortController()
    config.signal = controller.signal
    this.pendingRequests.set(key, controller)
  }

  // 移除已完成请求
  private removePendingRequest(config: AxiosRequestConfig): void {
    const key = this.getRequestKey(config)
    this.pendingRequests.delete(key)
  }

  private setupInterceptors(): void {
    // 请求拦截器
    this.instance.interceptors.request.use(
      (config) => {
        // 取消重复请求
        this.cancelDuplicateRequest(config)

        // 添加 Token
        const userStore = useUserStore()
        if (userStore.token && config.headers) {
          config.headers.Authorization = `Bearer ${userStore.token}`
        }

        // 添加时间戳防止缓存
        if (config.method?.toLowerCase() === 'get') {
          config.params = { ...config.params, _t: Date.now() }
        }

        return config
      },
      (error) => Promise.reject(error)
    )

    // 响应拦截器
    this.instance.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        this.removePendingRequest(response.config)

        const { code, message, data } = response.data
        const config = response.config as RequestConfig

        // 成功响应
        if (code === BUSINESS_ERROR_CODES.SUCCESS || code === 0) {
          return data as any
        }

        // Token 过期处理
        if (code === BUSINESS_ERROR_CODES.TOKEN_EXPIRED) {
          this.handleTokenExpired()
          return Promise.reject(new Error(message))
        }

        // 业务错误
        if (config.showError !== false) {
          ElMessage.error(message || '请求失败')
        }
        return Promise.reject(new Error(message))
      },
      async (error) => {
        if (error.config) {
          this.removePendingRequest(error.config)
        }

        // 请求被取消
        if (axios.isCancel(error)) {
          console.log('请求已取消:', error.message)
          return Promise.reject(error)
        }

        const config = error.config as RequestConfig
        const status = error.response?.status

        // 重试机制
        if (config?.retry && config.retry > 0) {
          config.retry--
          await new Promise((resolve) => setTimeout(resolve, config.retryDelay || 1000))
          return this.instance.request(config)
        }

        // 错误提示
        if (config?.showError !== false) {
          const message = ERROR_MESSAGES[status] || error.message || '网络异常'
          ElMessage.error(message)
        }

        // 401 处理
        if (status === 401) {
          this.handleTokenExpired()
        }

        return Promise.reject(error)
      }
    )
  }

  // Token 过期处理
  private handleTokenExpired(): void {
    const userStore = useUserStore()
    userStore.logout()
    ElMessageBox.confirm('登录已过期，请重新登录', '提示', {
      confirmButtonText: '重新登录',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      router.push('/login')
    }).catch(() => {})
  }

  // 取消所有请求
  cancelAllRequests(): void {
    this.pendingRequests.forEach((controller) => controller.abort())
    this.pendingRequests.clear()
  }

  // 请求方法
  request<T = any>(config: RequestConfig): Promise<T> {
    return this.instance.request(config)
  }

  get<T = any>(url: string, params?: any, config?: RequestConfig): Promise<T> {
    return this.instance.get(url, { params, ...config })
  }

  post<T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> {
    return this.instance.post(url, data, config)
  }

  put<T = any>(url: string, data?: any, config?: RequestConfig): Promise<T> {
    return this.instance.put(url, data, config)
  }

  delete<T = any>(url: string, config?: RequestConfig): Promise<T> {
    return this.instance.delete(url, config)
  }

  // 上传文件
  upload<T = any>(url: string, file: File, config?: RequestConfig): Promise<T> {
    const formData = new FormData()
    formData.append('file', file)
    return this.instance.post(url, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      ...config,
    })
  }

  // 下载文件
  download(url: string, params?: any, filename?: string): Promise<void> {
    return this.instance
      .get(url, { params, responseType: 'blob' })
      .then((res: any) => {
        const blob = new Blob([res])
        const link = document.createElement('a')
        link.href = URL.createObjectURL(blob)
        link.download = filename || 'download'
        link.click()
        URL.revokeObjectURL(link.href)
      })
  }
}

export default new Request({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
})

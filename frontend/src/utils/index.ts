/**
 * 通用工具函数库
 */

// ==================== 日期处理 ====================

/**
 * 格式化日期
 */
export const formatDate = (date: Date | string | number, format = 'YYYY-MM-DD HH:mm:ss'): string => {
  const d = new Date(date)
  const map: Record<string, string> = {
    YYYY: String(d.getFullYear()),
    MM: String(d.getMonth() + 1).padStart(2, '0'),
    DD: String(d.getDate()).padStart(2, '0'),
    HH: String(d.getHours()).padStart(2, '0'),
    mm: String(d.getMinutes()).padStart(2, '0'),
    ss: String(d.getSeconds()).padStart(2, '0'),
  }
  return format.replace(/YYYY|MM|DD|HH|mm|ss/g, (matched) => map[matched])
}

/**
 * 相对时间（几分钟前、几小时前等）
 */
export const timeAgo = (date: Date | string | number): string => {
  const seconds = Math.floor((Date.now() - new Date(date).getTime()) / 1000)
  const intervals: [number, string][] = [
    [31536000, '年'],
    [2592000, '月'],
    [86400, '天'],
    [3600, '小时'],
    [60, '分钟'],
  ]
  for (const [sec, label] of intervals) {
    const count = Math.floor(seconds / sec)
    if (count >= 1) return `${count}${label}前`
  }
  return '刚刚'
}

// ==================== 函数工具 ====================

/**
 * 防抖函数
 */
export const debounce = <T extends (...args: any[]) => any>(fn: T, delay = 300) => {
  let timer: ReturnType<typeof setTimeout>
  return function (this: any, ...args: Parameters<T>) {
    clearTimeout(timer)
    timer = setTimeout(() => fn.apply(this, args), delay)
  }
}

/**
 * 节流函数
 */
export const throttle = <T extends (...args: any[]) => any>(fn: T, delay = 300) => {
  let last = 0
  return function (this: any, ...args: Parameters<T>) {
    const now = Date.now()
    if (now - last >= delay) {
      last = now
      fn.apply(this, args)
    }
  }
}

/**
 * 延迟执行
 */
export const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

// ==================== 数据处理 ====================

/**
 * 深拷贝
 */
export const deepClone = <T>(obj: T): T => {
  if (obj === null || typeof obj !== 'object') return obj
  if (obj instanceof Date) return new Date(obj.getTime()) as T
  if (obj instanceof Array) return obj.map((item) => deepClone(item)) as T
  const cloned = {} as T
  for (const key in obj) {
    if (Object.prototype.hasOwnProperty.call(obj, key)) {
      cloned[key] = deepClone(obj[key])
    }
  }
  return cloned
}

/**
 * 树形数据扁平化
 */
export const flattenTree = <T extends { children?: T[] }>(tree: T[], childKey = 'children'): T[] => {
  const result: T[] = []
  const stack = [...tree]
  while (stack.length) {
    const node = stack.pop()!
    result.push(node)
    const children = (node as any)[childKey]
    if (children?.length) stack.push(...children)
  }
  return result
}

/**
 * 数组转树形结构
 */
export const arrayToTree = <T extends { id: string | number; parentId?: string | number | null }>(
  list: T[],
  parentId: string | number | null = null
): (T & { children?: T[] })[] => {
  return list
    .filter((item) => item.parentId === parentId)
    .map((item) => ({ ...item, children: arrayToTree(list, item.id) }))
}

// ==================== 字符串处理 ====================

/**
 * 生成随机字符串
 */
export const randomString = (len = 16): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  return Array.from({ length: len }, () => chars[Math.floor(Math.random() * chars.length)]).join('')
}

/**
 * 生成 UUID
 */
export const uuid = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
}

// ==================== 存储工具 ====================

export const storage = {
  get<T = any>(key: string): T | null {
    const value = localStorage.getItem(key)
    if (!value) return null
    try {
      return JSON.parse(value)
    } catch {
      return value as T
    }
  },
  set(key: string, value: any): void {
    localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value))
  },
  remove(key: string): void {
    localStorage.removeItem(key)
  },
  clear(): void {
    localStorage.clear()
  },
}

// ==================== URL 处理 ====================

/**
 * 解析 URL 参数
 */
export const parseQuery = (url?: string): Record<string, string> => {
  const search = url ? url.split('?')[1] : window.location.search.slice(1)
  if (!search) return {}
  return Object.fromEntries(new URLSearchParams(search))
}

/**
 * 对象转 URL 参数
 */
export const stringifyQuery = (params: Record<string, any>): string => {
  return new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null)
  ).toString()
}

// ==================== 校验工具 ====================

export const validate = {
  isPhone: (val: string) => /^1[3-9]\d{9}$/.test(val),
  isEmail: (val: string) => /^[\w-]+(\.[\w-]+)*@[\w-]+(\.[\w-]+)+$/.test(val),
  isIdCard: (val: string) => /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/.test(val),
  isUrl: (val: string) => /^https?:\/\/.+/.test(val),
  isEmpty: (val: any) => val === null || val === undefined || val === '' || (Array.isArray(val) && !val.length),
}

// ==================== 其他 ====================

/**
 * 获取问候语
 */
export const getGreeting = (): string => {
  const hour = new Date().getHours()
  if (hour < 6) return '凌晨好'
  if (hour < 9) return '早上好'
  if (hour < 12) return '上午好'
  if (hour < 14) return '中午好'
  if (hour < 17) return '下午好'
  if (hour < 19) return '傍晚好'
  return '晚上好'
}

/**
 * 复制文本到剪贴板
 */
export const copyText = async (text: string): Promise<boolean> => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}

/**
 * 下载文件
 */
export const downloadFile = (url: string, filename?: string): void => {
  const a = document.createElement('a')
  a.href = url
  a.download = filename || url.split('/').pop() || 'download'
  a.click()
}

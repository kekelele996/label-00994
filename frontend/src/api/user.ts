import request from '@/utils/request'

// 类型定义
export interface LoginParams {
  username: string
  password: string
}

export interface LoginResult {
  token: string
  refreshToken?: string
}

export interface UserInfo {
  id: string | number
  username: string
  name: string
  avatar: string
  email?: string
  phone?: string
  role: string
  permissions?: string[]
}

// 用户相关 API
export const userApi = {
  // 登录
  login: (data: LoginParams) => request.post<LoginResult>('/auth/login', data),

  // 退出登录
  logout: () => request.post('/auth/logout'),

  // 获取用户信息
  getUserInfo: () => request.get<UserInfo>('/user/info'),

  // 修改密码
  changePassword: (data: { oldPassword: string; newPassword: string }) =>
    request.post('/user/change-password', data),

  // 更新用户信息
  updateUserInfo: (data: Partial<UserInfo>) => request.put('/user/info', data),

  // 刷新 Token
  refreshToken: (refreshToken: string) =>
    request.post<LoginResult>('/auth/refresh', { refreshToken }),
}

export default userApi

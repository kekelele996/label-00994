import type { MockMethod } from 'vite-plugin-mock'

// 模拟用户数据
const users = [
  { username: 'admin', password: '123456', name: '管理员', role: 'admin' },
  { username: 'user', password: '123456', name: '普通用户', role: 'user' },
]

export default [
  // 登录
  {
    url: '/api/auth/login',
    method: 'post',
    response: ({ body }: { body: { username: string; password: string } }) => {
      const { username, password } = body
      const user = users.find((u) => u.username === username && u.password === password)

      if (user) {
        return {
          code: 200,
          message: '登录成功',
          data: {
            token: `mock-token-${user.username}-${Date.now()}`,
            refreshToken: `mock-refresh-${user.username}-${Date.now()}`,
          },
        }
      }
      return {
        code: 401,
        message: '用户名或密码错误',
        data: null,
      }
    },
  },

  // 获取用户信息
  {
    url: '/api/user/info',
    method: 'get',
    response: ({ headers }: { headers: Record<string, string> }) => {
      const token = headers.authorization?.replace('Bearer ', '')

      if (token?.includes('admin')) {
        return {
          code: 200,
          message: 'success',
          data: {
            id: 1,
            username: 'admin',
            name: '管理员',
            avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
            email: 'admin@example.com',
            role: 'admin',
            permissions: ['user:list', 'user:create', 'user:edit', 'user:delete'],
          },
        }
      }

      return {
        code: 200,
        message: 'success',
        data: {
          id: 2,
          username: 'user',
          name: '普通用户',
          avatar: 'https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png',
          email: 'user@example.com',
          role: 'user',
          permissions: ['user:list'],
        },
      }
    },
  },

  // 退出登录
  {
    url: '/api/auth/logout',
    method: 'post',
    response: () => ({
      code: 200,
      message: '退出成功',
      data: null,
    }),
  },
] as MockMethod[]

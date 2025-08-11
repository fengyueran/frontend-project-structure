import type { UserEntity } from './types'

// 用户实体示例数据
export const mockUsers: UserEntity[] = [
  {
    id: '1',
    name: '张三',
  },
  {
    id: '2',
    name: '李四',
  },
  {
    id: '3',
    name: '王五',
  },
  {
    id: '4',
    name: '赵六',
  },
  {
    id: '5',
    name: '钱七',
  },
]

// 获取用户数据的函数
export const getUsers = (): UserEntity[] => {
  return mockUsers
}

// 根据ID获取单个用户
export const getUserById = (id: string): UserEntity | undefined => {
  return mockUsers.find(user => user.id === id)
}

// 根据名称搜索用户
export const searchUsersByName = (name: string): UserEntity[] => {
  return mockUsers.filter(user => 
    user.name.toLowerCase().includes(name.toLowerCase())
  )
}
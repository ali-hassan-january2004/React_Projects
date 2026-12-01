import { request } from './client'
import type { User } from '../types/user'

interface UserRecord extends User {
  password: string
}

export async function login(email: string, password: string): Promise<User> {
  const users = await request<UserRecord[]>(
    `/users?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`,
  )

  if (users.length === 0) {
    throw new Error('Invalid email or password')
  }

  const { id, name } = users[0]
  return { id, name, email: users[0].email }
}
export interface User {
  id: string
  name: string
  email: string
  password_hash: string
  role: string
  created_at: string
  updated_at: string
}

export interface PublicUser {
  id: string
  name: string
  email: string
  role: string
  created_at: string
  updated_at: string
}

import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'
import { User } from '../types'

const dataDir = path.join(process.cwd(), 'data')
const userFile = path.join(dataDir, 'users.json')

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  if (!fs.existsSync(userFile)) {
    fs.writeFileSync(userFile, JSON.stringify([]), 'utf-8')
  }
}

function readUsers(): User[] {
  ensureDataDir()
  const content = fs.readFileSync(userFile, 'utf-8')
  try {
    return JSON.parse(content) as User[]
  } catch {
    return []
  }
}

function writeUsers(users: User[]) {
  ensureDataDir()
  fs.writeFileSync(userFile, JSON.stringify(users, null, 2), 'utf-8')
}

export async function findUserByEmail(email: string): Promise<User | undefined> {
  const users = readUsers()
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase())
}

export async function findUserById(id: string): Promise<User | undefined> {
  const users = readUsers()
  return users.find((user) => user.id === id)
}

export async function createUser(name: string, email: string, passwordHash: string, role: string): Promise<User> {
  const users = readUsers()
  const user: User = {
    id: uuidv4(),
    name,
    email,
    password_hash: passwordHash,
    role,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  users.push(user)
  writeUsers(users)
  return user
}

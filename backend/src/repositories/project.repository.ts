import fs from 'fs'
import path from 'path'
import { v4 as uuidv4 } from 'uuid'
import { Project } from '../types'

const dataDir = path.join(process.cwd(), 'data')
const projectFile = path.join(dataDir, 'projects.json')

function ensureDataDir() {
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }

  if (!fs.existsSync(projectFile)) {
    fs.writeFileSync(projectFile, JSON.stringify([]), 'utf-8')
  }
}

function readProjects(): Project[] {
  ensureDataDir()
  const content = fs.readFileSync(projectFile, 'utf-8')
  try {
    return JSON.parse(content) as Project[]
  } catch {
    return []
  }
}

function writeProjects(projects: Project[]) {
  ensureDataDir()
  fs.writeFileSync(projectFile, JSON.stringify(projects, null, 2), 'utf-8')
}

export async function getAllProjects(): Promise<Project[]> {
  return readProjects()
}

export async function createProject(name: string, description: string): Promise<Project> {
  const projects = readProjects()
  const newProject: Project = {
    id: uuidv4(),
    name,
    description,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  }
  projects.push(newProject)
  writeProjects(projects)
  return newProject
}

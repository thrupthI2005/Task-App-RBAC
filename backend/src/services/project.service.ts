import * as projectRepo from '../repositories/project.repository'
import { Project } from '../types'

interface CreateProjectInput {
  name: string
  description?: string
}

export async function listProjects(): Promise<Project[]> {
  return projectRepo.getAllProjects()
}

export async function createProject(input: CreateProjectInput): Promise<Project> {
  if (!input.name || input.name.trim().length === 0) {
    throw new Error('Project name is required')
  }

  return projectRepo.createProject(input.name, input.description || '')
}

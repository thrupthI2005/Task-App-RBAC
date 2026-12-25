import { Router } from 'express'
import { authMiddleware } from '../../middlewares/auth.middleware'
import { createProject, listProjects } from '../../services/project.service'

const router = Router()

router.get('/', authMiddleware, async (req, res, next) => {
  try {
    const projects = await listProjects()
    res.json({ success: true, data: projects })
  } catch (error) {
    next(error)
  }
})

router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const { name, description } = req.body
    const project = await createProject({ name, description })
    res.status(201).json({ success: true, data: project })
  } catch (error) {
    next(error)
  }
})

export default router

import { Router } from 'express'
import { loginUser, registerUser, getCurrentUser } from '../services/auth.service'
import { authMiddleware } from '../middlewares/auth.middleware'

const router = Router()

router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body
    const user = await registerUser({ name, email, password, role })
    res.status(201).json({ success: true, data: user })
  } catch (error) {
    next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body
    const result = await loginUser({ email, password })
    res.json({ success: true, data: result })
  } catch (error) {
    next(error)
  }
})

router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const userId = req.user?.userId
    if (!userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' })
    }
    const user = await getCurrentUser(userId)
    res.json({ success: true, data: user })
  } catch (error) {
    next(error)
  }
})

export default router

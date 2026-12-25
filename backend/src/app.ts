import cors from 'cors'
import express from 'express'
import env from './config/env'
import authRouter from './routes/auth.routes'
import projectRouter from './routes/projects'

const app = express()

const allowedOrigins = Array.from(new Set([
  env.CLIENT_URL,
  env.CLIENT_URL.replace('localhost', '127.0.0.1'),
]))

app.use(cors({ origin: allowedOrigins }))
app.use(express.json())

app.use('/api/auth', authRouter)
app.use('/api/projects', projectRouter)

app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err)
  const message = err instanceof Error ? err.message : 'Internal server error'
  res.status(500).json({ success: false, message })
})

app.listen(env.PORT, () => {
  console.log(`Backend listening on http://localhost:${env.PORT}`)
})

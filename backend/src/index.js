import path from 'node:path'
import { fileURLToPath } from 'node:url'

import cors from 'cors'
import dotenv from 'dotenv'
import express from 'express'
import mongoose from 'mongoose'

import { Portfolio } from './models/Portfolio.js'
import { createPortfolioTemplate, normalizePortfolio } from '../../shared/portfolio.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const backendRoot = path.resolve(__dirname, '..')

dotenv.config({ path: path.resolve(backendRoot, '.env') })

const app = express()
const port = Number(process.env.PORT ?? 3001)
const mongoUri = process.env.MONGODB_URI?.trim()
const adminSecret = process.env.ADMIN_SECRET?.trim()
const corsOrigin = process.env.CORS_ORIGIN?.split(',').map((origin) => origin.trim()).filter(Boolean)
const frontendDistPath = path.resolve(__dirname, '../../frontend/dist')

app.use(
  cors({
    origin: corsOrigin?.length ? corsOrigin : true,
  }),
)
app.use(express.json({ limit: '2mb' }))

app.get('/api/health', (_request, response) => {
  const isDatabaseConnected = mongoose.connection.readyState === 1

  response.status(isDatabaseConnected ? 200 : 503).json({
    ok: isDatabaseConnected,
    database: getDatabaseStatus(mongoose.connection.readyState),
  })
})

app.get('/api/portfolio', async (_request, response, next) => {
  try {
    const portfolio = await getOrCreatePortfolio()

    response.json({
      portfolio: serializePortfolio(portfolio),
      updatedAt: portfolio.updatedAt,
    })
  } catch (error) {
    next(error)
  }
})

app.post('/api/admin/login', (request, response) => {
  const providedSecret = typeof request.body?.secret === 'string' ? request.body.secret : ''

  if (!providedSecret || providedSecret !== adminSecret) {
    response.status(401).json({ error: 'Invalid admin secret.' })
    return
  }

  response.json({ ok: true })
})

app.put('/api/admin/portfolio', requireAdminSecret, async (request, response, next) => {
  try {
    const payload = normalizePortfolio(request.body?.portfolio)

    const portfolio = await Portfolio.findOneAndUpdate(
      { key: 'main' },
      {
        key: 'main',
        ...payload,
      },
      {
        new: true,
        setDefaultsOnInsert: true,
        upsert: true,
      },
    )

    response.json({
      portfolio: serializePortfolio(portfolio),
      updatedAt: portfolio.updatedAt,
    })
  } catch (error) {
    next(error)
  }
})

app.use(express.static(frontendDistPath))

app.get(/^(?!\/api).*/, (_request, response) => {
  response.sendFile(path.join(frontendDistPath, 'index.html'))
})

app.use((error, _request, response, _next) => {
  console.error(error)

  if (error instanceof SyntaxError) {
    response.status(400).json({ error: 'Invalid JSON payload.' })
    return
  }

  response.status(500).json({ error: 'Internal server error.' })
})

start()

async function start() {
  if (!mongoUri) {
    console.error('Missing MONGODB_URI. Set it in the environment or backend/.env.')
    process.exit(1)
  }

  if (!adminSecret) {
    console.error('Missing ADMIN_SECRET. Set it in the environment or backend/.env.')
    process.exit(1)
  }

  try {
    await mongoose.connect(mongoUri)

    app.listen(port, () => {
      console.log(`Backend running on port ${port}`)
    })
  } catch (error) {
    console.error('Failed to start backend:', error)
    process.exit(1)
  }
}

async function getOrCreatePortfolio() {
  const existingPortfolio = await Portfolio.findOne({ key: 'main' })

  if (existingPortfolio) {
    return existingPortfolio
  }

  return Portfolio.create({
    key: 'main',
    ...createPortfolioTemplate(),
  })
}

function requireAdminSecret(request, response, next) {
  const providedSecret = request.header('x-admin-secret')

  if (!providedSecret || providedSecret !== adminSecret) {
    response.status(401).json({ error: 'Unauthorized.' })
    return
  }

  next()
}

function serializePortfolio(portfolio) {
  return normalizePortfolio({
    profile: portfolio.profile,
    sections: portfolio.sections,
    footer: portfolio.footer,
  })
}

function getDatabaseStatus(readyState) {
  switch (readyState) {
    case 0:
      return 'disconnected'
    case 1:
      return 'connected'
    case 2:
      return 'connecting'
    case 3:
      return 'disconnecting'
    default:
      return 'unknown'
  }
}

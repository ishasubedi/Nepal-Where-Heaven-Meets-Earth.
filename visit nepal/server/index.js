import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import compression from 'compression'
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import rateLimit from 'express-rate-limit'
import { createServer } from 'http'
import { Server } from 'socket.io'

import { connectDB } from './config/db.js'
import { logger } from './utils/logger.js'
import authRoutes from './routes/authRoutes.js'
import destinationRoutes from './routes/destinationRoutes.js'
import bookingRoutes from './routes/bookingRoutes.js'
import adminRoutes from './routes/adminRoutes.js'

await connectDB()

const app = express()
const httpServer = createServer(app)
const io = new Server(httpServer, { cors: { origin: process.env.CLIENT_URL, credentials: true } })

app.use(helmet())
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }))
app.use(compression())
app.use(cookieParser())
app.use(express.json())
app.use(morgan('dev'))
app.use(rateLimit({ windowMs: 15 * 60 * 1000, limit: 300 }))

app.use('/api/auth', authRoutes)
app.use('/api/destinations', destinationRoutes)
app.use('/api/bookings', bookingRoutes)
app.use('/api/admin', adminRoutes)
// /api/provinces, /api/districts, /api/hidden-gems, /api/guides, /api/hotels,
// /api/homestays, /api/reviews, /api/blogs, /api/events, /api/gallery,
// /api/weather, /api/search, /api/maps, /api/notifications, /api/analytics
// get added as each is built.

app.get('/api/health', (req, res) => res.json({ status: 'ok' }))

io.on('connection', (socket) => {
  logger.debug(`Socket connected: ${socket.id}`)
})

const PORT = process.env.PORT || 5000
httpServer.listen(PORT, () => logger.info(`Hidden Nepal API listening on port ${PORT}`))

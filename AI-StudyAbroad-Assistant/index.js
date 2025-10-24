// index.js - Main backend server
import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import {fileURLToPath} from 'url'

// Import routes
import authRoutes from './src/server/routes/auth.js'
import chatRoutes from './src/server/routes/chat.js'
import documentRoutes from './src/server/routes/documents.js'

// Initialize environment variables
dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.static(path.join(__dirname, 'public')))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/documents', documentRoutes)

// Serve React app for all other routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Error:', error)
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? error.message : undefined,
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`)
  console.log(`📱 Frontend: http://localhost:3000`)
  console.log(`⚙️ Backend: http://localhost:${PORT}`)
})

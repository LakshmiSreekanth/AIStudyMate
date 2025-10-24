// src/server/routes/auth.js
import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import {v4 as uuidv4} from 'uuid'
import {FileStorage} from '../storage/fileStorage.js'

const router = express.Router()

// JWT Secret
const JWT_SECRET =
  process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production'

// Register new user
router.post('/signup', async (req, res) => {
  try {
    const {email, password, name} = req.body

    // Validate input
    if (!email || !password || !name) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email, password, and name',
      })
    }

    // Check if user already exists
    const existingUser = await FileStorage.findUserByEmail(email)
    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User already exists with this email',
      })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12)

    // Create user
    const user = {
      id: uuidv4(),
      email,
      password: hashedPassword,
      name,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    await FileStorage.createUser(user)

    // Generate JWT token
    const token = jwt.sign({userId: user.id, email: user.email}, JWT_SECRET, {
      expiresIn: '7d',
    })

    // Return user data (without password)
    const {password: _, ...userWithoutPassword} = user

    res.status(201).json({
      success: true,
      message: 'User created successfully',
      user: userWithoutPassword,
      token,
    })
  } catch (error) {
    console.error('Signup error:', error)
    res.status(500).json({
      success: false,
      message: 'Error creating user account',
    })
  }
})

// Login user
router.post('/login', async (req, res) => {
  try {
    const {email, password} = req.body

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      })
    }

    // Find user
    const user = await FileStorage.findUserByEmail(email)
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    // Check password
    const isPasswordValid = await bcrypt.compare(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      })
    }

    // Generate JWT token
    const token = jwt.sign({userId: user.id, email: user.email}, JWT_SECRET, {
      expiresIn: '7d',
    })

    // Return user data (without password)
    const {password: _, ...userWithoutPassword} = user

    res.json({
      success: true,
      message: 'Login successful',
      user: userWithoutPassword,
      token,
    })
  } catch (error) {
    console.error('Login error:', error)
    res.status(500).json({
      success: false,
      message: 'Error during login',
    })
  }
})

// Verify token
router.get('/verify', async (req, res) => {
  try {
    const token = req.headers.authorization?.replace('Bearer ', '')

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided',
      })
    }

    const decoded = jwt.verify(token, JWT_SECRET)
    const user = await FileStorage.findUserById(decoded.userId)

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User not found',
      })
    }

    const {password: _, ...userWithoutPassword} = user

    res.json({
      success: true,
      user: userWithoutPassword,
    })
  } catch (error) {
    console.error('Token verification error:', error)
    res.status(401).json({
      success: false,
      message: 'Invalid token',
    })
  }
})

export default router

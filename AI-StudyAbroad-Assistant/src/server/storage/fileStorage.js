// src/server/storage/fileStorage.js
import fs from 'fs/promises'
import path from 'path'
import {fileURLToPath} from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const DATA_DIR = path.join(__dirname, '../../../storage')
const USERS_FILE = path.join(DATA_DIR, 'users.json')
const CHATS_FILE = path.join(DATA_DIR, 'chats.json')
const DOCUMENTS_FILE = path.join(DATA_DIR, 'documents.json')

// Ensure data directory exists
const ensureDataDir = async () => {
  try {
    await fs.access(DATA_DIR)
  } catch {
    await fs.mkdir(DATA_DIR, {recursive: true})
  }
}

// Initialize empty JSON files if they don't exist
const initializeFiles = async () => {
  await ensureDataDir()

  try {
    await fs.access(USERS_FILE)
  } catch {
    await fs.writeFile(USERS_FILE, JSON.stringify({users: []}, null, 2))
  }

  try {
    await fs.access(CHATS_FILE)
  } catch {
    await fs.writeFile(CHATS_FILE, JSON.stringify({chats: []}, null, 2))
  }

  try {
    await fs.access(DOCUMENTS_FILE)
  } catch {
    await fs.writeFile(DOCUMENTS_FILE, JSON.stringify({documents: []}, null, 2))
  }
}

// User management
export class FileStorage {
  static async init() {
    await initializeFiles()
  }

  // User operations
  static async createUser(userData) {
    await this.init()
    const data = JSON.parse(await fs.readFile(USERS_FILE, 'utf8'))
    data.users.push(userData)
    await fs.writeFile(USERS_FILE, JSON.stringify(data, null, 2))
    return userData
  }

  static async findUserByEmail(email) {
    await this.init()
    const data = JSON.parse(await fs.readFile(USERS_FILE, 'utf8'))
    return data.users.find(user => user.email === email)
  }

  static async findUserById(userId) {
    await this.init()
    const data = JSON.parse(await fs.readFile(USERS_FILE, 'utf8'))
    return data.users.find(user => user.id === userId)
  }

  // Chat operations
  static async createChat(chatData) {
    await this.init()
    const data = JSON.parse(await fs.readFile(CHATS_FILE, 'utf8'))
    data.chats.push(chatData)
    await fs.writeFile(CHATS_FILE, JSON.stringify(data, null, 2))
    return chatData
  }

  static async getUserChats(userId) {
    await this.init()
    const data = JSON.parse(await fs.readFile(CHATS_FILE, 'utf8'))
    return data.chats.filter(chat => chat.userId === userId)
  }

  static async updateChat(chatId, updates) {
    await this.init()
    const data = JSON.parse(await fs.readFile(CHATS_FILE, 'utf8'))
    const chatIndex = data.chats.findIndex(chat => chat.id === chatId)
    if (chatIndex !== -1) {
      data.chats[chatIndex] = {...data.chats[chatIndex], ...updates}
      await fs.writeFile(CHATS_FILE, JSON.stringify(data, null, 2))
      return data.chats[chatIndex]
    }
    return null
  }

  // Document operations
  static async createDocument(documentData) {
    await this.init()
    const data = JSON.parse(await fs.readFile(DOCUMENTS_FILE, 'utf8'))
    data.documents.push(documentData)
    await fs.writeFile(DOCUMENTS_FILE, JSON.stringify(data, null, 2))
    return documentData
  }

  static async getUserDocuments(userId) {
    await this.init()
    const data = JSON.parse(await fs.readFile(DOCUMENTS_FILE, 'utf8'))
    return data.documents.filter(doc => doc.userId === userId)
  }

  static async getDocumentsByCountry(country) {
    await this.init()
    const data = JSON.parse(await fs.readFile(DOCUMENTS_FILE, 'utf8'))
    return data.documents.filter(doc => doc.country === country)
  }
}

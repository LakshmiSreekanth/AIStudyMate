// src/server/services/geminiService.js
import axios from 'axios'

const GEMINI_API_KEY = 'AIzaSyBtis3RBjyNyfV30HDbFUjBArNer1ewjB8'
const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent'

export class GeminiService {
  static async generateResponse(prompt, context = '') {
    try {
      const fullPrompt = context
        ? `Based on the following context from study abroad documents, answer the question. If the information is not in the context, say "I don't have information about this in the provided documents."

CONTEXT:
${context}

QUESTION: ${prompt}

ANSWER:`
        : `You are an AI study abroad assistant. Answer questions about studying in USA, UK, Canada, and Australia. If you don't have specific information, be honest about it.

QUESTION: ${prompt}

ANSWER:`

      const response = await axios.post(
        `${GEMINI_API_URL}?key=${GEMINI_API_KEY}`,
        {
          contents: [
            {
              parts: [
                {
                  text: fullPrompt,
                },
              ],
            },
          ],
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      )

      return response.data.candidates[0].content.parts[0].text
    } catch (error) {
      console.error('Gemini API error:', error.response?.data || error.message)
      throw new Error('Failed to generate AI response')
    }
  }

  static async extractTextFromPDF(pdfBuffer) {
    // Simple text extraction - in production, you'd use pdf-parse
    // This is a simplified version for demo
    return 'Sample extracted text from PDF about study abroad information. This would contain actual content from the uploaded documents about visa requirements, living costs, universities, etc.'
  }
}

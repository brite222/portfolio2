import express from 'express'
import { body, validationResult } from 'express-validator'
import Message from '../models/Message.js'

const router = express.Router()

// POST /api/contact — save contact form message
router.post(
  '/',
  [
    body('name')
      .notEmpty().withMessage('Name is required')
      .trim().escape()
      .isLength({ max: 100 }).withMessage('Name too long'),
    body('email')
      .notEmpty().withMessage('Email is required')
      .isEmail().withMessage('Invalid email address')
      .normalizeEmail(),
    body('message')
      .notEmpty().withMessage('Message is required')
      .trim()
      .isLength({ min: 10, max: 2000 }).withMessage('Message must be between 10 and 2000 characters'),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    try {
      const { name, email, message } = req.body
      const saved = await Message.create({ name, email, message })
      console.log(`📩 New message from ${name} <${email}>`)
      res.status(201).json({
        success: true,
        message: "Thanks for reaching out! I'll get back to you soon.",
        id: saved._id,
      })
    } catch (err) {
      res.status(500).json({ error: 'Failed to save message. Please try again.' })
    }
  }
)

export default router

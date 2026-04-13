import express from 'express'
import { body, validationResult } from 'express-validator'
import Project from '../models/Project.js'

const router = express.Router()

// GET /api/projects — fetch all projects, sorted by order then date
router.get('/', async (_req, res) => {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 })
    res.json(projects)
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch projects' })
  }
})

// GET /api/projects/:id — fetch single project
router.get('/:id', async (req, res) => {
  try {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ error: 'Project not found' })
    res.json(project)
  } catch {
    res.status(400).json({ error: 'Invalid project ID' })
  }
})

// POST /api/projects — create a new project
router.post(
  '/',
  [
    body('title').notEmpty().trim().escape(),
    body('description').notEmpty().trim().escape(),
    body('tags').optional().isArray(),
    body('liveUrl').optional().trim(),
    body('githubUrl').optional().trim(),
    body('icon').optional().trim(),
    body('featured').optional().isBoolean(),
    body('order').optional().isNumeric(),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() })

    try {
      const project = await Project.create(req.body)
      res.status(201).json(project)
    } catch (err) {
      res.status(400).json({ error: err.message })
    }
  }
)

// PUT /api/projects/:id — update a project
router.put('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    })
    if (!project) return res.status(404).json({ error: 'Project not found' })
    res.json(project)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE /api/projects/:id — delete a project
router.delete('/:id', async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id)
    if (!project) return res.status(404).json({ error: 'Project not found' })
    res.json({ message: 'Project deleted successfully' })
  } catch {
    res.status(400).json({ error: 'Invalid project ID' })
  }
})

export default router

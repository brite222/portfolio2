import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Project from './models/Project.js'

dotenv.config()

const projects = [
  {
    title: 'Portfolio',
    description: 'A responsive personal portfolio website showcasing my skills, projects, and experience. Built with clean design principles and modern web standards to deliver a fast, user-friendly experience.',
    tags: ['HTML', 'CSS'],
    icon: '🎨',
    liveUrl: 'https://portfolio-beta-topaz-90.vercel.app',
    githubUrl: '',
    featured: true,
    order: 1,
  },
  {
    title: 'PCOMS',
    description: 'A comprehensive enterprise web application designed to streamline project management, client collaboration, and operational workflows. Integrates task tracking, time management, budgeting, communication, reporting, and document management into a single unified platform.',
    tags: ['ASP.NET Core', 'C#', 'SQL Server', 'Bootstrap', 'Chart.js'],
    icon: '📊',
    liveUrl: 'https://pcoms-2.onrender.com',
    githubUrl: 'https://github.com/brite222/PCOMS',
    featured: true,
    order: 2,
  },
  {
    title: 'Furuko',
    description: 'A full-stack crypto app providing real-time cryptocurrency data, market tracking, and portfolio management. Built with a modern React frontend and a Node.js/Express backend connected to MongoDB.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'JavaScript'],
    icon: '🚀',
    liveUrl: 'https://fukuuroo.com',
    githubUrl: 'https://github.com/brite222/furuko-app',
    featured: true,
    order: 3,
  },
]

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log('Connected to MongoDB')

    await Project.deleteMany({})
    console.log('Cleared existing projects')

    const inserted = await Project.insertMany(projects)
    console.log(`✅ Seeded ${inserted.length} projects`)

    process.exit(0)
  } catch (err) {
    console.error('❌ Seed error:', err)
    process.exit(1)
  }
}

seed()
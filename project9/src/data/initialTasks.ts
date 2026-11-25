import type { Task } from '../types'

export const initialTasks: Task[] = [
  { id: '1', title: 'Design login page', description: 'Wireframe and mockup for the login screen.', priority: 'high', status: 'todo' },
  { id: '2', title: 'Set up project repo', description: 'Create repo, add README and .gitignore.', priority: 'low', status: 'todo' },
  { id: '3', title: 'Build navbar component', description: 'Responsive navbar with mobile menu.', priority: 'medium', status: 'in-progress' },
  { id: '4', title: 'Connect products API', description: 'Fetch product list and handle loading states.', priority: 'high', status: 'in-progress' },
  { id: '5', title: 'Write unit tests', description: 'Cover the cart reducer.', priority: 'medium', status: 'review' },
  { id: '6', title: 'Fix footer alignment', description: 'Footer links overlap on small screens.', priority: 'low', status: 'review' },
  { id: '7', title: 'Create color palette', description: 'Pick brand colors and add them to Tailwind.', priority: 'medium', status: 'done' },
  { id: '8', title: 'Install dependencies', description: 'Vite, React, Tailwind, TypeScript.', priority: 'low', status: 'done' },
]
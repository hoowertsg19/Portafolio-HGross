import type { Project } from '~/types'

export const projects: Project[] = [
  {
    slug: 'uam-connect',
    title: 'UAM Connect',
    images: [
      { src: '/images/projects/uamconnect.jpg', cover: true },
    ],
    technologies: ['Flutter', 'Dart', 'Node.js', 'Express', 'PostgreSQL', 'REST API'],
    featured: true,
    accentColor: '#00E5FF',
    bentoSize: 'l',
    isMobile: true,
    takeawaysCount: 3,
    year: '2024 - 2025',
    role: 'Mobile & Backend',
    stats: [
      { value: '2do Lugar', label: 'Feria UAM 2024' },
      { value: '100%', label: 'Multiplataforma' },
      { value: 'REST API', label: 'Node.js / Express' },
      { value: 'JWT', label: 'Autenticación' },
    ],
  },
  {
    slug: 'sistemapos-erp',
    title: 'SistemaPOS-ERP',
    images: [
      { src: '/images/projects/sistemapos-placeholder.jpg', cover: true },
    ],
    technologies: ['React.js', 'Node.js', 'Express', 'Prisma ORM', 'SQL Server', 'Tailwind CSS'],
    featured: true,
    accentColor: '#8B5CF6',
    bentoSize: 'm',
    isMobile: false,
    takeawaysCount: 3,
    year: '2024',
    role: 'Fullstack',
    stats: [
      { value: 'Realtime', label: 'Control Stock' },
      { value: 'RBAC', label: 'Roles & Permisos' },
      { value: 'SQL Server', label: 'Prisma ORM' },
      { value: 'POS & ERP', label: 'Ventas & Facturas' },
    ],
  },
]

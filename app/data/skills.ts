import type { Skill } from '~/types'

export interface SkillCategory {
  category: string
  items: Skill[]
}

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend & Móvil',
    items: [
      { name: 'JavaScript', logo: '/images/skills/javascript.svg' },
      { name: 'TypeScript', logo: '/images/skills/typescript.svg' },
      { name: 'React', logo: '/images/skills/react.svg' },
      { name: 'Next.js', logo: '/images/skills/nextjs.svg' },
      { name: 'Flutter', logo: '/images/skills/flutter.svg' },
      { name: 'Dart', logo: '/images/skills/dart.svg' },
      { name: 'Jetpack Compose', logo: '/images/skills/jetpackcompose.svg' },
      { name: 'Tailwind CSS', logo: '/images/skills/tailwindcss.svg' },
    ],
  },
  {
    category: 'Backend & APIs',
    items: [
      { name: 'Node.js', logo: '/images/skills/nodejs.svg' },
      { name: 'Express.js', logo: '/images/skills/express.svg' },
      { name: 'Spring Boot', logo: '/images/skills/springboot.svg' },
      { name: 'Laravel', logo: '/images/skills/laravel.svg' },
      { name: 'C#', logo: '/images/skills/csharp.svg' },
      { name: 'Python', logo: '/images/skills/python.svg' },
      { name: 'REST APIs', logo: '/images/skills/restapi.svg' },
      { name: 'Prisma ORM', logo: '/images/skills/prisma.svg' },
    ],
  },
  {
    category: 'Bases de Datos',
    items: [
      { name: 'SQL Server', logo: '/images/skills/sqlserver.svg' },
      { name: 'PostgreSQL', logo: '/images/skills/postgresql.svg' },
      { name: 'MySQL', logo: '/images/skills/mysql.svg' },
      { name: 'Supabase', logo: '/images/skills/supabase.svg' },
      { name: 'Firebase', logo: '/images/skills/firebase.svg' },
    ],
  },
  {
    category: 'Herramientas & Métodos',
    items: [
      { name: 'Git', logo: '/images/skills/git.svg' },
      { name: 'GitHub', logo: '/images/skills/github.svg' },
      { name: 'Docker', logo: '/images/skills/docker.svg' },
      { name: 'Postman', logo: '/images/skills/postman.svg' },
      { name: 'VS Code', logo: '/images/skills/vscode.svg' },
      { name: 'Android Studio', logo: '/images/skills/androidstudio.svg' },
      { name: 'Vercel', logo: '/images/skills/vercel.svg' },
      { name: 'Scrum (SFPC)', logo: '/images/skills/scrum.svg' },
    ],
  },
]

export const skills: Skill[] = skillCategories.flatMap(cat => cat.items)

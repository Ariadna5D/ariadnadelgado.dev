import type { Tech } from '~/types/tech'

export const techs: Record<Tech, { label: string; icon: string }> = {
  vue: { label: 'Vue', icon: 'simple-icons:vuedotjs' },
  nuxt: { label: 'Nuxt', icon: 'simple-icons:nuxtdotjs' },
  react: { label: 'React', icon: 'simple-icons:react' },
  nestjs: { label: 'NestJS', icon: 'simple-icons:nestjs' },
  nodejs: { label: 'Node.js', icon: 'simple-icons:nodedotjs' },
  typescript: { label: 'TypeScript', icon: 'simple-icons:typescript' },
  javascript: { label: 'JavaScript', icon: 'simple-icons:javascript' },
  postgresql: { label: 'PostgreSQL', icon: 'simple-icons:postgresql' },
  mysql: { label: 'MySQL', icon: 'simple-icons:mysql' },
  tailwindcss: { label: 'Tailwind CSS', icon: 'simple-icons:tailwindcss' },
  docker: { label: 'Docker', icon: 'simple-icons:docker' },
  mongodb: { label: 'MongoDB', icon: 'simple-icons:mongodb' },
  php: { label: 'PHP', icon: 'simple-icons:php' },
  laravel: { label: 'Laravel', icon: 'simple-icons:laravel' },
  python: { label: 'Python', icon: 'simple-icons:python' },
  django: { label: 'Django', icon: 'simple-icons:django' },
  unreal: { label: 'Unreal Engine', icon: 'simple-icons:unrealengine' },
  git: { label: 'Git', icon: 'simple-icons:git' },
  githubactions: { label: 'GitHub Actions', icon: 'simple-icons:githubactions' },
}

import type { Project } from "@/types/project"

// 이 기술을 쓴 프로젝트의 짧은 이름. "AWS"는 "AWS EC2"처럼 뒤에 이름이 붙은 것도 포함
export function getSkillProjects(name: string, projects: Project[]): string[] {
  return projects
    .filter(({ technologies }) => technologies.some((tech) => tech === name || tech.startsWith(`${name} `)))
    .map(({ shortTitle, title }) => shortTitle ?? title)
}

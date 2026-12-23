import SkillList from "@/components/skill-list"
import { Section, SectionHeader } from "@/components/section"
import { getAllProjects } from "@/data/projects"
import { skillCategories, skills } from "@/data/skills"
import { getSkillProjects } from "@/lib/skills"

const projects = getAllProjects()
const usedIn = Object.fromEntries(skills.map(({ name }) => [name, getSkillProjects(name, projects)]))

export default function SkillsSection() {
  return (
    <Section id="skills">
      <SectionHeader
        title="기술 스택"
        description="이 사이트에 실린 프로젝트에서 쓴 기술은 이름 아래에 프로젝트를 적었습니다. 화살표가 있는 항목을 누르면 관련 블로그 글 목록으로 이동합니다."
      />
      <SkillList skills={skills} categories={skillCategories} usedIn={usedIn} />
    </Section>
  )
}

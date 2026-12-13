import HomeTop from "@/components/sections/home-top"
import AllProjectsSection from "@/components/sections/all-projects-section"
import AboutSection from "@/components/sections/about-section"
import CollaborationSection from "@/components/sections/collaboration-section"
import SkillsSection from "@/components/sections/skills-section"
import BlogSection from "@/components/sections/blog-section"
import ContactSection from "@/components/sections/contact-section"
import SiteFooter from "@/components/sections/site-footer"

export default function Home() {
  return (
    <main id="top">
      <HomeTop />
      <AllProjectsSection />
      <AboutSection />
      <CollaborationSection />
      <SkillsSection />
      <BlogSection />
      <ContactSection />
      <SiteFooter />
    </main>
  )
}

import { HeroSection } from '@/components/sections/HeroSection'
import { StatsBar } from '@/components/sections/StatsBar'
import { ExperienceSection } from '@/components/sections/ExperienceSection'
import { ProjectsSection } from '@/components/sections/ProjectsSection'
import { QuantSection } from '@/components/sections/QuantSection'
import { EducationSection } from '@/components/sections/EducationSection'
import { ContactSection } from '@/components/sections/ContactSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <ExperienceSection />
      <ProjectsSection />
      <QuantSection />
      <EducationSection />
      <ContactSection />
    </>
  )
}
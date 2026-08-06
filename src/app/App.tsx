import { ThemeProvider } from 'next-themes'
import { Navigation } from './components/Navigation'
import { HeroSection } from './components/HeroSection'
import { AboutSection } from './components/AboutSection'
import { ResearchSection } from './components/ResearchSection'
import { CompetitionsSection } from './components/CompetitionsSection'
import { EducationSection } from './components/EducationSection'
import { ProjectsSection } from './components/ProjectsSection'
import { SkillsSection } from './components/SkillsSection'
import { CertificationsSection } from './components/CertificationsSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <div className="min-h-screen bg-paper text-ink">
        <Navigation />
        <div className="mx-auto max-w-4xl px-6 md:px-8">
          <main>
            <HeroSection />
            <AboutSection />
            <ResearchSection />
            <CompetitionsSection />
            <EducationSection />
            <ProjectsSection />
            <SkillsSection />
            <CertificationsSection />
            <ContactSection />
          </main>
          <Footer />
        </div>
      </div>
    </ThemeProvider>
  )
}

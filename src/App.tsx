import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { OpenSourceProjects } from './components/OpenSourceProjects'
import { EnterpriseProjects } from './components/EnterpriseProjects'
import { Experience } from './components/Experience'
import { Skills } from './components/Skills'
import { Education } from './components/Education'
import { Footer } from './components/Footer'
import { ThemeProvider } from './context/ThemeContext'
import './index.css'

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] antialiased">
        <Navigation />
        <main>
          <Hero />
          <About />
          <OpenSourceProjects />
          <EnterpriseProjects />
          <Experience />
          <Skills />
          <Education />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  )
}

export default App

import { useScrollAnimation } from './hooks/useScrollAnimation'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Hero from './sections/Hero'
import AuthorityLogos from './sections/AuthorityLogos'
import SearchCourses from './sections/SearchCourses'
import Benefits from './sections/Benefits'
import PopularCourses from './sections/PopularCourses'
import InstructorCTA from './sections/InstructorCTA'
import Statistics from './sections/Statistics'
import Testimonials from './sections/Testimonials'
import Contact from './sections/Contact'

export default function App() {
  useScrollAnimation()

  return (
    <div className="min-h-screen bg-dark-900">
      <Header />
      <main>
        <Hero />
        <AuthorityLogos />
        <SearchCourses />
        <Benefits />
        <PopularCourses />
        <InstructorCTA />
        <Statistics />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}

import { useState, useEffect } from 'react'
import { useScrollHeader } from '../hooks/useScrollHeader'
import { Menu, X, BookOpen } from 'lucide-react'

const navLinks = [
  { label: 'Courses', href: '#courses' },
  { label: 'Teachers', href: '#instructors' },
  { label: 'Offers', href: '#offers' },
  { label: 'Contact', href: '#contact' },
]

export default function Header() {
  const isScrolled = useScrollHeader(50)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMobileMenuOpen])

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsMobileMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-dark-900/95 backdrop-blur-xl shadow-lg shadow-purple-900/10 border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="container-custom">
          <nav className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-br from-primary-600 to-pink-500 flex items-center justify-center shadow-lg shadow-primary-600/30 group-hover:shadow-primary-600/50 transition-shadow duration-300">
                <BookOpen className="w-5 h-5 md:w-6 md:h-6 text-white" />
              </div>
              <span className="text-xl md:text-2xl font-bold font-display text-white">
                Skill<span className="gradient-text">Flow</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-sm font-medium text-gray-300 hover:text-white transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-primary-500 to-pink-500 group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>

            {/* Desktop Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <button className="px-5 py-2.5 text-sm font-medium text-gray-300 hover:text-white border border-white/10 hover:border-primary-500/50 rounded-xl transition-all duration-300 hover:bg-white/5">
                Sign In
              </button>
              <button className="btn-primary !py-2.5 !px-6 !text-sm !rounded-xl">
                <span>Free Trial</span>
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-white rounded-xl hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? 'visible' : 'invisible'
        }`}
      >
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-dark-900/98 backdrop-blur-2xl transition-opacity duration-500 ${
            isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu Content */}
        <div
          className={`relative h-full flex flex-col items-center justify-center gap-8 transition-all duration-500 ${
            isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-8'
          }`}
        >
          {navLinks.map((link, idx) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-3xl font-semibold font-display text-white hover:text-primary-400 transition-all duration-300"
              style={{ transitionDelay: `${idx * 80}ms` }}
            >
              {link.label}
            </a>
          ))}

          <div className="flex flex-col gap-4 mt-6 w-64">
            <button className="w-full py-3 text-base font-medium text-gray-300 border border-white/10 rounded-xl hover:border-primary-500/50 transition-all duration-300">
              Sign In
            </button>
            <button className="btn-primary w-full !py-3 !text-base !rounded-xl">
              <span>Free Trial</span>
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

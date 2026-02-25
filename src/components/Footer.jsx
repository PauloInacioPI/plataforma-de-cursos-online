import { BookOpen, Heart } from 'lucide-react'

const footerLinks = {
  'Quick Links': ['Home', 'About Us', 'Courses', 'Pricing', 'Blog'],
  Courses: ['UI/UX Design', 'Web Development', 'Data Science', 'Digital Marketing', 'Business'],
  Support: ['Help Center', 'FAQs', 'Privacy Policy', 'Terms of Service', 'Contact'],
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      {/* Top divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary-500/20 to-transparent" />

      <div className="bg-dark-950 pt-16 pb-8 md:pt-20 md:pb-10">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 mb-12 md:mb-16">
            {/* Brand Column */}
            <div className="col-span-2 md:col-span-4 lg:col-span-2">
              <a href="#" className="flex items-center gap-2.5 mb-5">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-pink-500 flex items-center justify-center shadow-lg shadow-primary-600/20">
                  <BookOpen className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold font-display text-white">
                  Skill<span className="gradient-text">Flow</span>
                </span>
              </a>
              <p className="text-gray-500 text-sm leading-relaxed max-w-sm mb-6">
                Empowering learners worldwide with cutting-edge education and expert-led courses. Transform your career with skills that matter.
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-3">
                {[
                  { label: 'Twitter', abbr: 'Tw' },
                  { label: 'LinkedIn', abbr: 'Li' },
                  { label: 'Instagram', abbr: 'Ig' },
                  { label: 'YouTube', abbr: 'Yt' },
                  { label: 'GitHub', abbr: 'Gh' },
                ].map((social) => (
                  <button
                    key={social.label}
                    aria-label={social.label}
                    className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gray-500 hover:bg-primary-600/20 hover:border-primary-500/30 hover:text-primary-300 transition-all duration-300"
                  >
                    <span className="text-xs font-bold">{social.abbr}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Link Columns */}
            {Object.entries(footerLinks).map(([title, links]) => (
              <div key={title}>
                <h4 className="text-white font-semibold text-sm mb-4">{title}</h4>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-gray-500 text-sm hover:text-primary-300 transition-colors duration-300"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newsletter */}
          <div className="glass-card !rounded-2xl p-6 md:p-8 mb-12 md:mb-16">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <h3 className="text-white font-bold text-lg mb-1">Subscribe to our newsletter</h3>
                <p className="text-gray-400 text-sm">Get the latest updates and exclusive offers.</p>
              </div>
              <div className="flex gap-3 w-full md:w-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 md:w-72 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white placeholder-gray-500 text-sm focus:border-primary-500/50 focus:bg-white/[0.07] transition-all duration-300 outline-none"
                />
                <button className="btn-primary !py-3 !px-6 !rounded-xl flex-shrink-0">
                  <span>Subscribe</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <div className="border-t border-white/5 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-gray-600 text-sm">
                &copy; {new Date().getFullYear()} SkillFlow. All rights reserved.
              </p>
              <p className="text-gray-600 text-sm flex items-center gap-1">
                Made with <Heart className="w-3.5 h-3.5 text-pink-500 fill-pink-500" /> for learners everywhere
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

import { Globe, CalendarClock, Award, DollarSign, ArrowRight } from 'lucide-react'

const benefits = [
  { icon: Globe, label: 'Global Impact', desc: 'Reach students from 150+ countries' },
  { icon: CalendarClock, label: 'Flexible Schedule', desc: 'Teach on your own time' },
  { icon: Award, label: 'Recognition', desc: 'Build your professional brand' },
  { icon: DollarSign, label: 'Monetize Expertise', desc: 'Earn from your knowledge' },
]

export default function InstructorCTA() {
  return (
    <section id="instructors" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-dark-900" />
      <div className="absolute inset-0 bg-dot-pattern opacity-15" />

      {/* Decorative */}
      <div className="absolute top-1/4 -right-20 w-60 h-60 bg-primary-600/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Text */}
          <div className="animate-on-scroll slide-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600/10 border border-primary-500/20 mb-6">
              <span className="text-sm font-medium text-primary-300">Join Our Team</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-6 leading-tight">
              If You Are A Certified Teacher Then{' '}
              <span className="gradient-text">Become An Instructor</span>
            </h2>

            <p className="text-gray-400 text-base mb-10 max-w-lg leading-relaxed">
              Share your knowledge with the world. Join our community of expert instructors and make a difference in students' lives while growing your career.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-10">
              {benefits.map((b, idx) => (
                <div
                  key={b.label}
                  className={`flex items-start gap-3 group animate-on-scroll stagger-${idx + 1}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600/20 to-primary-800/20 border border-primary-500/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary-500/40 transition-all duration-300">
                    <b.icon className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold text-sm">{b.label}</h4>
                    <p className="text-gray-500 text-xs mt-0.5">{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn-primary !py-4 !px-8 group flex items-center gap-2">
              <span>Become an Instructor</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
            </button>
          </div>

          {/* Right - Visual */}
          <div className="animate-on-scroll slide-right">
            <div className="relative max-w-md mx-auto">
              {/* Decorative dotted circle */}
              <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/20 animate-spin-slow" />

              {/* Inner circle with gradient */}
              <div className="relative aspect-square rounded-full overflow-hidden m-8">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-600/40 via-purple-700/30 to-pink-500/40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-400 to-pink-400 flex items-center justify-center">
                      <Award className="w-10 h-10 text-white" />
                    </div>
                    <h3 className="text-white text-xl font-bold mb-2">Expert Teacher</h3>
                    <p className="text-gray-300/70 text-sm">Join 200+ certified instructors</p>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute top-10 -left-2 sm:left-2 animate-float z-10">
                <div className="glass-card !rounded-xl p-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <DollarSign className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-xs">$5K+</div>
                    <div className="text-gray-400 text-[10px]">Avg Monthly</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-10 -right-2 sm:right-2 animate-float-delayed z-10">
                <div className="glass-card !rounded-xl p-3 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                    <Globe className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-xs">150+</div>
                    <div className="text-gray-400 text-[10px]">Countries</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

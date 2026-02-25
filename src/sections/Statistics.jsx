import { useCounter } from '../hooks/useCounter'
import { BookOpen, Users, Award, Globe } from 'lucide-react'

const stats = [
  { icon: BookOpen, value: 500, suffix: '+', label: 'Online Courses', gradient: 'from-violet-500 to-purple-600' },
  { icon: Users, value: 50, suffix: 'K+', label: 'Active Students', gradient: 'from-blue-500 to-indigo-600' },
  { icon: Award, value: 200, suffix: '+', label: 'Expert Mentors', gradient: 'from-pink-500 to-rose-600' },
  { icon: Globe, value: 150, suffix: '+', label: 'Countries Reached', gradient: 'from-emerald-500 to-teal-600' },
]

function StatItem({ icon: Icon, value, suffix, label, gradient, delay }) {
  const { count, ref } = useCounter(value, 2000)

  return (
    <div ref={ref} className={`animate-on-scroll stagger-${delay}`}>
      <div className="text-center group">
        <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
          <Icon className="w-8 h-8 text-white" />
        </div>
        <div className="text-4xl md:text-5xl font-extrabold text-white mb-2 font-display">
          {count}{suffix}
        </div>
        <p className="text-gray-400 text-sm font-medium">{label}</p>
      </div>
    </div>
  )
}

export default function Statistics() {
  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-800/60 via-dark-900 to-dark-800/60" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      {/* Glowing lines */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-pink-500/30 to-transparent" />

      {/* Decorative orbs */}
      <div className="absolute top-1/2 -translate-y-1/2 left-0 w-64 h-64 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute top-1/2 -translate-y-1/2 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-4 animate-on-scroll">
            Numbers That <span className="gradient-text">Speak</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg animate-on-scroll stagger-1">
            Our impact in numbers - join thousands of successful learners
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, idx) => (
            <StatItem key={stat.label} {...stat} delay={idx + 1} />
          ))}
        </div>
      </div>
    </section>
  )
}

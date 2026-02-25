import { useState } from 'react'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Amanda Torres',
    role: 'UX Designer at Google',
    text: 'SkillFlow completely transformed my career. The UI/UX course gave me the practical skills I needed to land my dream job. The instructors are world-class and the community is incredibly supportive.',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    name: 'David Kim',
    role: 'Full-Stack Developer',
    text: 'The web development bootcamp was exactly what I needed. Within 6 months of completing the course, I transitioned from marketing to tech with a 40% salary increase. Highly recommend!',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    name: 'Priya Sharma',
    role: 'Data Scientist at Meta',
    text: 'What sets SkillFlow apart is the quality of instruction. Every course is meticulously designed with real-world projects. The data science track prepared me for interviews at top tech companies.',
    gradient: 'from-pink-500 to-rose-600',
  },
  {
    name: 'Marcus Johnson',
    role: 'Freelance Designer',
    text: 'I have tried many online platforms, but SkillFlow is on another level. The interactive projects, mentor feedback, and career support made all the difference in my freelance journey.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    name: 'Sophie Chen',
    role: 'Product Manager',
    text: 'The business analytics course helped me make data-driven decisions at work. My team productivity improved by 35% after implementing what I learned. Worth every penny!',
    gradient: 'from-orange-500 to-amber-600',
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  const getVisibleCount = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3
      if (window.innerWidth >= 768) return 2
    }
    return 1
  }

  const visibleCount = getVisibleCount()
  const maxIndex = Math.max(0, testimonials.length - visibleCount)

  const next = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex))
  const prev = () => setCurrentIndex((prev) => Math.max(prev - 1, 0))

  return (
    <section className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-primary-950/30 to-dark-900" />
      <div className="absolute inset-0 bg-dot-pattern opacity-15" />

      {/* Decorative */}
      <div className="absolute top-20 -left-32 w-72 h-72 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-32 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600/10 border border-primary-500/20 mb-6 animate-on-scroll">
              <span className="text-sm font-medium text-primary-300">Testimonials</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white animate-on-scroll stagger-1">
              What Our Students <span className="gradient-text">Say</span>
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex items-center gap-3 animate-on-scroll stagger-2">
            <button
              onClick={prev}
              disabled={currentIndex === 0}
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary-600/20 hover:border-primary-500/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              disabled={currentIndex >= maxIndex}
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-primary-600/20 hover:border-primary-500/30 disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="overflow-hidden">
          <div
            className="flex gap-6 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${currentIndex * (100 / visibleCount + 1.5)}%)` }}
          >
            {testimonials.map((t, idx) => (
              <div
                key={t.name}
                className="flex-shrink-0 w-full md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
              >
                <div className={`glass-card !rounded-2xl p-6 md:p-8 h-full flex flex-col animate-on-scroll stagger-${Math.min(idx + 1, 6)}`}>
                  {/* Quote icon */}
                  <div className="mb-6">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center`}>
                      <Quote className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  {/* Text */}
                  <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 flex-1">
                    "{t.text}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-6 border-t border-white/5">
                    <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <h4 className="text-white font-semibold text-sm">{t.name}</h4>
                      <p className="text-gray-500 text-xs">{t.role}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots indicator */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentIndex
                  ? 'w-8 bg-gradient-to-r from-primary-500 to-pink-500'
                  : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

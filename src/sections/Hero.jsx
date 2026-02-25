import { useEffect, useState } from 'react'
import { Play, ArrowRight, Users, BookOpen, Award } from 'lucide-react'

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-600 to-dark-800" />

      {/* Animated grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40" />

      {/* Gradient orbs */}
      <div className="absolute top-20 -left-32 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 -right-32 w-96 h-96 bg-pink-500/15 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-700/10 rounded-full blur-3xl" />

      {/* Decorative circles */}
      <div className="absolute top-32 right-20 w-2 h-2 bg-primary-400 rounded-full animate-float hidden lg:block" />
      <div className="absolute top-48 right-40 w-1.5 h-1.5 bg-pink-400 rounded-full animate-float-delayed hidden lg:block" />
      <div className="absolute bottom-40 left-20 w-3 h-3 bg-primary-300/50 rounded-full animate-float-slow hidden lg:block" />
      <div className="absolute bottom-60 left-40 w-1 h-1 bg-pink-300 rounded-full animate-float hidden lg:block" />

      {/* Content */}
      <div className="container-custom relative z-10 pt-24 pb-16 md:pt-32 md:pb-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Left Column */}
          <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600/10 border border-primary-500/20 mb-6">
              <div className="w-2 h-2 rounded-full bg-primary-400 animate-pulse" />
              <span className="text-sm font-medium text-primary-300">Next-Gen Learning Platform</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold font-display leading-[1.1] mb-6">
              <span className="text-white">Develop your</span>
              <br />
              <span className="text-white">skills in a </span>
              <span className="gradient-text">new</span>
              <br />
              <span className="gradient-text">& unique </span>
              <span className="text-white">way</span>
            </h1>

            {/* Subheadline */}
            <p className="text-base sm:text-lg text-gray-400 max-w-lg mb-8 leading-relaxed">
              Master in-demand skills with world-class instructors. Our platform combines cutting-edge technology with expert knowledge to accelerate your career growth.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="btn-primary !py-4 !px-8 !text-base group flex items-center gap-2">
                <span>Enroll Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
              </button>
              <button className="btn-outline !py-4 !px-8 !text-base flex items-center gap-3 group">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-primary-600/30 transition-colors">
                  <Play className="w-4 h-4 text-white ml-0.5" />
                </div>
                <span>Watch Video</span>
              </button>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-8 mt-10 pt-8 border-t border-white/5">
              <div>
                <div className="text-2xl font-bold text-white">50K+</div>
                <div className="text-sm text-gray-500">Active Students</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">200+</div>
                <div className="text-sm text-gray-500">Expert Mentors</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">95%</div>
                <div className="text-sm text-gray-500">Success Rate</div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className={`relative transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {/* Main Visual */}
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Main card/image placeholder */}
              <div className="relative w-full aspect-square max-w-md mx-auto">
                {/* Background decorative circle */}
                <div className="absolute inset-4 rounded-full bg-gradient-to-br from-primary-600/30 to-pink-500/20 blur-2xl" />

                {/* Main circle with student visual */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-2 border-white/10">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-600/40 via-primary-700/30 to-pink-500/40" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-br from-primary-400 to-pink-400 flex items-center justify-center">
                        <BookOpen className="w-12 h-12 text-white" />
                      </div>
                      <p className="text-white/80 text-lg font-medium">Learn Anywhere</p>
                      <p className="text-white/50 text-sm">Anytime, Any Device</p>
                    </div>
                  </div>
                </div>

                {/* Floating Cards */}
                {/* 50+ Online Courses */}
                <div className="absolute -left-4 sm:left-0 top-8 animate-float z-20">
                  <div className="glass-card !rounded-2xl p-4 flex items-center gap-3 shadow-xl">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-base">50+</div>
                      <div className="text-gray-400 text-xs">Online Courses</div>
                    </div>
                  </div>
                </div>

                {/* 10K+ Students */}
                <div className="absolute -right-4 sm:right-0 top-1/3 animate-float-delayed z-20">
                  <div className="glass-card !rounded-2xl p-4 flex items-center gap-3 shadow-xl">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-500 to-rose-600 flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-base">10K+</div>
                      <div className="text-gray-400 text-xs">Students</div>
                    </div>
                  </div>
                </div>

                {/* UI Design Course badge */}
                <div className="absolute left-1/2 -translate-x-1/2 -bottom-4 animate-float-slow z-20">
                  <div className="glass-card !rounded-2xl p-4 flex items-center gap-3 shadow-xl">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center flex-shrink-0">
                      <Award className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm">UI Design</div>
                      <div className="text-gray-400 text-xs">Certified Course</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-900 to-transparent" />
    </section>
  )
}

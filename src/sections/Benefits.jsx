import { GraduationCap, Clock, Users, PlayCircle } from 'lucide-react'

const benefits = [
  {
    icon: GraduationCap,
    title: 'Online Degrees',
    description: 'Earn accredited degrees from top universities without leaving your home.',
  },
  {
    icon: Clock,
    title: 'Short Courses',
    description: 'Quick, focused courses to learn specific skills in just a few weeks.',
  },
  {
    icon: Users,
    title: 'Training From Experts',
    description: 'Learn directly from industry professionals with real-world experience.',
  },
  {
    icon: PlayCircle,
    title: '1.5K+ Video Courses',
    description: 'Access our vast library of high-quality video content anytime.',
  },
]

export default function Benefits() {
  return (
    <section id="offers" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-dark-800/50" />
      <div className="absolute inset-0 bg-dot-pattern opacity-20" />

      {/* Decorative elements */}
      <div className="absolute -left-32 top-1/3 w-64 h-64 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute -right-32 bottom-1/3 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left - Visual Grid */}
          <div className="animate-on-scroll slide-left">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-primary-600/30 to-primary-800/30 border border-white/5 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                  <div className="absolute inset-0 flex items-end p-4">
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-primary-500/30 flex items-center justify-center mb-2">
                        <GraduationCap className="w-4 h-4 text-primary-300" />
                      </div>
                      <p className="text-white text-sm font-medium">Expert-Led Classes</p>
                    </div>
                  </div>
                </div>
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-pink-600/20 to-rose-800/20 border border-white/5 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="text-3xl font-extrabold gradient-text">98%</div>
                    <p className="text-gray-400 text-xs mt-1">Completion Rate</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="aspect-square rounded-2xl bg-gradient-to-br from-violet-600/20 to-purple-800/20 border border-white/5 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="text-3xl font-extrabold text-white">4.9</div>
                    <div className="flex justify-center gap-1 mt-2">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-400 text-xs mt-2">Average Rating</p>
                  </div>
                </div>
                <div className="aspect-[3/4] rounded-2xl bg-gradient-to-br from-indigo-600/20 to-blue-800/20 border border-white/5 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent" />
                  <div className="absolute inset-0 flex items-end p-4">
                    <div>
                      <div className="w-8 h-8 rounded-lg bg-blue-500/30 flex items-center justify-center mb-2">
                        <PlayCircle className="w-4 h-4 text-blue-300" />
                      </div>
                      <p className="text-white text-sm font-medium">Interactive Learning</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Benefits List */}
          <div className="animate-on-scroll slide-right">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600/10 border border-primary-500/20 mb-6">
              <span className="text-sm font-medium text-primary-300">Why Choose Us</span>
            </div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-6 leading-tight">
              Benefits that make us{' '}
              <span className="gradient-text">stand out</span>
            </h2>

            <p className="text-gray-400 text-base mb-10 max-w-lg">
              We provide the best learning experience with features designed to help you succeed in your career journey.
            </p>

            <div className="space-y-6">
              {benefits.map((benefit, idx) => (
                <div
                  key={benefit.title}
                  className={`flex items-start gap-4 group animate-on-scroll stagger-${idx + 1}`}
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-600/20 to-primary-800/20 border border-primary-500/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary-500/40 group-hover:shadow-lg group-hover:shadow-primary-500/10 transition-all duration-300">
                    <benefit.icon className="w-5 h-5 text-primary-400 group-hover:text-primary-300 transition-colors" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-1 group-hover:text-primary-200 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

import { Search, SlidersHorizontal } from 'lucide-react'

export default function SearchCourses() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-dark-900" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      {/* Decorative orb */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary-600/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-4 animate-on-scroll">
            Search <span className="gradient-text">Courses</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg animate-on-scroll stagger-1">
            Browse our extensive catalog of premium courses designed for your success
          </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto animate-on-scroll stagger-2">
          <div className="glass-card !rounded-2xl p-2 flex items-center gap-2">
            <div className="flex items-center gap-3 flex-1 px-4">
              <Search className="w-5 h-5 text-gray-500 flex-shrink-0" />
              <input
                type="text"
                placeholder="What do you want to learn today?"
                className="w-full bg-transparent text-white placeholder-gray-500 text-base py-3 outline-none"
              />
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <button className="p-3 rounded-xl hover:bg-white/5 text-gray-400 hover:text-white transition-all duration-300">
                <SlidersHorizontal className="w-5 h-5" />
              </button>
              <button className="btn-primary !py-3 !px-8 !rounded-xl">
                <span>Search</span>
              </button>
            </div>
            <button className="sm:hidden btn-primary !py-3 !px-4 !rounded-xl">
              <span><Search className="w-5 h-5" /></span>
            </button>
          </div>

          {/* Popular Tags */}
          <div className="flex flex-wrap items-center gap-2 mt-5 justify-center">
            <span className="text-sm text-gray-500">Popular:</span>
            {['UI/UX Design', 'Web Development', 'Data Science', 'Marketing', 'Business'].map((tag) => (
              <button
                key={tag}
                className="px-4 py-1.5 text-xs font-medium text-gray-400 bg-white/5 hover:bg-primary-600/20 hover:text-primary-300 border border-white/5 hover:border-primary-500/30 rounded-full transition-all duration-300"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

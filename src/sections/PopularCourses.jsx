import { Star, Users, BookOpen, Clock } from 'lucide-react'

const courses = [
  {
    title: 'Complete UI/UX Design Masterclass',
    category: 'Design',
    lessons: 42,
    students: 1240,
    price: 49.99,
    rating: 4.9,
    instructor: 'Sarah Johnson',
    gradient: 'from-violet-600/40 to-purple-800/40',
    iconGradient: 'from-violet-500 to-purple-600',
  },
  {
    title: 'Full-Stack Web Development Bootcamp',
    category: 'Development',
    lessons: 68,
    students: 2350,
    price: 79.99,
    rating: 4.8,
    instructor: 'Michael Chen',
    gradient: 'from-blue-600/40 to-indigo-800/40',
    iconGradient: 'from-blue-500 to-indigo-600',
  },
  {
    title: 'Data Science & Machine Learning A-Z',
    category: 'Data Science',
    lessons: 55,
    students: 1890,
    price: 69.99,
    rating: 4.9,
    instructor: 'Emily Davis',
    gradient: 'from-emerald-600/40 to-teal-800/40',
    iconGradient: 'from-emerald-500 to-teal-600',
  },
  {
    title: 'Digital Marketing Strategy Pro',
    category: 'Marketing',
    lessons: 36,
    students: 980,
    price: 39.99,
    rating: 4.7,
    instructor: 'Alex Rivera',
    gradient: 'from-orange-600/40 to-amber-800/40',
    iconGradient: 'from-orange-500 to-amber-600',
  },
  {
    title: 'Mobile App Development with React Native',
    category: 'Development',
    lessons: 52,
    students: 1560,
    price: 59.99,
    rating: 4.8,
    instructor: 'James Wilson',
    gradient: 'from-cyan-600/40 to-sky-800/40',
    iconGradient: 'from-cyan-500 to-sky-600',
  },
  {
    title: 'Business Analytics & Intelligence',
    category: 'Business',
    lessons: 30,
    students: 720,
    price: 44.99,
    rating: 4.6,
    instructor: 'Lisa Park',
    gradient: 'from-rose-600/40 to-pink-800/40',
    iconGradient: 'from-rose-500 to-pink-600',
  },
]

export default function PopularCourses() {
  return (
    <section id="courses" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark-900 via-primary-950/40 to-dark-900" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      {/* Decorative orbs */}
      <div className="absolute top-20 -right-40 w-80 h-80 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -left-40 w-80 h-80 bg-pink-500/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600/10 border border-primary-500/20 mb-6 animate-on-scroll">
            <span className="text-sm font-medium text-primary-300">Top Rated</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-4 animate-on-scroll stagger-1">
            Popular <span className="gradient-text">Courses</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg animate-on-scroll stagger-2">
            Explore our most popular courses picked by thousands of students worldwide
          </p>
        </div>

        {/* Course Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, idx) => (
            <div
              key={course.title}
              className={`group animate-on-scroll stagger-${Math.min(idx + 1, 6)}`}
            >
              <div className="glass-card !rounded-2xl overflow-hidden h-full flex flex-col">
                {/* Course Image Placeholder */}
                <div className={`relative h-48 bg-gradient-to-br ${course.gradient} overflow-hidden`}>
                  <div className="absolute inset-0 bg-grid-pattern opacity-30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${course.iconGradient} flex items-center justify-center shadow-lg`}>
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs font-medium bg-white/10 backdrop-blur-md text-white rounded-full border border-white/10">
                      {course.category}
                    </span>
                  </div>

                  {/* Price Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1.5 text-sm font-bold bg-gradient-to-r from-primary-600 to-pink-500 text-white rounded-xl shadow-lg">
                      ${course.price}
                    </span>
                  </div>

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/10 transition-colors duration-300" />
                </div>

                {/* Course Info */}
                <div className="p-5 flex-1 flex flex-col">
                  <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-primary-200 transition-colors line-clamp-2">
                    {course.title}
                  </h3>

                  {/* Meta Info */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{course.lessons} lessons</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5" />
                      <span>{course.students.toLocaleString()}</span>
                    </div>
                  </div>

                  {/* Divider */}
                  <div className="border-t border-white/5 pt-4 mt-auto">
                    <div className="flex items-center justify-between">
                      {/* Instructor */}
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
                          {course.instructor.charAt(0)}
                        </div>
                        <span className="text-sm text-gray-400">{course.instructor}</span>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                        <span className="text-sm font-medium text-white">{course.rating}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12 animate-on-scroll">
          <button className="btn-outline !px-10 !py-3.5">
            View All Courses
          </button>
        </div>
      </div>
    </section>
  )
}

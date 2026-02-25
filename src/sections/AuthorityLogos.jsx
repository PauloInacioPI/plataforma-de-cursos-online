const logos = [
  { name: 'Microsoft', letters: 'MS' },
  { name: 'Google', letters: 'G' },
  { name: 'Duolingo', letters: 'DL' },
  { name: 'Coursera', letters: 'CR' },
  { name: 'Udemy', letters: 'UD' },
  { name: 'edX', letters: 'eX' },
]

export default function AuthorityLogos() {
  return (
    <section className="relative py-12 md:py-16 overflow-hidden">
      <div className="absolute inset-0 bg-dark-800/50" />

      <div className="container-custom relative z-10">
        <p className="text-center text-sm font-medium text-gray-500 uppercase tracking-widest mb-8">
          Trusted by leading companies worldwide
        </p>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 lg:gap-16">
          {logos.map((logo) => (
            <div
              key={logo.name}
              className="group flex items-center gap-2 opacity-40 hover:opacity-80 transition-all duration-500 grayscale hover:grayscale-0"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-white/10 to-white/5 border border-white/10 flex items-center justify-center group-hover:border-primary-500/30 transition-colors duration-300">
                <span className="text-sm font-bold text-white/70 group-hover:text-primary-300 transition-colors duration-300">
                  {logo.letters}
                </span>
              </div>
              <span className="text-base font-semibold text-gray-400 group-hover:text-gray-200 transition-colors duration-300 hidden sm:block">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

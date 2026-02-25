import { useState } from 'react'
import { Mail, Phone, MapPin, Send, MessageSquare, User, AtSign } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-dark-800/50" />
      <div className="absolute inset-0 bg-grid-pattern opacity-20" />

      {/* Decorative orbs */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-600/10 border border-primary-500/20 mb-6 animate-on-scroll">
            <span className="text-sm font-medium text-primary-300">Get In Touch</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display text-white mb-4 animate-on-scroll stagger-1">
            Let's Start A <span className="gradient-text">Conversation</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg animate-on-scroll stagger-2">
            Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left - Contact Info */}
          <div className="lg:col-span-2 animate-on-scroll slide-left">
            <div className="glass-card !rounded-2xl p-6 md:p-8 h-full">
              <h3 className="text-xl font-bold text-white mb-6">Contact Information</h3>
              <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                Fill out the form and our team will get back to you within 24 hours.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-600/20 to-primary-800/20 border border-primary-500/20 flex items-center justify-center flex-shrink-0 group-hover:border-primary-500/40 transition-colors">
                    <Phone className="w-5 h-5 text-primary-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm">Phone</h4>
                    <p className="text-gray-400 text-sm mt-0.5">+1 (555) 123-4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-pink-600/20 to-rose-800/20 border border-pink-500/20 flex items-center justify-center flex-shrink-0 group-hover:border-pink-500/40 transition-colors">
                    <Mail className="w-5 h-5 text-pink-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm">Email</h4>
                    <p className="text-gray-400 text-sm mt-0.5">hello@skillflow.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-600/20 to-indigo-800/20 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:border-blue-500/40 transition-colors">
                    <MapPin className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm">Address</h4>
                    <p className="text-gray-400 text-sm mt-0.5">
                      123 Innovation Drive<br />
                      San Francisco, CA 94107
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-10 pt-8 border-t border-white/5">
                <p className="text-gray-500 text-sm mb-4">Follow us</p>
                <div className="flex items-center gap-3">
                  {['Tw', 'Li', 'Ig', 'Yt'].map((social) => (
                    <button
                      key={social}
                      className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-primary-600/20 hover:border-primary-500/30 hover:text-primary-300 transition-all duration-300"
                    >
                      <span className="text-xs font-bold">{social}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="lg:col-span-3 animate-on-scroll slide-right">
            <div className="glass-card !rounded-2xl p-6 md:p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-gray-500 text-sm focus:border-primary-500/50 focus:bg-white/[0.07] transition-all duration-300"
                        required
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <AtSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-gray-500 text-sm focus:border-primary-500/50 focus:bg-white/[0.07] transition-all duration-300"
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Subject */}
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                    Subject
                  </label>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can we help?"
                      className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-11 pr-4 text-white placeholder-gray-500 text-sm focus:border-primary-500/50 focus:bg-white/[0.07] transition-all duration-300"
                      required
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={5}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 px-4 text-white placeholder-gray-500 text-sm focus:border-primary-500/50 focus:bg-white/[0.07] transition-all duration-300 resize-none"
                    required
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="btn-primary w-full sm:w-auto !py-4 !px-10 group flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform relative z-10" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

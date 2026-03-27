import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', service: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <section className="hero-bg py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="section-line text-xs uppercase tracking-widest text-blue-400 font-semibold mb-4">Contact</p>
          <h1 className="text-5xl font-heading font-extrabold mb-6 fade-up">Get In Touch</h1>
          <p className="text-slate-400 text-lg max-w-xl mx-auto fade-up delay-1">
            Ready to start a project or have a question? We'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-14">
        {/* Info */}
        <div>
          <h2 className="text-2xl font-heading font-bold mb-8">Contact Information</h2>
          <ul className="space-y-6 text-slate-300">
            {[
              { icon: Phone,   label: 'Phone',   val: '+233 000 000 000' },
              { icon: Mail,    label: 'Email',   val: 'info@vktechnologies.com' },
              { icon: MapPin,  label: 'Address', val: 'Kumasi, Ashanti Region, Ghana' },
              { icon: Clock,   label: 'Hours',   val: 'Mon – Sat: 7am – 6pm' },
            ].map(item => (
              <li key={item.label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-600/20 flex items-center justify-center flex-shrink-0">
                  <item.icon size={18} className="text-blue-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-widest mb-0.5">{item.label}</p>
                  <p className="font-medium">{item.val}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Form */}
        <div className="bg-surface border border-white/5 rounded-2xl p-8">
          {sent ? (
            <div className="text-center py-10">
              <div className="text-4xl mb-4">✅</div>
              <h3 className="text-xl font-heading font-bold mb-2">Message Sent!</h3>
              <p className="text-slate-400">Thanks for reaching out. We'll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm text-slate-400 mb-2">Full Name</label>
                <input
                  type="text" required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="John Mensah"
                  className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Email Address</label>
                <input
                  type="email" required
                  value={form.email}
                  onChange={e => setForm({ ...form, email: e.target.value })}
                  placeholder="john@example.com"
                  className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Service Interested In</label>
                <select
                  value={form.service}
                  onChange={e => setForm({ ...form, service: e.target.value })}
                  className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                >
                  <option value="">Select a service...</option>
                  <option>AC Installation & Servicing</option>
                  <option>CCTV & Surveillance</option>
                  <option>Building & Construction</option>
                  <option>Civil Engineering</option>
                  <option>Security Fencing</option>
                  <option>Housing Projects</option>
                  <option>Electrical Works</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Message</label>
                <textarea
                  rows={4} required
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your project..."
                  className="w-full bg-dark border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold transition-colors"
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
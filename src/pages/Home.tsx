import { NavLink } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Wrench, Camera, Building2, Zap } from 'lucide-react'

const highlights = [
  { icon: Wrench,    label: 'AC Installation & Servicing' },
  { icon: Camera,   label: 'CCTV & Security Systems' },
  { icon: Building2,label: 'Building & Civil Engineering' },
  { icon: Zap,      label: 'Electrical Works' },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="hero-bg min-h-[90vh] flex items-center">
        <div className="max-w-6xl mx-auto px-4 py-24 grid md:grid-cols-2 gap-8 items-center min-w-0">
          <div className="min-w-0">
            <span className="inline-block text-[10px] sm:text-xs font-semibold tracking-widest uppercase text-blue-400 border border-blue-400/30 rounded-full px-3 py-1 mb-6 fade-up">
              Engineering Excellence
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-heading font-extrabold leading-tight mb-6 fade-up delay-1">
              Building the <span className="gradient-text">Future</span> with Precision
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed mb-8 fade-up delay-2">
              VK Engineering Tech Solutions delivers world-class engineering, construction, and technology solutions — from air conditioning to civil infrastructure.
            </p>
            <div className="flex flex-wrap gap-3 fade-up delay-3">
              <NavLink
                to="/services"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold transition-colors"
              >
                Explore Services <ArrowRight size={18} />
              </NavLink>
              <NavLink
                to="/contact"
                className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-5 py-3 border border-white/10 hover:border-blue-400/40 rounded-xl font-semibold text-slate-300 transition-colors"
              >
                Contact Us
              </NavLink>
            </div>
          </div>

          {/* Stats card */}
          <div className="hidden md:grid grid-cols-2 gap-4 fade-up delay-4">
            {[
              { num: '10+', label: 'Years Experience' },
              { num: '200+', label: 'Projects Completed' },
              { num: '50+', label: 'Expert Engineers' },
              { num: '100%', label: 'Client Satisfaction' },
            ].map(s => (
              <div key={s.label} className="bg-surface border border-white/5 rounded-2xl p-6">
                <p className="text-4xl font-heading font-extrabold text-blue-400">{s.num}</p>
                <p className="text-slate-400 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <p className="section-line text-xs uppercase tracking-widest text-blue-400 font-semibold mb-4">What We Do</p>
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-12">Core Services at a Glance</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map(h => (
            <div key={h.label} className="bg-surface border border-white/5 rounded-2xl p-6 card-hover">
              <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center mb-4">
                <h.icon size={24} className="text-blue-400" />
              </div>
              <p className="font-heading font-semibold">{h.label}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <NavLink to="/services" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-semibold transition-colors">
            View all services <ArrowRight size={16} />
          </NavLink>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-surface border-y border-white/5">
        <div className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="section-line text-xs uppercase tracking-widest text-blue-400 font-semibold mb-4">Why Choose Us</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6">Trusted by Clients Across Ghana</h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              We combine deep technical expertise with a commitment to quality, safety, and timely delivery on every project — big or small.
            </p>
            <ul className="space-y-3 text-slate-300">
              {['Licensed & certified engineers', 'End-to-end project management', 'Competitive pricing & transparent quotes', 'Post-project support & maintenance'].map(item => (
                <li key={item} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="text-blue-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-dark rounded-2xl border border-white/5 p-8">
            <p className="text-slate-300 italic text-lg leading-relaxed mb-6">
              "VK Engineering Tech Solutions transformed our facility with top-notch AC systems and electrical wiring. Professional, fast, and reliable."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center font-heading font-bold">K</div>
              <div>
                <p className="font-semibold text-sm">Kwame A.</p>
                <p className="text-slate-500 text-xs">Operations Manager, Kumasi</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-6xl mx-auto px-4 py-20 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">Ready to Start Your Project?</h2>
        <p className="text-slate-400 mb-8 max-w-xl mx-auto">Reach out today and get a free consultation and quote from our team of experts.</p>
        <NavLink
          to="/contact"
          className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold text-lg transition-colors"
        >
          Get in Touch <ArrowRight size={20} />
        </NavLink>
      </section>
    </>
  )
}
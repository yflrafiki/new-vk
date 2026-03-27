import {
  Wind, Camera, Building2, Zap, Shield,
  Home as HomeIcon, HardHat, ArrowRight
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const services = [
  {
    icon: Wind,
    title: 'AC Installation & Servicing',
    desc: 'Supply, installation, and routine maintenance of residential and commercial air conditioning systems from all major brands.',
  },
  {
    icon: Camera,
    title: 'CCTV & Surveillance',
    desc: 'Design and installation of high-definition CCTV camera systems for homes, offices, and industrial facilities.',
  },
  {
    icon: Building2,
    title: 'Building & Construction',
    desc: 'Full-scale building projects — from foundations to finishing — for residential and commercial properties.',
  },
  {
    icon: HardHat,
    title: 'Civil Engineering',
    desc: 'Roads, drainage systems, site development, and structural engineering services handled by certified engineers.',
  },
  {
    icon: Shield,
    title: 'Security Fencing',
    desc: 'Installation of perimeter security fences including electric fences, barbed wire, and steel palisade fencing.',
  },
  {
    icon: HomeIcon,
    title: 'Housing Projects',
    desc: 'Affordable and premium housing construction with complete interior fit-outs and landscaping.',
  },
  {
    icon: Zap,
    title: 'Electrical Works',
    desc: 'Wiring, distribution boards, transformers, power backup systems, and all general electrical installations.',
  },
]

export default function Services() {
  return (
    <>
      <section className="hero-bg py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="section-line text-xs uppercase tracking-widest text-blue-400 font-semibold mb-4">Services</p>
          <h1 className="text-5xl font-heading font-extrabold mb-6 fade-up">What We Offer</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto fade-up delay-1">
            From air conditioning to civil engineering, we provide end-to-end solutions that keep your spaces comfortable, secure, and functional.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <div
              key={s.title}
              className="bg-surface border border-white/5 rounded-2xl p-7 card-hover fade-up"
              style={{ animationDelay: `${i * 0.07}s` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-blue-600/20 flex items-center justify-center mb-5">
                <s.icon size={26} className="text-blue-400" />
              </div>
              <h3 className="font-heading font-bold text-xl mb-3">{s.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center bg-surface border border-white/5 rounded-3xl py-14 px-6">
          <h2 className="text-2xl md:text-3xl font-heading font-bold mb-3">Not sure what you need?</h2>
          <p className="text-slate-400 mb-6">Get a free consultation from our team and we'll recommend the best solution for your project.</p>
          <NavLink
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-semibold transition-colors"
          >
            Request a Free Quote <ArrowRight size={18} />
          </NavLink>
        </div>
      </section>
    </>
  )
}
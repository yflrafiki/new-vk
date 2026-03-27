import { Users, ShieldCheck, TrendingUp, Award } from 'lucide-react'

const values = [
  { icon: ShieldCheck, title: 'Integrity',    desc: 'We are transparent and honest in everything we do.' },
  { icon: TrendingUp,  title: 'Excellence',   desc: 'We set high standards and consistently exceed them.' },
  { icon: Users,       title: 'Teamwork',     desc: 'Our strength comes from our diverse, skilled team.' },
  { icon: Award,       title: 'Innovation',   desc: 'We adopt modern solutions for complex challenges.' },
]

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="hero-bg py-24">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="section-line text-xs uppercase tracking-widest text-blue-400 font-semibold mb-4">About Us</p>
          <h1 className="text-5xl font-heading font-extrabold mb-6 fade-up">Who We Are</h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto fade-up delay-1">
            VK Engineering Tech solutions is a multi-disciplinary engineering and construction firm based in Ghana, dedicated to delivering reliable, innovative, and high-quality solutions for residential, commercial, and industrial clients.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="max-w-6xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="section-line text-xs uppercase tracking-widest text-blue-400 font-semibold mb-4">Our Story</p>
          <h2 className="text-3xl font-heading font-bold mb-5">Built on a Foundation of Trust</h2>
          <p className="text-slate-400 leading-relaxed mb-4">
            Founded over a decade ago, VK Engineering Tech Solutions started as a small electrical contracting firm in Kumasi. Through consistent quality work and a passion for engineering, we grew into a full-service company offering air conditioning, CCTV, civil engineering, housing, security fencing, and more.
          </p>
          <p className="text-slate-400 leading-relaxed">
            Today, our team of certified engineers and technicians handles projects of all scales — from residential installations to large civil infrastructure — always with the same commitment to excellence.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[['10+', 'Years in Business'], ['200+', 'Projects Delivered'], ['50+', 'Team Members'], ['5', 'Service Divisions']].map(([n, l]) => (
            <div key={l} className="bg-surface border border-white/5 rounded-2xl p-6 text-center card-hover">
              <p className="text-4xl font-heading font-extrabold text-blue-400">{n}</p>
              <p className="text-slate-400 text-sm mt-1">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-surface border-y border-white/5 py-20">
        <div className="max-w-6xl mx-auto px-4">
          <p className="section-line text-xs uppercase tracking-widest text-blue-400 font-semibold mb-4">Our Values</p>
          <h2 className="text-3xl font-heading font-bold mb-12">What Drives Us</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(v => (
              <div key={v.title} className="bg-dark border border-white/5 rounded-2xl p-6 card-hover">
                <div className="w-12 h-12 rounded-xl bg-blue-600/20 flex items-center justify-center mb-4">
                  <v.icon size={22} className="text-blue-400" />
                </div>
                <h3 className="font-heading font-bold text-lg mb-2">{v.title}</h3>
                <p className="text-slate-400 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
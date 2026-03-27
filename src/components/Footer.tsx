import { NavLink } from 'react-router-dom'
import { Zap, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-white/5 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
              <Zap size={16} className="text-white" />
            </div>
            <span className="font-heading font-bold text-lg">VK Engineering Tech Solutions</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            Your trusted partner in engineering, construction, and technology solutions.
          </p>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            {[['/', 'Home'], ['/about', 'About'], ['/services', 'Services'], ['/contact', 'Contact']].map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} className="hover:text-blue-400 transition-colors">{label}</NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-semibold mb-4 text-white">Contact Us</h4>
          <ul className="space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2"><Phone size={15} className="text-blue-400" /> +233 000 000 000</li>
            <li className="flex items-center gap-2"><Mail size={15} className="text-blue-400" /> info@vktechnologies.com</li>
            <li className="flex items-center gap-2"><MapPin size={15} className="text-blue-400" /> Kumasi, Ghana</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-4 text-center text-xs text-slate-600">
        © {new Date().getFullYear()} VK Engineering Tech Solutions. All rights reserved.
      </div>
    </footer>
  )
}
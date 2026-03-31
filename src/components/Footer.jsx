import { Link } from 'react-router-dom'
import { BookOpen, Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-ink-900 text-cream-200 mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 bg-amber-gold rounded-lg flex items-center justify-center">
                <BookOpen size={16} className="text-cream-50" />
              </div>
              <span className="font-display font-bold text-cream-100 text-lg">Warangal Bookies</span>
            </div>
            <p className="font-body text-cream-300 text-sm leading-relaxed">
              A community of passionate readers from Warangal, celebrating our very first Bookiversary — one year of stories, chai, and good company.
            </p>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-cream-100 uppercase tracking-widest text-xs mb-4">Event Pages</h4>
            <ul className="space-y-2">
              {[
                ['/schedule', 'Schedule'],
                ['/events', 'Events'],
                ['/trivia', 'Trivia Quiz'],
                ['/awards', 'Awards'],
                ['/gallery', 'Gallery'],
                ['/highlights', 'Live Highlights'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-cream-300 hover:text-amber-gold transition-colors animated-link">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-sans font-semibold text-cream-100 uppercase tracking-widest text-xs mb-4">Connect</h4>
            <ul className="space-y-2">
              {[
                ['https://chat.whatsapp.com/placeholder', 'WhatsApp Group'],
                ['https://instagram.com/placeholder', 'Instagram'],
                ['https://placeholder.com/reading-list', 'Reading List 2025'],
                ['/links', 'All Links'],
              ].map(([href, label]) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noreferrer"
                    className="text-sm text-cream-300 hover:text-amber-gold transition-colors animated-link">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ink-700 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ink-600 font-sans">
            © 2025 Warangal Bookies · 1st Anniversary — The Bookiversary 🎉
          </p>
          <p className="text-xs text-ink-600 font-sans flex items-center gap-1">
            Made with <Heart size={12} className="text-amber-gold fill-amber-gold" /> in Warangal
          </p>
        </div>
      </div>
    </footer>
  )
}

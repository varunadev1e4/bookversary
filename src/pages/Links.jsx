import { MessageCircle, Instagram, BookMarked, Globe, Mail, ExternalLink, Link2 } from 'lucide-react'

const links = [
  {
    category: 'Community',
    items: [
      { icon: MessageCircle, color: 'bg-green-500', title: 'WhatsApp Group', desc: 'Join the Warangal Bookies main chat', href: 'https://chat.whatsapp.com/placeholder-invite-link', label: 'Join Group' },
      { icon: Instagram, color: 'bg-gradient-to-br from-pink-500 to-purple-600', title: 'Instagram', desc: '@warangalbookies — quotes, reviews & updates', href: 'https://instagram.com/warangalbookies', label: 'Follow Us' },
    ],
  },
  {
    category: 'Reading',
    items: [
      { icon: BookMarked, color: 'bg-amber-gold', title: 'Year 1 Reading List', desc: 'All the books we read in 2024–25', href: 'https://placeholder.com/year1-reading-list', label: 'View List' },
      { icon: BookMarked, color: 'bg-ink-700', title: 'Year 2 Wishlist', desc: 'Community nominations for 2025–26', href: 'https://placeholder.com/year2-wishlist', label: 'See Wishlist' },
    ],
  },
  {
    category: 'Event',
    items: [
      { icon: Globe, color: 'bg-sage', title: 'Kahoot! Trivia', desc: 'Join the live quiz at kahoot.it', href: 'https://kahoot.it', label: 'Open Kahoot' },
      { icon: Globe, color: 'bg-ink-800', title: 'Mentimeter Polls', desc: 'Vote in live polls during the event', href: 'https://menti.com/placeholder', label: 'Vote Now' },
      { icon: Mail, color: 'bg-amber-gold', title: 'Open Mic Sign-Up', desc: 'Register to read or share at open mic', href: 'https://forms.google.com/placeholder-openmic', label: 'Sign Up' },
      { icon: BookMarked, color: 'bg-ink-700', title: 'Book Recommendation Form', desc: 'Submit your top pick for Year 2', href: 'https://forms.google.com/placeholder-recommendations', label: 'Submit' },
    ],
  },
  {
    category: 'Contact',
    items: [
      { icon: Mail, color: 'bg-ink-900', title: 'Email the Organiser', desc: 'Questions, feedback, or just to say hi', href: 'mailto:warangalbookies@gmail.com', label: 'Send Email' },
    ],
  },
]

export default function Links() {
  return (
    <div>
      <div className="page-header bg-cream-200/40">
        <div className="max-w-3xl mx-auto px-4">
          <div className="ornament mb-4">✦</div>
          <h1 className="section-title text-4xl md:text-5xl mb-4">Links & Connect</h1>
          <p className="section-subtitle">Everything you need, all in one place</p>
        </div>
      </div>

      <section className="py-12 px-4 max-w-2xl mx-auto space-y-12">
        {links.map(({ category, items }) => (
          <div key={category}>
            <div className="flex items-center gap-3 mb-5">
              <Link2 size={14} className="text-amber-gold" />
              <h2 className="font-sans text-xs uppercase tracking-widest text-amber-gold">{category}</h2>
              <div className="flex-1 h-px bg-cream-200" />
            </div>
            <div className="space-y-3">
              {items.map(({ icon: Icon, color, title, desc, href, label }) => (
                <a key={title} href={href}
                  target={href.startsWith('mailto') ? '_self' : '_blank'} rel="noreferrer"
                  className="group flex items-center gap-4 p-4 bg-cream-50 rounded-2xl border border-cream-200 hover:border-ink-900 hover:shadow-warm transition-all duration-300">
                  <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-display font-semibold text-ink-900 group-hover:text-amber-gold transition-colors">{title}</div>
                    <div className="font-sans text-sm text-ink-600 truncate">{desc}</div>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-sans font-medium text-ink-600 group-hover:text-ink-900 flex-shrink-0 transition-colors">
                    <span>{label}</span><ExternalLink size={12} />
                  </div>
                </a>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="py-16 px-4 bg-cream-200/40">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-4">Quick Access</p>
          <h2 className="section-title mb-4">Scan to Join</h2>
          <p className="section-subtitle mb-8 text-base">Scan the QR code to join the Warangal Bookies WhatsApp group</p>
          <div className="inline-block bg-cream-50 rounded-3xl p-8 border border-cream-200 shadow-warm">
            <div className="w-40 h-40 bg-cream-200 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <div className="text-center">
                <Globe size={32} className="text-ink-600 mx-auto mb-2" />
                <p className="font-sans text-xs text-ink-600">QR Code<br />Placeholder</p>
              </div>
            </div>
            <p className="font-sans text-sm text-ink-600">Warangal Bookies<br />WhatsApp Community</p>
          </div>
        </div>
      </section>
    </div>
  )
}

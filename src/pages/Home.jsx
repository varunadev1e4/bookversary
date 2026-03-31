import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, Users, Star, Calendar, Trophy, Image, Mic, Zap } from 'lucide-react'

const navCards = [
  { to: '/trivia', icon: Zap, color: 'bg-amber-gold', label: 'Literary Trivia', desc: 'Test your book knowledge' },
  { to: '/events', icon: Star, color: 'bg-ink-900', label: 'All Events', desc: 'See what\'s happening' },
  { to: '/awards', icon: Trophy, color: 'bg-sage', label: 'Awards', desc: 'Celebrate our readers' },
  { to: '/gallery', icon: Image, color: 'bg-ink-700', label: 'Gallery', desc: 'Memories & moments' },
  { to: '/schedule', icon: Calendar, color: 'bg-amber-gold', label: 'Schedule', desc: 'Full event timeline' },
  { to: '/highlights', icon: Mic, color: 'bg-ink-900', label: 'Live Feed', desc: 'Winners & moments' },
]

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-ink-900">
        <div className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23FFF8F0' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-amber-gold/5 blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full bg-amber-gold/8 blur-2xl" />

        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 border border-amber-gold/40 rounded-full text-amber-gold text-xs font-sans tracking-widest uppercase mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-gold animate-pulse" />
            1st Anniversary · Warangal Bookies · 2025
          </div>

          <h1 className="font-display text-5xl sm:text-6xl md:text-8xl font-bold text-cream-100 leading-[1.05] mb-4">
            Our First
            <span className="block italic text-amber-gold">Bookiversary 🎉</span>
          </h1>

          <p className="font-sans text-cream-300 text-base md:text-lg max-w-xl mx-auto leading-relaxed mb-3">
            <span className="text-amber-gold font-medium">Warangal Bookies</span>
          </p>

          <p className="font-body text-cream-300 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            One year of turning pages, sparking conversations, and building friendships one book at a time. Here's to the chapter that changed everything.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/events" className="btn-gold text-base px-8 py-4">
              Explore Event <ArrowRight size={18} />
            </Link>
            <Link to="/schedule" className="inline-flex items-center gap-2 px-8 py-4 border border-cream-300/30 text-cream-200 font-sans font-medium rounded-full text-base transition-all duration-300 hover:border-amber-gold hover:text-amber-gold">
              View Schedule
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-md mx-auto">
            {[
              { value: '1', label: 'Year' },
              { value: '50+', label: 'Members' },
              { value: '20+', label: 'Books' },
            ].map(({ value, label }) => (
              <div key={label} className="text-center">
                <div className="font-display font-bold text-3xl sm:text-4xl text-amber-gold">{value}</div>
                <div className="font-sans text-xs text-cream-300 uppercase tracking-widest mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream-300/50">
          <span className="text-xs font-sans tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-cream-300/50 to-transparent" />
        </div>
      </section>

      {/* Intro */}
      <section className="py-24 px-4 max-w-4xl mx-auto text-center">
        <div className="ornament mb-4">✦</div>
        <h2 className="section-title mb-6">One Year. One Big Story.</h2>
        <p className="section-subtitle max-w-2xl mx-auto mb-10">
          Warangal Bookies started with a simple idea — what if we read together? Today we're a family of passionate readers from Warangal, bonded over books, chai, and endless discussions. This Bookiversary is our first celebration, and we're making it count.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link to="/about" className="btn-outline">Our Story <ArrowRight size={16} /></Link>
        </div>
      </section>

      {/* Navigation Cards */}
      <section className="py-16 px-4 bg-cream-200/40">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-3">Jump Into</p>
            <h2 className="section-title">What's Happening</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {navCards.map(({ to, icon: Icon, color, label, desc }) => (
              <Link key={to} to={to} className="group card flex items-start gap-4 cursor-pointer">
                <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={22} className="text-cream-100" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg text-ink-900 mb-1">{label}</h3>
                  <p className="font-sans text-sm text-ink-600">{desc}</p>
                </div>
                <ArrowRight size={16} className="ml-auto text-ink-300 group-hover:text-amber-gold group-hover:translate-x-1 transition-all duration-200 mt-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-4">
        <div className="max-w-4xl mx-auto bg-ink-900 rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-gold/5 rounded-full blur-3xl" />
          <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-4">Live Today</p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-cream-100 mb-4">
            Ready to Join<br /><span className="italic text-amber-gold">the Bookiversary?</span>
          </h2>
          <p className="font-body text-cream-300 mb-8 max-w-lg mx-auto">
            Trivia, polls, open mic, awards — it's all waiting. Check the schedule and jump in.
          </p>
          <Link to="/events" className="btn-gold text-base px-8 py-4">
            Explore All Events <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}

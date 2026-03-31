import { Trophy, Star, BookOpen, Heart, Zap, Coffee, Moon, Smile } from 'lucide-react'

const mainAwards = [
  {
    rank: '🥇', title: 'Top Reader', subtitle: 'Most Books Read in Year 1',
    name: 'Priya Mehta', initials: 'PM', bg: 'bg-amber-gold',
    stat: '18 books', quote: '"Reading is the quietest superpower."',
  },
  {
    rank: '🥈', title: 'Most Consistent', subtitle: 'Never Missed a Monthly Discussion',
    name: 'Rahul Krishnamurthy', initials: 'RK', bg: 'bg-ink-700',
    stat: '12/12 sessions', quote: '"Books and chai — that\'s the whole plan."',
  },
  {
    rank: '🥉', title: 'Best Recommender', subtitle: 'Highest-Rated Book Picks by the Club',
    name: 'Sneha Joshi', initials: 'SJ', bg: 'bg-sage',
    stat: '3 top picks', quote: '"A good book is a gift. Pass it on."',
  },
]

const funAwards = [
  { icon: Coffee, color: 'bg-amber-pale', iconColor: 'text-amber-gold', title: 'Chai Champion', name: 'Arjun Tiwari', reason: 'Never shows up without chai. Sets the whole mood for every session.' },
  { icon: Moon, color: 'bg-ink-900', iconColor: 'text-amber-gold', title: 'The Night Owl', name: 'Meena Sharma', reason: 'Finishes books at 2 AM and always has the hottest take at 10 AM.' },
  { icon: Zap, color: 'bg-amber-pale', iconColor: 'text-amber-gold', title: 'Debate Dynamo', name: 'Vikram Nair', reason: 'Can argue any side of any literary debate with full conviction and no remorse.' },
  { icon: Smile, color: 'bg-cream-200', iconColor: 'text-ink-700', title: 'Most Punny', name: 'Deepa Pillai', reason: 'Responsible for 80% of all book puns in the group chat. Unapologetically.' },
  { icon: Heart, color: 'bg-ink-900', iconColor: 'text-amber-gold', title: 'The Empath', name: 'Kavya Reddy', reason: 'Cries at every book. Doesn\'t apologise. We wouldn\'t have it any other way.' },
  { icon: Star, color: 'bg-amber-pale', iconColor: 'text-amber-gold', title: 'Year 1 MVP', name: 'Aditya Rao', reason: 'Helped set up every event, never asked for credit, and read the most diverse list.' },
]

export default function Awards() {
  return (
    <div>
      <div className="page-header bg-ink-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23FFF8F0'%3E%3Cpath d='M30 5l5 10h11l-9 7 3 11-10-7-10 7 3-11-9-7h11z'/%3E%3C/g%3E%3C/svg%3E")` }}
        />
        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <div className="text-amber-gold text-2xl mb-4">🏆</div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-cream-100 mb-4">Bookiversary Awards</h1>
          <p className="font-body text-cream-300 text-lg">Celebrating the Bookies who made Year 1 unforgettable</p>
        </div>
      </div>

      {/* Main Awards */}
      <section className="py-20 px-4 max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-3">The Big Three</p>
          <h2 className="section-title">Main Awards</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {mainAwards.map(({ rank, title, subtitle, name, initials, bg, stat, quote }) => (
            <div key={title} className="bg-cream-50 rounded-3xl border border-cream-200 overflow-hidden shadow-warm hover:shadow-warm-xl hover:-translate-y-2 transition-all duration-300">
              <div className={`${bg} p-8 text-center`}>
                <div className="text-4xl mb-4">{rank}</div>
                <div className="w-20 h-20 bg-cream-50/20 rounded-full flex items-center justify-center mx-auto mb-3 border-4 border-cream-50/30">
                  <span className="font-display font-bold text-2xl text-cream-50">{initials}</span>
                </div>
                <h3 className="font-display font-bold text-xl text-cream-50">{name}</h3>
              </div>
              <div className="p-6">
                <div className="text-center mb-4">
                  <div className="font-display font-bold text-xl text-ink-900">{title}</div>
                  <div className="font-sans text-xs text-ink-600 mt-1">{subtitle}</div>
                </div>
                <div className="bg-amber-pale rounded-xl px-4 py-2 text-center mb-4">
                  <span className="font-display font-semibold text-amber-gold">{stat}</span>
                </div>
                <p className="font-body italic text-sm text-ink-600 text-center leading-relaxed">{quote}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Fun Awards */}
      <section className="py-16 px-4 bg-cream-200/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-3">The Fun Ones</p>
            <h2 className="section-title">Special Recognition</h2>
            <p className="section-subtitle mt-2 max-w-xl mx-auto text-base">Because every Bookie brings something irreplaceable to our community.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {funAwards.map(({ icon: Icon, color, iconColor, title, name, reason }) => (
              <div key={title} className="card group">
                <div className="flex items-start gap-4">
                  <div className={`${color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon size={20} className={iconColor} />
                  </div>
                  <div>
                    <div className="font-display font-semibold text-lg text-ink-900 mb-0.5">{title}</div>
                    <div className="font-sans text-sm font-medium text-amber-gold mb-2">— {name}</div>
                    <p className="font-sans text-sm text-ink-600 leading-relaxed">{reason}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Award */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="card p-10 md:p-14">
            <div className="text-4xl mb-4">💛</div>
            <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-4">The Highest Honour</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-ink-900 mb-4">
              Heart of the Bookies Award
            </h2>
            <p className="font-body text-ink-600 leading-relaxed mb-6 max-w-lg mx-auto">
              Voted by the entire club. This award goes to the person who kept us together, kept us going, and made every single session feel like home.
            </p>
            <div className="bg-ink-900 rounded-2xl p-6 inline-block">
              <div className="w-16 h-16 bg-amber-gold rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="font-display font-bold text-2xl text-cream-50">NP</span>
              </div>
              <div className="font-display font-bold text-2xl text-cream-100">Nandini Prasad</div>
              <div className="font-sans text-sm text-amber-gold mt-1">Voted by all 50 Bookies</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

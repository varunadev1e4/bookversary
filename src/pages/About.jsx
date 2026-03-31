import { BookMarked, Users, Heart, Star } from 'lucide-react'

const milestones = [
  { year: 'Early 2024', title: 'The Spark', desc: 'A small group of book lovers in Warangal started a WhatsApp chat. The idea: read the same book and meet once a month to discuss it.' },
  { year: 'March 2024', title: 'First Meeting', desc: 'Seven people, one borrowed copy of "The Alchemist," and three hours of chai-fuelled conversation. Nobody wanted to leave.' },
  { year: 'Mid 2024', title: 'Word Spreads', desc: 'Friends told friends. The group grew quickly. Different tastes, different backgrounds — but the same love for stories.' },
  { year: 'Aug 2024', title: 'First Book Swap', desc: 'We organised our first book swap night. 12 books changed hands. Two lifelong friendships formed over a shared copy of "Malgudi Days."' },
  { year: 'Oct 2024', title: 'The Name', desc: '"Warangal Bookies" was born in a vote (narrowly beating "The Kakatiya Readers"). The name stuck. So did the energy.' },
  { year: 'Dec 2024', title: 'Going Strong', desc: '50+ members, monthly discussions, a growing reading list. We realised we\'d built something real.' },
  { year: '2025', title: 'The Bookiversary 🎉', desc: 'One year in. Today we celebrate our first anniversary — and everything that comes next.' },
]

const values = [
  { icon: BookMarked, title: 'Curiosity', desc: 'Every book is a doorway. We walk through all of them.' },
  { icon: Users, title: 'Community', desc: 'Books are better when shared. So is life.' },
  { icon: Heart, title: 'Warmth', desc: 'No judgment, no snobbery — just love for stories.' },
  { icon: Star, title: 'Growth', desc: 'Each book shapes how we think, feel, and see the world.' },
]

export default function About() {
  return (
    <div>
      <div className="page-header bg-cream-200/40 texture-overlay relative">
        <div className="max-w-3xl mx-auto px-4">
          <div className="ornament mb-4">✦</div>
          <h1 className="section-title text-4xl md:text-5xl mb-4">Our Story</h1>
          <p className="section-subtitle">One year of reading, growing, and belonging</p>
        </div>
      </div>

      {/* Mission */}
      <section className="py-20 px-4 max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-4">Who We Are</p>
            <h2 className="font-display text-3xl font-bold text-ink-900 mb-6 leading-snug">
              Warangal's own<br />book family.
            </h2>
            <p className="font-body text-ink-600 leading-relaxed mb-4">
              Warangal Bookies is a community of readers from Warangal who believe that books are even better when you have people to talk about them with. We're not a formal club — we're friends who love stories.
            </p>
            <p className="font-body text-ink-600 leading-relaxed">
              From fiction to non-fiction, Telugu literature to international bestsellers, we read it all. And we discuss everything — sometimes respectfully, sometimes passionately, always honestly.
            </p>
          </div>
          <div className="relative">
            <div className="bg-ink-900 rounded-3xl p-10 text-cream-100">
              <div className="font-display text-6xl font-bold text-amber-gold mb-2">1</div>
              <div className="font-display text-2xl font-semibold mb-4">Year of Stories</div>
              <div className="space-y-3">
                {[['50+', 'Active members'], ['20+', 'Books read together'], ['12', 'Monthly discussions'], ['1', 'First Bookiversary 🎉']].map(([n, l]) => (
                  <div key={l} className="flex items-center gap-3">
                    <span className="font-display font-bold text-amber-gold text-lg w-12">{n}</span>
                    <span className="font-sans text-sm text-cream-300">{l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-amber-pale rounded-2xl -z-10" />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-4 bg-cream-200/40">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-3">What We Stand For</p>
            <h2 className="section-title">Our Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card text-center">
                <div className="w-12 h-12 bg-amber-pale rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Icon size={22} className="text-amber-gold" />
                </div>
                <h3 className="font-display font-semibold text-xl text-ink-900 mb-2">{title}</h3>
                <p className="font-sans text-sm text-ink-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4 max-w-3xl mx-auto">
        <div className="text-center mb-14">
          <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-3">How It Happened</p>
          <h2 className="section-title">Year One Timeline</h2>
        </div>
        <div className="relative">
          <div className="absolute left-24 top-0 bottom-0 w-px bg-cream-200" />
          <div className="space-y-10">
            {milestones.map(({ year, title, desc }) => (
              <div key={year} className="flex gap-8 items-start">
                <div className="flex-shrink-0 w-20 text-right">
                  <span className="font-display font-bold text-amber-gold text-sm leading-tight">{year}</span>
                </div>
                <div className="relative flex-shrink-0 mt-1.5">
                  <div className="w-4 h-4 bg-amber-gold rounded-full border-4 border-cream-100 relative z-10" />
                </div>
                <div className="pt-0">
                  <h3 className="font-display font-semibold text-xl text-ink-900 mb-1">{title}</h3>
                  <p className="font-body text-sm text-ink-600 leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

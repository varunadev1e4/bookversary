import { Link } from 'react-router-dom'
import { Zap, BarChart2, Mic, Trophy, BookPlus, ExternalLink, ArrowRight } from 'lucide-react'

const events = [
  {
    icon: Zap, color: 'bg-amber-gold',
    badge: 'LIVE NOW', badgeBg: 'bg-amber-gold text-cream-50',
    title: 'Literary Trivia', subtitle: 'Powered by Kahoot!',
    desc: 'Test your knowledge of books, authors, and literary history. From classics to the books we\'ve read this year — every Bookie has a chance to shine.',
    highlights: ['15 questions per round', 'Warangal Bookies special round', 'Leaderboard tracking', 'Final rapid-fire round'],
    actionLabel: 'Join the Quiz', actionHref: '/trivia', isInternal: true,
    secondary: 'View Schedule', secondaryHref: '/schedule',
  },
  {
    icon: BarChart2, color: 'bg-sage',
    badge: 'OPEN', badgeBg: 'bg-sage/20 text-sage border border-sage/40',
    title: 'Live Polls', subtitle: 'Powered by Mentimeter',
    desc: 'Vote on the Book of the Year, favourite genres, most memorable quotes, and what we should read next. Your vote shapes Year 2.',
    highlights: ['Book of the Year 2025', 'Favourite genre vote', 'Best quote of the year', 'Reading list wishlist'],
    actionLabel: 'Open Mentimeter', actionHref: 'https://www.menti.com/placeholder-code', isInternal: false,
  },
  {
    icon: Mic, color: 'bg-ink-700',
    badge: 'UPCOMING', badgeBg: 'bg-cream-200 text-ink-600',
    title: 'Open Mic', subtitle: 'Reader Voices',
    desc: 'Share a passage that moved you, a poem, a reflection, or anything a book made you feel. 3 minutes per person — no scripts required, just honesty.',
    highlights: ['3 minutes per person', 'Any genre welcome', 'Surprise reader awards', 'Google Form sign-up'],
    actionLabel: 'Sign Up to Speak', actionHref: 'https://forms.google.com/placeholder-openmic', isInternal: false,
  },
  {
    icon: Trophy, color: 'bg-ink-900',
    badge: 'FINALS', badgeBg: 'bg-ink-900 text-cream-100',
    title: 'Rapid Fire Finals', subtitle: 'Top 5 Finalists',
    desc: 'The five highest scorers from the trivia rounds battle it out in a lightning-fast head-to-head. First to answer wins the point — and the glory.',
    highlights: ['Top 5 qualify', 'Head-to-head format', 'Buzzer rounds', 'Live leaderboard'],
    actionLabel: 'See Finalists', actionHref: '#finalists', isInternal: false,
    finalists: ['Priya M.', 'Rahul K.', 'Sneha J.', 'Arjun T.', 'Meena S.'],
  },
  {
    icon: BookPlus, color: 'bg-amber-gold',
    badge: 'OPEN', badgeBg: 'bg-amber-pale text-amber-gold border border-amber-gold/30',
    title: 'Book Recommendation Wall', subtitle: 'Build Our Year 2 Reading List',
    desc: 'What\'s the one book every Warangal Bookie should read next? Submit your pick and it might make it onto our official reading list for Year 2.',
    highlights: ['Submit any genre', 'Add a short reason why', 'Top picks voted on', 'Announced at closing'],
    actionLabel: 'Add Your Pick', actionHref: 'https://forms.google.com/placeholder-recommendations', isInternal: false,
  },
]

export default function Events() {
  return (
    <div>
      <div className="page-header bg-cream-200/40">
        <div className="max-w-3xl mx-auto px-4">
          <div className="ornament mb-4">✦</div>
          <h1 className="section-title text-4xl md:text-5xl mb-4">Bookiversary Events</h1>
          <p className="section-subtitle">Everything happening at the 1st Anniversary</p>
        </div>
      </div>

      <section className="py-12 px-4 max-w-5xl mx-auto space-y-8">
        {events.map(({ icon: Icon, color, badge, badgeBg, title, subtitle, desc, highlights, actionLabel, actionHref, isInternal, secondary, finalists }, i) => (
          <div key={i} className="bg-cream-50 rounded-3xl border border-cream-200 overflow-hidden shadow-warm hover:shadow-warm-lg transition-all duration-300">
            <div className="p-6 md:p-8">
              <div className="flex items-start justify-between flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className={`${color} w-14 h-14 rounded-2xl flex items-center justify-center`}>
                    <Icon size={26} className="text-cream-100" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-sans font-semibold px-2.5 py-0.5 rounded-full ${badgeBg}`}>{badge}</span>
                    </div>
                    <h2 className="font-display font-bold text-2xl text-ink-900 leading-tight">{title}</h2>
                    <p className="font-sans text-sm text-ink-600">{subtitle}</p>
                  </div>
                </div>
              </div>

              <p className="font-body text-ink-700 leading-relaxed mb-6">{desc}</p>

              <div className="grid sm:grid-cols-2 gap-2 mb-6">
                {highlights.map((h) => (
                  <div key={h} className="flex items-center gap-2 text-sm font-sans text-ink-700">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-gold flex-shrink-0" />
                    {h}
                  </div>
                ))}
              </div>

              {finalists && (
                <div id="finalists" className="mb-6 p-5 bg-ink-900 rounded-2xl">
                  <p className="font-sans text-xs uppercase tracking-widest text-amber-gold mb-4">Qualified Finalists</p>
                  <div className="flex flex-wrap gap-3">
                    {finalists.map((name, rank) => (
                      <div key={name} className="flex items-center gap-2 bg-ink-700 rounded-xl px-4 py-2">
                        <span className="font-display font-bold text-amber-gold text-sm">#{rank + 1}</span>
                        <span className="font-sans text-cream-200 text-sm">{name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex flex-wrap gap-3">
                {isInternal ? (
                  <Link to={actionHref} className="btn-primary">{actionLabel} <ArrowRight size={16} /></Link>
                ) : (
                  <a href={actionHref} target="_blank" rel="noreferrer" className="btn-primary">
                    {actionLabel} <ExternalLink size={14} />
                  </a>
                )}
                {secondary && (
                  <Link to="/schedule" className="btn-outline">{secondary}</Link>
                )}
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

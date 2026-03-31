import { MapPin } from 'lucide-react'

const schedule = [
  { time: '10:00 AM', duration: '30 min', title: 'Welcome & Check-In', desc: 'Gather, greet, and get your name tags. Coffee and chai ready!', type: 'social', done: true },
  { time: '10:30 AM', duration: '20 min', title: 'Opening Ceremony', desc: 'Welcome address, one-year retrospective slideshow, and a poem reading.', type: 'ceremony', done: true },
  { time: '10:50 AM', duration: '40 min', title: '📚 Literary Trivia — Round 1', desc: 'Open your Kahoot! First set of questions — classics, authors, and quotes.', type: 'event', active: true },
  { time: '11:30 AM', duration: '20 min', title: 'Live Poll — Book of the Year', desc: 'Cast your vote on Mentimeter. Which book moved us most this year?', type: 'event' },
  { time: '11:50 AM', duration: '30 min', title: 'Open Mic — Reader Voices', desc: 'Share a passage, a poem, or a memory that a book gave you. 3 min per person.', type: 'event' },
  { time: '12:20 PM', duration: '30 min', title: '🍽️ Lunch Break', desc: 'Food, fellowship, and informal book swaps. Visit the recommendation wall!', type: 'break' },
  { time: '12:50 PM', duration: '40 min', title: '⚡ Trivia Rapid Fire Finals', desc: 'Top 5 from Round 1 face off! Fastest fingers, best answers.', type: 'event' },
  { time: '1:30 PM', duration: '45 min', title: '🏆 Bookiversary Awards', desc: 'Celebrating our readers — Top Reader, Most Consistent, and fun awards.', type: 'ceremony' },
  { time: '2:15 PM', duration: '30 min', title: 'Book Recommendation Wall', desc: 'Your top pick for Warangal Bookies\' 2025–26 reading list.', type: 'social' },
  { time: '2:45 PM', duration: '15 min', title: 'Closing & Group Photo', desc: 'Thank-yous, Year 2 announcements, and the iconic first annual group photo.', type: 'ceremony' },
  { time: '3:00 PM', duration: 'Open', title: 'Informal Hangout', desc: 'No agenda. Just good people, chai, and conversation.', type: 'social' },
]

const typeColors = {
  social: 'bg-sage/20 text-sage border-sage/30',
  ceremony: 'bg-amber-pale border-amber-gold/30 text-ink-700',
  event: 'bg-ink-900 text-cream-100 border-ink-900',
  break: 'bg-cream-200 text-ink-600 border-cream-300',
}

const typeLabels = {
  social: 'Social',
  ceremony: 'Ceremony',
  event: 'Main Event',
  break: 'Break',
}

export default function Schedule() {
  return (
    <div>
      <div className="page-header bg-cream-200/40 relative">
        <div className="max-w-3xl mx-auto px-4">
          <div className="ornament mb-4">✦</div>
          <h1 className="section-title text-4xl md:text-5xl mb-4">Bookiversary Schedule</h1>
          <p className="section-subtitle">Full timeline for the 1st Anniversary Day</p>
          <div className="flex items-center justify-center gap-2 mt-4 text-sm font-sans text-ink-600">
            <MapPin size={14} /> <span>Warangal · Saturday, 15 March 2025</span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="max-w-3xl mx-auto px-4 mt-8">
        <div className="flex flex-wrap gap-3 justify-center">
          {Object.entries(typeLabels).map(([key, label]) => (
            <span key={key} className={`text-xs font-sans px-3 py-1 rounded-full border ${typeColors[key]}`}>{label}</span>
          ))}
          <span className="text-xs font-sans px-3 py-1 rounded-full bg-amber-gold text-cream-50 border border-amber-gold">▶ Current</span>
        </div>
      </div>

      {/* Timeline */}
      <section className="py-12 px-4 max-w-3xl mx-auto">
        <div className="space-y-4">
          {schedule.map((item, i) => (
            <div key={i}
              className={`relative flex gap-5 p-5 rounded-2xl border transition-all duration-300 ${
                item.active
                  ? 'bg-amber-gold border-amber-gold shadow-warm-lg scale-[1.01]'
                  : item.done
                  ? 'bg-cream-200/40 border-cream-200 opacity-60'
                  : 'bg-cream-50 border-cream-200 hover:shadow-warm'
              }`}
            >
              {item.active && (
                <div className="absolute -left-1 top-1/2 -translate-y-1/2">
                  <div className="w-2 h-2 bg-amber-gold rounded-full animate-pulse" />
                </div>
              )}
              <div className="flex-shrink-0 text-right w-20">
                <div className={`font-display font-semibold text-sm ${item.active ? 'text-cream-50' : 'text-ink-900'}`}>{item.time}</div>
                <div className={`font-sans text-xs mt-0.5 ${item.active ? 'text-amber-pale' : 'text-ink-600'}`}>{item.duration}</div>
              </div>
              <div className="flex flex-col items-center gap-1">
                <div className={`w-px flex-1 ${item.active ? 'bg-amber-pale/40' : 'bg-cream-200'}`} />
                <div className={`w-3 h-3 rounded-full border-2 ${item.active ? 'bg-cream-50 border-cream-50' : 'bg-amber-gold border-amber-gold'}`} />
                <div className={`w-px flex-1 ${item.active ? 'bg-amber-pale/40' : 'bg-cream-200'}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 flex-wrap">
                  <h3 className={`font-display font-semibold text-lg leading-snug ${item.active ? 'text-cream-50' : 'text-ink-900'}`}>
                    {item.title}
                    {item.active && <span className="ml-2 text-xs font-sans bg-cream-50/20 text-cream-50 px-2 py-0.5 rounded-full">LIVE NOW</span>}
                  </h3>
                  <span className={`text-xs font-sans px-2 py-0.5 rounded-full border flex-shrink-0 ${
                    item.active ? 'bg-cream-50/20 text-cream-50 border-cream-50/30' : typeColors[item.type]
                  }`}>
                    {typeLabels[item.type]}
                  </span>
                </div>
                <p className={`font-sans text-sm mt-1 leading-relaxed ${item.active ? 'text-amber-pale' : 'text-ink-600'}`}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

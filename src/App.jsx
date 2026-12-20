import { useEffect, useRef, useState } from 'react'
import { CalendarDays, ChevronDown, Clock3, Cross, Heart, MapPin, Music2, Navigation, Volume2, VolumeX } from 'lucide-react'

const CrossMark = ({ className = '' }) => (
  <div className={`cross-mark ${className}`} aria-label="Christian cross"><Cross size={18} strokeWidth={1.35} /></div>
)

const FloralCorner = ({ position = 'tl' }) => (
  <div className={`floral-corner ${position}`} aria-hidden="true">
    <span className="stem stem-one" /><span className="stem stem-two" />
    <i className="leaf l1" /><i className="leaf l2" /><i className="leaf l3" /><i className="leaf l4" />
    <i className="bloom b1" /><i className="bloom b2" /><i className="bloom b3" />
  </div>
)

function Opening({ onOpen, musicOn, toggleMusic }) {
  return (
    <section className="opening" id="opening">
      <FloralCorner position="tl" /><FloralCorner position="tr" /><FloralCorner position="bl" /><FloralCorner position="br" />
      <button className="music-control" onClick={toggleMusic} aria-label={musicOn ? 'Mute music' : 'Play music'}>
        {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
      </button>
      <div className="opening-inner">
        <CrossMark />
        <p className="opening-verse">“He has made everything beautiful in its time.”</p>
        <p className="verse-ref">ECCLESIASTES 3:11 <span>·</span> NIV</p>
        <div className="gold-divider"><span /><i>❧</i><span /></div>
        <p className="together">Together with their families</p>
        <p className="cordial">You’re cordially invited</p>
        <h1>Austin Dhas <em>&</em> Abisha</h1>
        <p className="opening-date">28 · 12 · 2026</p>
        <button className="open-button" onClick={onOpen}>
          <span>Open Wedding Invitation</span><ChevronDown size={17} />
        </button>
      </div>
    </section>
  )
}

function Countdown() {
  const target = new Date('2026-12-28T16:00:00+05:30').getTime()
  const [left, setLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [celebrating, setCelebrating] = useState(false)

  useEffect(() => {
    const tick = () => {
      const diff = target - Date.now()
      if (diff <= 0) { setCelebrating(true); return }
      setLeft({
        days: Math.floor(diff / 86400000),
        hours: Math.floor((diff / 3600000) % 24),
        minutes: Math.floor((diff / 60000) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      })
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="countdown section-pad" id="countdown">
      <FloralCorner position="tl" /><FloralCorner position="br" />
      <p className="eyebrow">SAVE THE MOST BEAUTIFUL MOMENT</p>
      <h2>Counting Every Moment<br /><em>Until Forever</em></h2>
      {celebrating ? (
        <p className="celebrate-message">Today We Celebrate Love &amp; Forever!</p>
      ) : (
        <div className="timer" aria-label="Wedding countdown">
          {Object.entries(left).map(([label, value]) => (
            <div className="time-box" key={label}><strong>{String(value).padStart(2, '0')}</strong><span>{label}</span></div>
          ))}
        </div>
      )}
    </section>
  )
}

function EventCard({ kind, title, label, time, icon }) {
  return (
    <article className="event-card">
      <div className="event-art" aria-hidden="true">
        <FloralCorner position="tl" /><FloralCorner position="br" />
        <div className="art-icon">{icon}</div>
      </div>
      <div className="event-body">
        <p className="event-label">{label}</p>
        <h3>{title}</h3>
        <div className="event-rule"><span /><Heart size={12} fill="currentColor" /><span /></div>
        <p className="event-date"><CalendarDays size={17} /> Monday, 28th December 2026</p>
        <p className="event-time"><Clock3 size={17} /> Time: {time}</p>
        <p className="venue-label">VENUE</p>
        <p className="venue-name">CSI Ringeltaube Community Hall,<br />Ananthanadarkudy.</p>
      </div>
    </article>
  )
}

function App() {
  const [opened, setOpened] = useState(false)
  const [musicOn, setMusicOn] = useState(false)
  const audioRef = useRef(null)

  const toggleMusic = () => {
    if (!audioRef.current) {
      const context = new (window.AudioContext || window.webkitAudioContext)()
      const master = context.createGain(); master.gain.value = 0.018
      const nodes = [196, 246.94, 293.66].map((frequency) => {
        const osc = context.createOscillator(); const gain = context.createGain()
        osc.type = 'sine'; osc.frequency.value = frequency; gain.gain.value = 0.18
        osc.connect(gain); gain.connect(master); osc.start()
        return { osc, gain }
      })
      master.connect(context.destination)
      audioRef.current = { context, master, nodes }
      setMusicOn(true)
    } else if (musicOn) {
      audioRef.current.master.gain.setTargetAtTime(0, audioRef.current.context.currentTime, 0.08)
      setMusicOn(false)
    } else {
      audioRef.current.master.gain.setTargetAtTime(0.018, audioRef.current.context.currentTime, 0.08)
      setMusicOn(true)
    }
  }

  const openInvitation = () => {
    setOpened(true)
    setTimeout(() => document.getElementById('main-content')?.scrollIntoView({ behavior: 'smooth' }), 700)
  }

  return (
    <main>
      {!opened && <Opening onOpen={openInvitation} musicOn={musicOn} toggleMusic={toggleMusic} />}
      <div id="main-content" className={opened ? 'main-content opened' : 'main-content'}>
        <button className="music-control main-music" onClick={toggleMusic} aria-label={musicOn ? 'Mute music' : 'Play music'}>
          {musicOn ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>

        <section className="hero section-pad">
          <FloralCorner position="tl" /><FloralCorner position="tr" /><FloralCorner position="bl" /><FloralCorner position="br" />
          <p className="eyebrow">THE WEDDING CELEBRATION</p>
          <h2 className="hero-tagline">Two Hearts, <em>One Love</em>,<br />One Beautiful Beginning</h2>

          <div className="couple-frame reveal">
            <div className="arch-frame">
              <div className="photo-placeholder">
                <img src="/couple.jpeg" alt="Austin Dhas and Abisha" loading="eager" onError={(e) => { e.currentTarget.style.display='none' }} />
                <div className="initials">A <span>&</span> A</div>
                <p>YOUR BEAUTIFUL MOMENT</p>
              </div>
            </div>
            <div className="frame-name left"><span>Austin</span><small>DHAS</small></div>
            <div className="frame-name right"><span>Abisha</span><small>THE BRIDE</small></div>
          </div>

          <div className="hero-monogram"><span>A</span><i>&</i><span>A</span></div>
        </section>

        <section className="invitation section-pad">
          <CrossMark />
          <p className="eyebrow">A SACRED UNION</p>
          <h2>You’re Invited</h2>
          <div className="invitation-copy">
            <p>With hearts filled with joy and gratitude to God, we invite you to witness and celebrate the beautiful beginning of a new journey as two hearts become one.</p>
            <p>Your presence, prayers, and blessings will make our special day even more memorable.</p>
            <p>Join us as we celebrate <em>love, faith, and togetherness.</em></p>
          </div>
          <div className="gold-divider"><span /><i>❦</i><span /></div>
        </section>

        <section className="events section-pad">
          <p className="eyebrow">THE CELEBRATION BEGINS</p>
          <h2>Wedding Events</h2>
          <div className="event-grid">
            <EventCard kind="ceremony" label="FIRST EVENT" title="THE WEDDING CEREMONY" time="4:00 PM" icon={<Cross size={44} strokeWidth={1} />} />
            <EventCard kind="celebration" label="SECOND EVENT" title="WEDDING CELEBRATIONS" time="6:30 PM" icon={<Music2 size={44} strokeWidth={1} />} />
          </div>
        </section>

        <Countdown />

        <section className="venue section-pad" id="venue">
          <div className="venue-card">
            <FloralCorner position="tl" /><FloralCorner position="br" />
            <div className="map-pin"><MapPin size={30} strokeWidth={1.2} /></div>
            <p className="eyebrow">JOIN US AT</p>
            <h2>CSI Ringeltaube<br /><em>Community Hall</em></h2>
            <p className="venue-address">Ananthanadarkudy</p>
            <a className="directions-button" href="https://www.google.com/maps/search/?api=1&query=CSI+Ringeltaube+Community+Hall+Ananthanadarkudy" target="_blank" rel="noreferrer">
              <Navigation size={16} /> Get Directions
            </a>
          </div>
        </section>

        <section className="closing section-pad">
          <FloralCorner position="tl" /><FloralCorner position="tr" /><FloralCorner position="bl" /><FloralCorner position="br" />
          <CrossMark />
          <p className="eyebrow">WITH LOVE &amp; GRATITUDE</p>
          <h2>Your Presence Is<br /><em>Our Greatest Gift</em></h2>
          <p className="closing-copy">Come celebrate with us, share our happiness, and bless our journey together.</p>
          <p className="with-love">With Love,</p>
          <p className="closing-names">Austin Dhas <span>&amp;</span> Abisha</p>
          <p className="looking">Looking forward to celebrating with you!</p>
          <div className="final-floral"><span /><i>❧</i><span /></div>
        </section>
      </div>
    </main>
  )
}

export default App

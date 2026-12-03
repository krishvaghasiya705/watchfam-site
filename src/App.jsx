import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { WINDOWS_URL, ANDROID_APK_URL } from './config.js'

gsap.registerPlugin(ScrollTrigger)

const MEGA_URL = WINDOWS_URL
const GITHUB_URL = 'https://github.com/krishvaghasiya705/WatchFam-Stream'
const WORD = 'WATCHFAM'
const FONTS = [
  'Fredoka', 'Baloo 2', 'Chewy', 'Sniglet', 'Pacifico', 'Lobster Two', 'Shrikhand', 'Cherry Bomb One',
  'Bubblegum Sans', 'Modak', 'Titan One', 'Luckiest Guy', 'Bagel Fat One', 'Rubik Bubbles', 'Rubik Puddles',
  'Lilita One', 'Coiny', 'Knewave', 'Kavoon', 'Gluten', 'Bowlby One', 'Galindo', 'Chango', 'Paytone One'
]
const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  size: 2 + (i % 3),
  delay: `${(i * 0.7) % 6}s`,
  dur: `${9 + (i % 5) * 2}s`
}))
const GH_USER = 'krishvaghasiya705'
const GITHUB_PROFILE = `https://github.com/${GH_USER}`
const MARQUEE_ITEMS = ['WATCHFAM', 'Local runtime', 'Play', 'No setup', 'Windows', 'Android']
const ICONS = {
  install: 'M12 3v12 M7 10l5 5 5-5 M5 21h14',
  power: 'M12 2v10 M6.3 5.6a9 9 0 1 0 11.4 0',
  play: 'M8 5v14l11-7z',
  cpu: 'M7 7h10v10H7z M9 2v4 M15 2v4 M9 18v4 M15 18v4 M2 9h4 M2 15h4 M18 9h4 M18 15h4',
  player: 'M3 4h18v12H3z M9 20h6 M12 16v4 M10 8l5 3-5 3z',
  timeline: 'M3 12h18 M7 8v8 M12 6v12 M17 9v6',
  controls: 'M4 7h16 M4 17h16 M9 5v4 M15 15v4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z',
  windows: 'M3 5.5l7-1v7H3z M11 4.3l10-1.5v8.7H11z M3 13h7v7l-7-1z M11 13h10v8.5L11 20z',
  android: 'M7.5 9a4.5 4.5 0 0 1 9 0v8a1.5 1.5 0 0 1-1.5 1.5h-6A1.5 1.5 0 0 1 7.5 17z M9 6.5L7.2 4 M15 6.5L16.8 4 M4.5 10.5v5 M19.5 10.5v5 M9.5 18.5v2.5 M14.5 18.5v2.5'
}
const STEPS = [
  { n: '01', icon: 'install', t: 'Install', d: 'Download and install the Windows application.' },
  { n: '02', icon: 'power', t: 'Launch', d: 'Open WatchFam. Its local service starts automatically.' },
  { n: '03', icon: 'play', t: 'Play', d: 'Access and play media directly within WatchFam.' }
]
const FEATURES = [
  { icon: 'cpu', t: 'Local runtime', d: 'WatchFam runs its local server directly on your device.' },
  { icon: 'install', t: 'Standalone desktop application', d: 'Install and launch without running commands or installing Node.js.' },
  { icon: 'player', t: 'Built-in media player', d: 'Play your media directly within the application.' },
  { icon: 'timeline', t: 'Playback timeline previews', d: 'Preview points along the playback timeline before you jump.' },
  { icon: 'controls', t: 'Dynamic player controls', d: 'A dedicated playback experience with controls that adapt to you.' },
  { icon: 'shield', t: 'Device-based operation', d: 'Core functionality runs on your own machine.' }
]

const randomFont = () => FONTS[Math.floor(Math.random() * FONTS.length)]

function Icon({ name }) {
  return (
    <svg className="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {ICONS[name].split(' M').map((d, i) => (
        <path key={i} pathLength="1" d={i === 0 ? d : `M${d}`} />
      ))}
    </svg>
  )
}

function Words({ text }) {
  const parts = text.split(' ')
  return parts.map((w, i) => (
    <span key={i}>
      <span className="w-wrap"><span className="w">{w}</span></span>
      {i < parts.length - 1 ? ' ' : ''}
    </span>
  ))
}

function Letter({ ch, delay }) {
  const inner = useRef(null)
  const timer = useRef(null)

  useEffect(() => () => clearInterval(timer.current), [])

  const onEnter = () => {
    gsap.to(inner.current, { y: -14, duration: 0.35, ease: 'back.out(2.5)' })
    let last = -1
    clearInterval(timer.current)
    timer.current = setInterval(() => {
      let i
      do { i = Math.floor(Math.random() * FONTS.length) } while (i === last)
      last = i
      inner.current.style.fontFamily = `'${FONTS[i]}', cursive`
    }, 120)
  }

  const onLeave = () => {
    clearInterval(timer.current)
    inner.current.style.fontFamily = ''
    gsap.to(inner.current, { y: 0, duration: 0.6, ease: 'elastic.out(1, 0.5)' })
  }

  return (
    <span className="wm-letter" style={{ animationDelay: `${delay}ms` }} aria-hidden="true">
      <span className="wm-ch" ref={inner} onPointerEnter={onEnter} onPointerLeave={onLeave}>{ch}</span>
    </span>
  )
}

function Wordmark() {
  return (
    <span className="wordmark" aria-label="WatchFam">
      {WORD.split('').map((ch, i) => <Letter key={i} ch={ch} delay={i * 90} />)}
    </span>
  )
}

function Loader({ onDone }) {
  const root = useRef(null)
  const bar = useRef(null)
  const fill = useRef(null)
  const pct = useRef(null)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const state = { v: 0 }
    const cycle = setInterval(() => {
      document.querySelectorAll('.ld-letter').forEach(el => { el.style.fontFamily = `'${randomFont()}', cursive` })
    }, 110)
    const paint = () => {
      bar.current.style.transform = `scaleX(${state.v / 100})`
      fill.current.style.clipPath = `inset(0 ${100 - state.v}% 0 0)`
      pct.current.textContent = `${Math.round(state.v)}%`
    }
    const tl = gsap.timeline({ onComplete: () => { clearInterval(cycle); onDone() } })
      .fromTo('.ld-letter', { yPercent: 130, rotate: 8, autoAlpha: 0 }, { yPercent: 0, rotate: 0, autoAlpha: 1, stagger: 0.06, duration: 0.9, ease: 'back.out(1.8)' })
      .fromTo('.ld-meta', { autoAlpha: 0, y: 10 }, { autoAlpha: 1, y: 0, duration: 0.5 }, '<0.4')
      .to(state, { v: 100, duration: reduce ? 0.2 : 2.2, ease: 'power2.inOut', onUpdate: paint }, '<0.3')
      .call(() => {
        clearInterval(cycle)
        document.querySelectorAll('.ld-letter').forEach(el => { el.style.fontFamily = '' })
      })
      .to('.ld-word-wrap', { scale: 1.06, duration: 0.35, ease: 'power2.inOut', yoyo: true, repeat: 1 })
      .to('.ld-inner', { autoAlpha: 0, duration: 0.4 })
      .to(root.current, { yPercent: -100, duration: 1.1, ease: 'power4.inOut' })
    return () => {
      clearInterval(cycle)
      tl.kill()
    }
  }, [onDone])

  return (
    <div className="loader" ref={root} role="status" aria-label="Loading WatchFam">
      <div className="ld-inner">
        <div className="ld-word-wrap">
          <div className="ld-word">
            {WORD.split('').map((c, i) => <span key={i} className="ld-letter">{c}</span>)}
          </div>
          <div className="ld-word ld-word-fill" ref={fill} aria-hidden="true">
            {WORD.split('').map((c, i) => <span key={i} className="ld-letter">{c}</span>)}
          </div>
        </div>
        <div className="ld-track"><i ref={bar} /></div>
        <div className="ld-meta"><span>Loading experience</span><span ref={pct}>0%</span></div>
      </div>
    </div>
  )
}

const MAIN_FOLLOW = 0.42
const TRAILS = [
  { size: 38, follow: 0.3 },
  { size: 32, follow: 0.2 },
  { size: 26, follow: 0.13 },
  { size: 20, follow: 0.085 },
  { size: 15, follow: 0.055 }
]

function Cursor() {
  const main = useRef(null)
  const dot = useRef(null)
  const trails = useRef([])

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.documentElement.classList.add('has-cursor')
    const target = { x: -100, y: -100 }
    const items = [
      { el: main.current, follow: MAIN_FOLLOW, x: -100, y: -100 },
      ...trails.current.map((el, i) => ({ el, follow: TRAILS[i].follow, x: -100, y: -100 }))
    ]
    const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.06 })
    const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.06 })
    const inner = main.current.firstChild
    let hot = false
    let prevTarget = { x: -100, y: -100 }

    const onMove = e => {
      target.x = e.clientX
      target.y = e.clientY
      dotX(target.x)
      dotY(target.y)
    }
    const onOver = e => {
      hot = !!e.target.closest('a, button, .wm-ch')
    }
    const tick = () => {
      items.forEach(it => {
        it.x += (target.x - it.x) * it.follow
        it.y += (target.y - it.y) * it.follow
        it.el.style.transform = `translate3d(${it.x}px, ${it.y}px, 0)`
      })
      const dx = target.x - prevTarget.x
      const dy = target.y - prevTarget.y
      prevTarget = { x: target.x, y: target.y }
      const speed = Math.min(Math.hypot(dx, dy), 40) / 40
      const angle = Math.atan2(dy, dx) * 180 / Math.PI
      const base = hot ? 1.9 : 1
      gsap.to(inner, {
        rotation: angle,
        scaleX: base * (1 + speed * 0.8),
        scaleY: base * (1 - speed * 0.3),
        duration: 0.3, ease: 'power3.out', overwrite: 'auto'
      })
      items.slice(1).forEach(it => {
        gsap.to(it.el.firstChild, { scale: hot ? 1.5 : 1, duration: 0.4, overwrite: 'auto' })
      })
    }

    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerover', onOver)
    gsap.ticker.add(tick)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      gsap.ticker.remove(tick)
    }
  }, [])

  return (
    <>
      <svg width="0" height="0" className="goo-defs" aria-hidden="true">
        <defs>
          <filter id="goo" x="-30%" y="-30%" width="160%" height="160%" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency="0.014" numOctaves="2" seed="7" result="noise">
              <animate attributeName="baseFrequency" values="0.014;0.03;0.014" dur="5s" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="18" xChannelSelector="R" yChannelSelector="G" result="wavy" />
            <feGaussianBlur in="wavy" stdDeviation="5" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" result="goo" />
            <feFlood floodColor="#D92E32" result="red" />
            <feComposite in="red" in2="goo" operator="in" />
          </filter>
        </defs>
      </svg>
      <div className="cursor-goo" aria-hidden="true">
        <div className="cb" ref={main}>
          <div className="cb-in" style={{ width: 46, height: 46, margin: '-23px 0 0 -23px' }} />
        </div>
        {TRAILS.map((t, i) => (
          <div key={i} className="cb" ref={el => { trails.current[i] = el }}>
            <div className="cb-in" style={{
              width: t.size, height: t.size,
              margin: `-${t.size / 2}px 0 0 -${t.size / 2}px`,
              opacity: 1 - i * 0.15
            }} />
          </div>
        ))}
      </div>
      <div className="cursor-dot" ref={dot} aria-hidden="true" />
    </>
  )
}

function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i} className={i % 3 === 1 ? 'red' : ''} style={{ fontFamily: `'${FONTS[(i * 5) % FONTS.length]}', cursive` }}>
            {t} <em>✦</em>
          </span>
        ))}
      </div>
    </div>
  )
}

function Nav() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="nav">
      <a href="#top" className="logo" onClick={close}>WATCH<em>FAM</em></a>
      <button className="menu-btn" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen(o => !o)}>
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="nav-links" className={`nav-links ${open ? 'open' : ''}`}>
        <a href="#about" onClick={close}>About</a>
        <a href="#features" onClick={close}>Features</a>
        <a href="#dev" onClick={close}>Developer</a>
        <a href="#download" className="nav-download" onClick={close}>Download</a>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" onClick={close}>GitHub</a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-top">
        <span>Now on Windows & Android</span>
        <span>Version 1.0</span>
      </div>
      <div className="hero-stage">
        <svg className="orbit" viewBox="0 0 600 600" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
          <path pathLength="1" d="M300 20 A280 280 0 1 1 299.9 20" />
          <path pathLength="1" d="M40 300 C40 120 560 120 560 300 S40 480 40 300" />
          <path pathLength="1" d="M300 40 L300 560 M40 300 L560 300" />
        </svg>
        <div className="capsule" aria-hidden="true">
          <div className="capsule-bloom" />
          <div className="capsule-ui">
            <div className="ui-bar"><span /><span /><span /></div>
            <div className="ui-screen"><div className="ui-play">▶</div></div>
            <div className="ui-timeline">
              <div className="ui-thumbs">
                {Array.from({ length: 8 }, (_, i) => <i key={i} style={{ opacity: 0.25 + (i % 4) * 0.2 }} />)}
              </div>
              <div className="ui-track"><b /></div>
            </div>
          </div>
        </div>
        {PARTICLES.map((p, i) => (
          <span key={i} className="particle" aria-hidden="true"
            style={{ left: p.left, top: p.top, width: p.size, height: p.size, animationDelay: p.delay, animationDuration: p.dur }} />
        ))}
        <h1 className="hero-title"><Wordmark /></h1>
      </div>
      <div className="hero-bottom">
        <div className="hero-copy">
          <p className="hero-lede">A dedicated media experience for Windows and Android. Install it, launch it, and your device handles the local runtime.</p>
          <div className="cta-row">
            <a className="btn-primary" href="#download">Get WatchFam</a>
            <a className="btn-ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">View on GitHub</a>
          </div>
        </div>
        <ul className="hero-meta">
          <li>Windows 10 / 11 · Android</li>
          <li>.EXE and .APK installers</li>
          <li>Local runtime included</li>
        </ul>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <div className="container about-grid">
        <div>
          <p className="eyebrow reveal">01 — About</p>
          <h2 className="h2 statement">
            <span className="block"><Words text="Your media experience." /></span>
            <span className="block dim"><Words text="Running on your machine." /></span>
          </h2>
          <p className="body-lg reveal">WatchFam brings a dedicated media experience to your Windows desktop. Install it, launch it, and your device takes care of the local runtime.</p>
        </div>
        <div className="about-visual reveal" role="img" aria-label="Conceptual diagram showing WatchFam components around your device">
          <svg viewBox="0 0 480 420" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round">
            <path pathLength="1" d="M240 40 A170 170 0 1 1 239.9 40" stroke="rgba(242,240,235,0.18)" />
            <path pathLength="1" className="about-draw-line" d="M240 210 L80 80" />
            <path pathLength="1" className="about-draw-line" d="M240 210 L400 80" />
            <path pathLength="1" className="about-draw-line" d="M240 210 L80 340" />
            <path pathLength="1" className="about-draw-line" d="M240 210 L400 340" />
            <circle cx="240" cy="210" r="62" fill="rgba(217,46,50,0.12)" stroke="#D92E32" />
            <text x="240" y="216" className="dg-core">Your device</text>
            {[[80, 80, 'Local runtime', 36], [400, 80, 'Player', 36], [80, 340, 'Timeline', 400], [400, 340, 'Controls', 400]].map(([x, y, label, ly]) => (
              <g key={label}>
                <circle cx={x} cy={y} r="26" fill="#111013" stroke="rgba(242,240,235,0.5)" />
                <circle cx={x} cy={y} r="6" fill="#D92E32" stroke="none" />
                <text x={x} y={ly} className="dg-label">{label}</text>
              </g>
            ))}
          </svg>
          <p className="caption">Conceptual diagram, not an application screenshot.</p>
        </div>
      </div>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="section">
      <div className="container">
        <p className="eyebrow reveal">02 — How it works</p>
        <ol className="steps">
          {STEPS.map(s => (
            <li key={s.n} className="step reveal">
              <span className="step-n">{s.n}</span>
              <div>
                <span className="ico-wrap"><Icon name={s.icon} /></span>
                <h3 className="step-t">{s.t}</h3>
                <p className="body">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Features() {
  return (
    <section className="section" id="features">
      <div className="container features-grid">
        <div className="features-head">
          <p className="eyebrow reveal">03 — Features</p>
          <h2 className="h2 reveal">Built to<br />stay local.</h2>
          <div className="player reveal" role="img" aria-label="Conceptual player illustration, not an application screenshot">
            <div className="player-screen"><span className="player-tag">Conceptual illustration</span></div>
            <div className="player-preview"><div className="preview-card" /><span>00:42:17</span></div>
            <div className="player-track"><div className="player-fill" /><div className="player-dot" /></div>
            <div className="player-controls"><span>◀◀</span><span>▶</span><span>▶▶</span><span className="grow" /><span>00:00 / 01:58:04</span></div>
          </div>
        </div>
        <ul className="feature-list">
          {FEATURES.map(f => (
            <li key={f.t} className="feature reveal">
              <span className="feature-ico"><Icon name={f.icon} /></span>
              <div>
                <h3 className="feature-t">{f.t}</h3>
                <p className="body">{f.d}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function StatCard({ src, alt, label, wide }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`stat-card ${wide ? 'wide' : ''} ${failed ? 'failed' : ''}`}>
      <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />
      <span className="stat-fallback">{label} is unavailable right now. <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">View on GitHub</a></span>
    </div>
  )
}

function Dev() {
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])

  useEffect(() => {
    const ac = new AbortController()
    fetch(`https://api.github.com/users/${GH_USER}`, { signal: ac.signal })
      .then(r => (r.ok ? r.json() : null)).then(setUser).catch(() => {})
    fetch(`https://api.github.com/users/${GH_USER}/repos?sort=updated&per_page=6`, { signal: ac.signal })
      .then(r => (r.ok ? r.json() : [])).then(d => setRepos(Array.isArray(d) ? d : [])).catch(() => {})
    return () => ac.abort()
  }, [])

  const fmt = n => (n == null ? '—' : n.toLocaleString())

  return (
    <section className="section" id="dev">
      <div className="container">
        <p className="eyebrow reveal">04 — Developer</p>
        <div className="dev-head reveal">
          <img className="avatar" src={`https://github.com/${GH_USER}.png`} alt="Krish's GitHub avatar" />
          <div>
            <h2 className="dev-name">Krish</h2>
            <p className="dev-handle">@{GH_USER}</p>
            <p className="dev-bio">Frontend developer and UI architect building animation-heavy, production-ready interfaces with React, Next.js, TypeScript, Three.js and GSAP.</p>
            <div className="dev-links">
              <a className="btn-primary" href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">GitHub profile</a>
              <a className="btn-ghost" href={GITHUB_URL} target="_blank" rel="noopener noreferrer">WatchFam repository</a>
            </div>
          </div>
        </div>
        <div className="dev-counts reveal">
          <div className="count"><strong>{fmt(user?.public_repos)}</strong><span>Public repos</span></div>
          <div className="count"><strong>{fmt(user?.followers)}</strong><span>Followers</span></div>
          <div className="count"><strong>{fmt(user?.following)}</strong><span>Following</span></div>
          <div className="count"><strong>{fmt(user?.public_gists)}</strong><span>Public gists</span></div>
        </div>
        <div className="dev-stats reveal">
          <StatCard wide src={`https://github-readme-stats.vercel.app/api?username=${GH_USER}&show_icons=true&theme=transparent&hide_border=true`} alt="GitHub stats for Krish" label="GitHub stats" />
          <StatCard src={`https://github-readme-streak-stats.herokuapp.com/?user=${GH_USER}&theme=transparent&hide_border=true`} alt="GitHub contribution streak for Krish" label="Streak stats" />
          <StatCard src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${GH_USER}&layout=compact&theme=transparent&hide_border=true`} alt="Top languages used by Krish on GitHub" label="Top languages" />
        </div>
        {repos.length > 0 && (
          <>
            <h3 className="repo-title reveal">Recent repositories</h3>
            <div className="repo-grid">
              {repos.map(r => (
                <a key={r.id} className="repo reveal" href={r.html_url} target="_blank" rel="noopener noreferrer">
                  <h4>{r.name}</h4>
                  <p>{r.description || 'No description provided.'}</p>
                  <div className="repo-meta">
                    {r.language && <span>{r.language}</span>}
                    <span>★ {r.stargazers_count}</span>
                    <span>⑂ {r.forks_count}</span>
                  </div>
                </a>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

const PLATFORMS = {
  windows: {
    label: 'Windows',
    url: WINDOWS_URL,
    file: '.exe installer',
    requirement: 'Windows 10 / Windows 11',
    note: 'The installer opens in a new tab on MEGA. If MEGA asks you to wait or sign in, follow its prompts.'
  },
  android: {
    label: 'Android',
    url: ANDROID_APK_URL,
    file: '.apk installer',
    requirement: 'Compatible Android devices',
    note: 'The APK opens in a new tab. Review any security warning on your device before installing.'
  }
}

function Download() {
  const [active, setActive] = useState(null)
  const modal = active ? PLATFORMS[active] : null

  useEffect(() => {
    if (!modal) return
    const onKey = e => { if (e.key === 'Escape') setActive(null) }
    window.addEventListener('keydown', onKey)
    gsap.from('.modal', { y: 30, autoAlpha: 0, duration: 0.5, ease: 'power3.out' })
    return () => window.removeEventListener('keydown', onKey)
  }, [modal])

  return (
    <section className="section download" id="download">
      <div className="container">
        <p className="eyebrow reveal">05 — Download</p>
        <h2 className="download-title">
          <span className="dl-mask"><span className="dl-line">YOUR DESKTOP.</span></span>
          <span className="dl-mask"><span className="dl-line">YOUR MEDIA.</span></span>
          <span className="dl-mask"><span className="dl-line red">YOUR WATCHFAM.</span></span>
        </h2>
        <div className="download-row reveal">
          <p className="body-lg">Ready to bring WatchFam to your Windows PC or Android phone?</p>
        </div>
        <div className="platform-grid">
          {Object.entries(PLATFORMS).map(([key, p]) => {
            const ready = Boolean(p.url)
            return (
              <article className="platform-card reveal" key={key}>
                <span className="platform-ico"><Icon name={key} /></span>
                <h3 className="platform-t">{p.label}</h3>
                <ul className="platform-meta">
                  <li>{p.file}</li>
                  <li>{p.requirement}</li>
                </ul>
                <button className="btn-primary platform-btn" disabled={!ready} onClick={() => setActive(key)}>
                  {ready ? `Download for ${p.label}` : 'Coming soon'}
                </button>
              </article>
            )
          })}
        </div>
        <details className="android-steps reveal">
          <summary>Install on Android</summary>
          <ol>
            <li>Download the APK.</li>
            <li>If your device displays a security warning, scan the APK and review the security results before installing.</li>
            <li>Install the application.</li>
            <li>Open WatchFam and enjoy.</li>
          </ol>
        </details>
        <p className="compat reveal">WINDOWS 10 / 11 — .EXE INSTALLER · ANDROID — .APK INSTALLER</p>
      </div>
      {modal && (
        <div className="modal-bg" onClick={() => setActive(null)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="dl-modal-title" onClick={e => e.stopPropagation()}>
            <p className="eyebrow">Installer</p>
            <h3 id="dl-modal-title">WatchFam for {modal.label}</h3>
            <ul>
              <li>{modal.requirement}</li>
              <li>{modal.file}</li>
            </ul>
            <p>{modal.note}</p>
            <div className="modal-actions">
              <button className="btn-ghost" onClick={() => setActive(null)}>Cancel</button>
              <a className="btn-primary" href={modal.url} target="_blank" rel="noopener noreferrer" onClick={() => setActive(null)}>Continue to download</a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span className="footer-word">WATCHFAM</span>
        <div className="footer-row">
          <span>Windows desktop application</span>
          <a href="#download">Download</a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer">Developer</a>
          <span>© {new Date().getFullYear()} WatchFam</span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const onLoaded = useRef(() => setLoaded(true)).current
  const lenisRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.25,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4
    })
    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = time => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    const onClick = e => {
      const link = e.target.closest('a[href^="#"]')
      if (!link) return
      const id = link.getAttribute('href')
      const el = id.length > 1 ? document.querySelector(id) : document.body
      if (!el) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: 0, duration: 1.4 })
    }
    document.addEventListener('click', onClick)
    return () => {
      gsap.ticker.remove(tick)
      document.removeEventListener('click', onClick)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current
    if (!lenis) return
    if (loaded) lenis.start()
    else lenis.stop()
  }, [loaded])

  useEffect(() => {
    document.body.style.overflow = loaded ? '' : 'hidden'
  }, [loaded])

  useEffect(() => {
    if (!loaded) return
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-top span', { y: -12, autoAlpha: 0, stagger: 0.1, duration: 0.8 })
        .fromTo('.orbit path', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut', stagger: 0.25 }, 0)
        .from('.capsule', { autoAlpha: 0, duration: 1.4, ease: 'power2.out' }, 0.2)
        .from('.particle', { autoAlpha: 0, stagger: 0.05, duration: 1 }, 0.4)
        .from('.hero-lede, .cta-row > *, .hero-meta li', { y: 24, autoAlpha: 0, stagger: 0.08, duration: 0.9 }, 0.8)

      gsap.to('.hero-title', {
        yPercent: -18, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      })

      gsap.to('.orbit', {
        rotate: 40, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      })

      gsap.utils.toArray('.reveal').forEach(el => {
        gsap.from(el, {
          y: 50, autoAlpha: 0, duration: 1.1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true }
        })
      })

      gsap.utils.toArray('.statement').forEach(el => {
        gsap.from(el.querySelectorAll('.w'), {
          yPercent: 110, stagger: 0.07, duration: 1, ease: 'power4.out',
          scrollTrigger: { trigger: el, start: 'top 80%', once: true }
        })
      })

      gsap.fromTo('.about-draw-line', { strokeDashoffset: 1 }, {
        strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut', stagger: 0.2,
        scrollTrigger: { trigger: '.about-visual', start: 'top 80%', once: true }
      })

      gsap.utils.toArray('.ico').forEach(svg => {
        gsap.fromTo(svg.querySelectorAll('path'), { strokeDashoffset: 1 }, {
          strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut', stagger: 0.2,
          scrollTrigger: { trigger: svg, start: 'top 88%', once: true }
        })
      })

      gsap.from('.dl-line', {
        yPercent: 105, stagger: 0.12, duration: 1.1, ease: 'power4.out',
        scrollTrigger: { trigger: '.download-title', start: 'top 80%', once: true }
      })

      gsap.to('.player', {
        y: -40, ease: 'none',
        scrollTrigger: { trigger: '.features-grid', start: 'top bottom', end: 'bottom top', scrub: true }
      })

      gsap.to('.marquee-track', { xPercent: -50, duration: 30, ease: 'none', repeat: -1 })

      gsap.to('.footer-word', {
        xPercent: -15, ease: 'none',
        scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: true }
      })
    })

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh)
      mm.revert()
    }
  }, [loaded])

  return (
    <>
      {!loaded && <Loader onDone={onLoaded} />}
      <Cursor />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <About />
        <HowItWorks />
        <Features />
        <Dev />
        <Download />
      </main>
      <Footer />
    </>
  )
}

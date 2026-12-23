import React, { useEffect, useRef, useState } from 'react'
import {
  ArrowDown, ArrowUp, ArrowUpRight, BrainCircuit, Check, ChevronDown, CodeXml, Copy,
  Database, FileText, Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Minus,
  Pause, Play, Plus, Server, UserRound, X,
} from 'lucide-react'
import { github, linkedin, email, jobs, skills } from './profile.js'
import NightSky from './NightSky.jsx'
import Projects from './Projects.jsx'
import portrait from '../photo.jpg'

const sections = ['Home', 'About', 'Experience', 'Projects', 'Skills']
const socialLinks = [
  ['GitHub', github, Github],
  ['LinkedIn', linkedin, Linkedin],
  ['Email', 'mailto:' + email, Mail],
]

function SocialLinks() {
  return (
    <div className="socials">
      {socialLinks.map(([name, href, Icon]) => (
        <a key={name} href={href} aria-label={name} title={name}
          target={name === 'Email' ? undefined : '_blank'} rel="noopener noreferrer">
          <Icon size={22} strokeWidth={1.8} />
        </a>
      ))}
    </div>
  )
}

function Header() {
  const [active, setActive] = useState('home')
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  useEffect(() => {
    const targets = [...document.querySelectorAll('main > section, footer')]
    function update() {
      setScrolled(window.scrollY > 24)
      const marker = window.innerHeight * 0.34
      const current = targets.filter(el => el.getBoundingClientRect().top <= marker).at(-1)
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      setActive(atEnd ? 'contact' : current?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function close() { setOpen(false) }

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}
      onKeyDown={event => {
        if (event.key === 'Escape' && open) {
          close()
          toggle.current.focus()
        }
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close() }}>
      <div className="wrap bar">
        <a href="#home" className="brand" aria-label="Vamsi Krishna, home" onClick={close}>
          <img src="/vk.svg" alt="" width="64" height="38" />
        </a>
        <button className="menu-toggle" type="button" ref={toggle} onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'} aria-controls="navigation" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main">
          {sections.map(label => {
            const id = label.toLowerCase()
            return <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}
              onClick={close}>{label}</a>
          })}
        </nav>
        <a href="#contact" className="talk" onClick={close}>Let’s talk <ArrowUpRight size={18} /></a>
      </div>
      {open && <div className="menu-backdrop" aria-hidden="true" onClick={close} />}
    </header>
  )
}

function Hero({ paused, toggleMotion }) {
  return (
    <section className="hero" id="home" aria-labelledby="intro">
      <NightSky paused={paused} />
      <div className="wrap hero-layout">
        <div className="intro">
          <p className="eyebrow enter">Hello, I’m</p>
          <h1 className="enter" id="intro">Vamsi Krishna<span>.</span></h1>
          <p className="role enter">AI/ML Engineer</p>
          <p className="lead enter">
            I build AI systems that help teams search and understand private documents, even without an internet connection.
          </p>
          <div className="actions enter">
            <a className="button primary" href="#projects">View projects <ArrowDown size={19} /></a>
            <a className="button secondary" href="#about"><UserRound size={18} /> About me</a>
          </div>
          <div className="intro-links enter">
            <SocialLinks />
            <span className="location"><MapPin size={17} /> Andhra Pradesh, India</span>
          </div>
        </div>
        <div className="hero-bottom">
          <a href="#about" className="explore">
            <span>Scroll to explore</span>
            <ChevronDown strokeWidth={1.6} size={19} />
          </a>
          <button className="motion" type="button" onClick={toggleMotion}
            aria-label={paused ? 'Play animations' : 'Pause animations'}
            title={paused ? 'Play animations' : 'Pause animations'}>
            {paused ? <Play size={15} /> : <Pause size={15} />}
          </button>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <section className="section wrap about" id="about">
      <div className="bio reveal">
        <div className="portrait">
          <img src={portrait} alt="Narala Vamsi Krishna" width="600" height="600" loading="lazy" />
        </div>
        <div>
          <p className="eyebrow">About me</p>
          <h2>Narala Vamsi Krishna<span>.</span></h2>
          <p>I’m an AI/ML engineer at <strong>Meridian DataLabs</strong> in India. I work with large language models, retrieval-augmented generation (RAG), and computer vision.</p>
          <p>On my current project, DYSL-SM, I follow a document from the moment someone uploads it to the moment they get an answer. That means reading scanned tables, finding the right passages, and serving models on local GPUs.</p>
          <a className="text-link" href="#experience">My experience <ArrowDown size={17} /></a>
        </div>
      </div>
      <div className="education reveal">
        <h3><GraduationCap size={23} /> Education</h3>
        <div>
          <p className="date">2024 – 2026</p>
          <h4>M.Tech, Computer Science (AI & ML)</h4>
          <p>University College of Engineering, JNTUK Kakinada</p>
          <p>CGPA 8.4</p>
        </div>
        <div>
          <p className="date">2020 – 2024</p>
          <h4>B.Tech, Computer Science</h4>
          <p>GMR Institute of Technology, Razam</p>
          <p>CGPA 8.83</p>
        </div>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section className="section wrap split" id="experience">
      <div className="section-heading reveal">
        <p className="eyebrow">Career</p>
        <h2>Experience<span>.</span></h2>
      </div>
      <div className="jobs reveal">
        {jobs.map((job, i) => (
          <details key={job.dates} open={i === 0}>
            <summary>
              <span className="date">{job.dates}</span>
              <span className="job-title">{job.title}</span>
              <span className="company">{job.company}</span>
              <span className="expand-icon"><Plus size={19} /><Minus size={19} /></span>
            </summary>
            <ul>{job.details.map(line => <li key={line}>{line}</li>)}</ul>
          </details>
        ))}
      </div>
    </section>
  )
}

const skillIcons = [BrainCircuit, FileText, CodeXml, Database, Server]
function Skills() {
  return (
    <section className="section wrap split" id="skills">
      <div className="section-heading reveal">
        <p className="eyebrow">Toolkit</p>
        <h2>Skills<span>.</span></h2>
      </div>
      <div className="skills">
        {skills.map(([label, text], index) => {
          const Icon = skillIcons[index]
          return (
            <div className="skill reveal" key={label}>
              <Icon size={24} strokeWidth={1.6} />
              <div><h3>{label}</h3><p>{text}</p></div>
            </div>
          )
        })}
        <p className="achievements">CodeChef 2-star · 500+ problems solved · 40+ contests<br />NPTEL certification in Python for Data Science (Elite)</p>
      </div>
    </section>
  )
}

function Contact() {
  const [status, setStatus] = useState('')
  const [year, setYear] = useState(2026)
  const timer = useRef()
  useEffect(() => {
    setYear(new Date().getFullYear())
    return () => clearTimeout(timer.current)
  }, [])
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email)
      setStatus('Copied!')
    } catch {
      setStatus('Select the address to copy it manually.')
    }
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setStatus(''), 2800)
  }
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="contact reveal">
          <p className="eyebrow">Get in touch</p>
          <h2>Let’s talk<span>.</span></h2>
          <div className="email-row">
            <a href={'mailto:' + email}>{email} <ArrowUpRight /></a>
            <button aria-label="Copy email address" title="Copy email address" onClick={copyEmail}>
              {status === 'Copied!' ? <Check size={18} /> : <Copy size={18} />}
            </button>
            <small role="status">{status}</small>
          </div>
        </div>
        <div className="credits">
          <p>© {year} Narala Vamsi Krishna</p>
          <SocialLinks />
          <a className="text-link" href="#home">Back to top <ArrowUp size={16} /></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    const setting = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setPaused(setting.matches)
    sync()
    setting.addEventListener('change', sync)
    return () => setting.removeEventListener('change', sync)
  }, [])
  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle('paused', paused)
    if (paused || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('appeared')
          observer.unobserve(entry.target)
        }
      }
    }, { threshold: 0.05 })
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [paused])

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero paused={paused} toggleMotion={() => setPaused(value => !value)} />
        <About />
        <Experience />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  )
}

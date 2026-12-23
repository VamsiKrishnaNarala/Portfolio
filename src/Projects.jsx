import React, { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Github, X } from 'lucide-react'
import { projects, github } from './profile.js'

const repeat = (length, draw) => Array.from({ length }, (_, i) => draw(i))

function Diagram({ art }) {
  switch (art) {
    case 'layers':
      return (
        <g transform="translate(180 104) scale(.83)">
          {repeat(4, i => (
            <g key={i} transform={`translate(0 ${60 - 37 * i}) scale(1 .5) rotate(45)`}>
              <rect x="-89" y="-89" width="178" height="178" rx="10" fill="#071834" strokeWidth="2" />
              <rect x="-77" y="-77" width="154" height="154" rx="4" fill="currentColor" fillOpacity=".08" opacity=".55" />
              {repeat(7, n => <path key={n} d={`M-53 ${-46 + n * 15}h${n === 6 ? 60 : 106}`} opacity=".7" strokeWidth="2" />)}
            </g>
          ))}
        </g>
      )
    case 'orbit':
      return (
        <g transform="translate(180 110) rotate(-24)">
          {repeat(24, i => <ellipse key={i} rx="53" ry="88" transform={`rotate(${i * 7.5})`} />)}
          <ellipse rx="142" ry="36" strokeOpacity=".6" />
          <circle cx="116" cy="21" r="4" fill="white" />
        </g>
      )
    case 'radar':
      return (
        <g transform="translate(180 110) scale(.87)">
          {repeat(7, i => <circle key={i} r={16 * (i + 1)} strokeOpacity={1 - i * .11} strokeDasharray={i % 2 ? '1 4' : undefined} />)}
          <path d="M-140 0H140M0-110V110" strokeOpacity=".55" />
          <path d="M0 0L-17 -94A96 96 0 0 1 81 -51Z" fill="currentColor" fillOpacity=".16" />
          <path d="M0 0L81 -51" strokeWidth="2.4" stroke="white" />
          {[[0,0],[44,-41],[-66,34],[71,39],[-35,-23]].map(([x,y]) =>
            <circle key={x} cx={x} cy={y} r="4" fill="white" />)}
        </g>
      )
    case 'search':
      return (
        <g transform="translate(180 110) skewY(-9)">
          {repeat(4, i => (
            <g key={i} transform={`translate(${-65 + 32 * i} ${-16 + 9 * i})`}>
              <rect x="-56" y="-74" width="112" height="148" rx="9" fill="#081b30" />
              {repeat(9, n => <path key={n} d={`M-38 ${-52 + n * 13}h${n % 4 === 0 ? 41 : 76}`} strokeWidth={n === 0 ? 4 : 1} />)}
            </g>
          ))}
          <circle cx="50" cy="10" r="38" stroke="white" strokeWidth="3" fill="currentColor" fillOpacity=".2" />
          <path d="M78 36l32 36" strokeWidth="7" />
        </g>
      )
    default:
      return (
        <g transform="translate(180 110) scale(.90)">
          {repeat(35, i => (
            <path key={i} opacity={.45 + (i % 5) / 10}
              d={`M-180 0 Q-110 ${i * 4 - 110} -50 0 T40 0 T180 0`}
              transform={`rotate(${i - 17}) scale(1 1.24)`} />
          ))}
        </g>
      )
  }
}

function Artwork({ project }) {
  return (
    <div className="artwork" aria-hidden="true" style={{ color: project.color }}>
      <svg viewBox="0 0 360 220" fill="none" stroke="currentColor">
        <Diagram art={project.art} />
      </svg>
    </div>
  )
}

function ProjectDetails({ project, onClose }) {
  const dialog = useRef(null)
  useEffect(() => {
    const element = dialog.current
    element.showModal()
    return () => element.close()
  }, [])
  return (
    <dialog ref={dialog} aria-labelledby="project-name" onClose={onClose}
      onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
      <div className="details-content" style={{ '--tint': project.color }}>
        <button className="close" aria-label="Close project" onClick={() => dialog.current.close()}><X size={20} /></button>
        <p className="category">{project.category}</p>
        <h2 id="project-name">{project.name}</h2>
        <h3>{project.question}</h3>
        {project.approach.map(line => <p key={line}>{line}</p>)}
        <ul className="tags">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
      </div>
    </dialog>
  )
}

function RecentCode() {
  const [repos, setRepos] = useState([])
  useEffect(() => {
    if (window.location.protocol === 'file:' || !('IntersectionObserver' in window)) return
    const controller = new AbortController()
    // The profile link is always available, including when GitHub rate limits requests.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      fetch('https://api.github.com/users/VamsiKrishnaNarala/repos?sort=pushed&per_page=30', { signal: controller.signal })
        .then(response => response.ok ? response.json() : [])
        .then(items => setRepos(items.filter(item => !item.fork && !item.archived &&
          !['vamsikrishnanarala', 'portfolio'].includes(item.name.toLowerCase())).slice(0, 3)))
        .catch(() => {})
    }, { rootMargin: '500px' })
    observer.observe(document.getElementById('code'))
    return () => { controller.abort(); observer.disconnect() }
  }, [])
  return (
    <div id="code" className="code">
      <div className="code-header">
        <h3><Github size={23} /> {repos.length ? 'Recent code' : 'GitHub'}</h3>
        <a className="text-link" href={github + '?tab=repositories'} target="_blank" rel="noopener noreferrer">
          All repositories <ArrowUpRight size={17} />
        </a>
      </div>
      {repos.map(repo => (
        <a key={repo.id} className="repository" href={repo.html_url} target="_blank" rel="noopener noreferrer">
          <strong>{repo.name}</strong><span>{repo.language}</span><ArrowUpRight size={18} />
        </a>
      ))}
    </div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  return (
    <section className="section wrap" id="projects">
      <div className="section-heading reveal">
        <p className="eyebrow">Selected work</p>
        <h2>Projects<span>.</span></h2>
      </div>
      <div className="project-grid">
        {projects.map(project => (
          <article key={project.name} style={{ '--tint': project.color }} className="project reveal">
            <Artwork project={project} />
            <div className="project-info">
              <p className="category">{project.category}</p>
              <h3>
                <button aria-haspopup="dialog" onClick={() => setSelected(project)}>
                  {project.name} <ArrowUpRight size={23} />
                </button>
              </h3>
              <p>{project.summary}</p>
              <ul className="tags">{project.stack.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
      <RecentCode />
    </section>
  )
}

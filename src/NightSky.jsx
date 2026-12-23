import React, { useEffect, useRef } from 'react'

// Stable coordinates keep the pre-rendered sky and the first client frame identical.
function makeStars() {
  let seed = 71
  function random() {
    seed = (seed * 16807) % 2147483647
    return seed / 2147483647
  }
  return Array.from({ length: 60 }, () => ({
    left: (random() * 100).toFixed(2) + '%',
    top: (random() * 65).toFixed(2) + '%',
    animationDuration: (3 + random() * 4).toFixed(1) + 's',
    animationDelay: (-random() * 7).toFixed(1) + 's',
  }))
}

const stars = makeStars()

export default function NightSky({ paused }) {
  const scene = useRef(null)
  useEffect(() => {
    const layer = scene.current
    const hero = layer.parentElement
    const finePointer = window.matchMedia('(pointer: fine)')
    if (paused || !finePointer.matches) return
    function move(event) {
      const x = event.clientX / window.innerWidth - 0.5
      const y = event.clientY / window.innerHeight - 0.5
      layer.style.setProperty('--pan-x', -x * 16 + 'px')
      layer.style.setProperty('--pan-y', -y * 12 + 'px')
    }
    function reset() {
      layer.style.removeProperty('--pan-x')
      layer.style.removeProperty('--pan-y')
    }
    hero.addEventListener('pointermove', move)
    hero.addEventListener('pointerleave', reset)
    return () => {
      hero.removeEventListener('pointermove', move)
      hero.removeEventListener('pointerleave', reset)
      reset()
    }
  }, [paused])

  return (
    <div className="night-sky" ref={scene} aria-hidden="true">
      <div className="mountains" />
      <div className="starlight">
        {stars.map((style, i) => <i key={i} style={style} />)}
        <span className="meteor" />
        <span className="meteor second" />
      </div>
    </div>
  )
}

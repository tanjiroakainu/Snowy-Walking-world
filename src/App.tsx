import { useRef, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { GrassWorldScene, type WalkKeysRef } from './scene/GrassWorldScene'

const COMMS_LINKS = [
  { label: 'Facebook (PM for comms)', url: 'https://www.facebook.com/profile.php?id=61577387592988' },
  { label: 'facebook.com/asunezoe100', url: 'https://www.facebook.com/asunezoe100' },
  { label: 'facebook.com/jangao2000', url: 'https://www.facebook.com/jangao2000' },
]

const PORTFOLIO_LINKS = [
  { label: 'Dev Portfolio', url: 'https://dev-ram-portfolio.vercel.app/' },
  { label: 'Raminder Services', url: 'https://raminder-services.vercel.app/about' },
  { label: 'Raminder Jangao', url: 'https://raminderjangao.vercel.app' },
  { label: 'Portfolio (Vercel)', url: 'https://portfolio-ram-jet.vercel.app/' },
  { label: 'Vue Dev Ram', url: 'https://vue-dev-ram.vercel.app/customer' },
]

const PROJECT_LINKS = [
  { label: 'Employee Farm Management', url: 'https://employee-farm-management-3-3.vercel.app/' },
  { label: 'Hospital Management System', url: 'https://hospital-management-system-4-4.vercel.app/' },
  { label: 'Bus Reservation', url: 'https://bus-reservation-dusky.vercel.app/' },
  { label: 'Facility Reservation', url: 'https://facility-reservation-system-beta.vercel.app/client' },
  { label: 'Teeth Layout System', url: 'https://teeth-layout-system.vercel.app/' },
  { label: 'Parking Area Mapping', url: 'https://parking-area-mapping.vercel.app/' },
  { label: 'Lot Visualization', url: 'https://lot-visualization-customize-abqw.vercel.app/' },
  { label: 'Quiz System', url: 'https://quiz-system-lovat.vercel.app/home' },
  { label: 'Class System', url: 'https://class-system-xi.vercel.app/' },
  { label: 'Books', url: 'https://books-three-nu.vercel.app/' },
  { label: 'Voting System', url: 'https://voting-system123.vercel.app/home' },
  { label: 'Fire Incident System', url: 'https://fire-incident-system-7gkj.vercel.app/' },
  { label: 'Crime System', url: 'https://crimesystem123.vercel.app/' },
  { label: 'Tales Web', url: 'https://tales-web-wpjg.vercel.app/' },
  { label: 'Galaxy Nutrition System', url: 'https://galaxy-nutrition-system.vercel.app/' },
  { label: '3D Simulation', url: 'https://3-d-simulation-iota.vercel.app/' },
  { label: '3D Demo', url: 'https://3-dasdasdasd.vercel.app/' },
  { label: 'React House', url: 'https://react-house-weld.vercel.app/' },
  { label: 'AI Charts Assistant', url: 'https://ai-charts-assistant.vercel.app/' },
  { label: 'Portfolio 123', url: 'https://portfolio123-pink.vercel.app/' },
  { label: 'System AI Guide', url: 'https://system-ai-guide.vercel.app/home' },
  { label: 'AI System', url: 'https://ai-system123.vercel.app/' },
  { label: 'Lab Test System', url: 'https://labtestsystem.vercel.app/' },
  { label: '8 Roles Base System', url: 'https://8-roles-base-system.vercel.app/' },
  { label: 'Enter the Blood Harvest', url: 'https://enter-the-blood-harvest.vercel.app/' },
  { label: 'Cultural Map Journey', url: 'https://cultural-map-journeyv1.vercel.app/' },
  { label: 'Scaling', url: 'https://scaling23456.vercel.app/' },
]

function App() {
  const [commsOpen, setCommsOpen] = useState(false)
  const walkKeysRef = useRef<WalkKeysRef>({
    forward: false,
    back: false,
    left: false,
    right: false,
  })

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          walkKeysRef.current.forward = true
          e.preventDefault()
          break
        case 'KeyS':
        case 'ArrowDown':
          walkKeysRef.current.back = true
          e.preventDefault()
          break
        case 'KeyA':
        case 'ArrowLeft':
          walkKeysRef.current.left = true
          e.preventDefault()
          break
        case 'KeyD':
        case 'ArrowRight':
          walkKeysRef.current.right = true
          e.preventDefault()
          break
      }
    }
    const onKeyUp = (e: KeyboardEvent) => {
      switch (e.code) {
        case 'KeyW':
        case 'ArrowUp':
          walkKeysRef.current.forward = false
          break
        case 'KeyS':
        case 'ArrowDown':
          walkKeysRef.current.back = false
          break
        case 'KeyA':
        case 'ArrowLeft':
          walkKeysRef.current.left = false
          break
        case 'KeyD':
        case 'ArrowRight':
          walkKeysRef.current.right = false
          break
      }
    }
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [])

  const setWalk = (dir: keyof WalkKeysRef, value: boolean) => () => {
    walkKeysRef.current[dir] = value
  }

  return (
    <div
      className="app-root"
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        background: '#c8d4e0',
      }}
    >
      <button
        type="button"
        className="safe-area-top"
        onClick={() => setCommsOpen((o) => !o)}
        style={{
          position: 'absolute',
          top: 12,
          right: 12,
          left: 12,
          maxWidth: 320,
          marginLeft: 'auto',
          zIndex: 10,
          padding: 'clamp(10px, 2.5vmin, 14px) clamp(14px, 3vmin, 18px)',
          borderRadius: 8,
          border: '1px solid rgba(0,0,0,0.2)',
          background: 'rgba(255,255,255,0.9)',
          color: '#1a1a1a',
          fontSize: 'clamp(12px, 2.5vmin, 14px)',
          cursor: 'pointer',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          minHeight: 44,
        }}
      >
        💻 Developer / Comms 2026
      </button>

      {commsOpen && (
        <div
          className="comms-backdrop"
          role="dialog"
          aria-labelledby="comms-panel-title"
          onClick={(e) => e.target === e.currentTarget && setCommsOpen(false)}
        >
          <div className="comms-panel" onClick={(e) => e.stopPropagation()}>
            <header className="comms-panel-header" id="comms-panel-title">
              <span aria-hidden>💻</span>
              Developer / Comms 2026
            </header>
            <div className="comms-panel-body">
              <section>
                <p style={{ margin: '0 0 0.5em' }}>
                  <strong>Raminder Jangao</strong> — Kindly PM this account for comms (2026).
                </p>
                <p style={{ margin: 0, opacity: 0.9 }}>
                  2026 Comms · Always open for Development. Accepting Commission. Kindly wait for my response.
                </p>
              </section>

              <section>
                <h3>PM for comms</h3>
                <ul className="comms-panel-links">
                  {COMMS_LINKS.map((link, i) => (
                    <li key={`c-${i}`}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>Portfolios &amp; services</h3>
                <ul className="comms-panel-links">
                  {PORTFOLIO_LINKS.map((link, i) => (
                    <li key={`p-${i}`}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>Projects &amp; demos</h3>
                <ul className="comms-panel-links">
                  {PROJECT_LINKS.map((link, i) => (
                    <li key={`d-${i}`}>
                      <a href={link.url} target="_blank" rel="noopener noreferrer">
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h3>Tech &amp; services</h3>
                <div className="comms-panel-services">
                  <p style={{ margin: 0, fontSize: '0.95em', opacity: 0.95, lineHeight: 1.5 }}>
                    💻 Windows &amp; MacOS · Docker, Python, PHP, Vue, React, Angular, React Native, Flutter, C#, Java/Kotlin/Swift · Firebase, MySQL, MongoDB · Tailwind, Bootstrap. From one-time builds to capstone — frontend, backend, APIs. 📩 Drop your price or project idea. 📌 Full transparency. 📁 Proof of legitimacy.
                  </p>
                </div>
              </section>
            </div>
            <footer className="comms-panel-footer">
              <button type="button" className="comms-close-btn" onClick={() => setCommsOpen(false)}>
                Close
              </button>
            </footer>
          </div>
        </div>
      )}

      <Canvas
        shadows
        camera={{ position: [0, 1.6, 8], fov: 58, near: 0.2, far: 100 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#b8c8d8']} />
        <fog attach="fog" args={['#d0dce8', 30, 75]} />
        <GrassWorldScene walkKeysRef={walkKeysRef} />
      </Canvas>

      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingBottom: 'max(env(safe-area-inset-bottom, 0px), clamp(12px, 3vmin, 20px))',
          paddingLeft: 'max(env(safe-area-inset-left, 0px), 8px)',
          paddingRight: 'max(env(safe-area-inset-right, 0px), 8px)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 'clamp(6px, 1.5vmin, 10px)',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            color: 'rgba(0,0,0,0.6)',
            fontSize: 'clamp(11px, 2.2vmin, 13px)',
          }}
        >
          WASD or arrows to walk · Drag to look around
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr 1fr',
            gridTemplateRows: 'auto auto auto',
            gap: 'clamp(4px, 1.5vmin, 8px)',
            pointerEvents: 'auto',
          }}
        >
          <div style={{ gridColumn: 2 }}>
            <WalkButton onPressIn={setWalk('forward', true)} onPressOut={setWalk('forward', false)}>
              ▲
            </WalkButton>
          </div>
          <div style={{ display: 'flex', gap: 6, gridColumn: '1 / -1', justifyContent: 'center' }}>
            <WalkButton onPressIn={setWalk('left', true)} onPressOut={setWalk('left', false)}>
              ◀
            </WalkButton>
            <WalkButton onPressIn={setWalk('back', true)} onPressOut={setWalk('back', false)}>
              ▼
            </WalkButton>
            <WalkButton onPressIn={setWalk('right', true)} onPressOut={setWalk('right', false)}>
              ▶
            </WalkButton>
          </div>
        </div>
      </div>
    </div>
  )
}

function WalkButton({
  children,
  onPressIn,
  onPressOut,
}: {
  children: React.ReactNode
  onPressIn: () => void
  onPressOut: () => void
}) {
  return (
    <button
      type="button"
      onMouseDown={onPressIn}
      onMouseUp={onPressOut}
      onMouseLeave={onPressOut}
      onTouchStart={(e) => {
        e.preventDefault()
        onPressIn()
      }}
      onTouchEnd={(e) => {
        e.preventDefault()
        onPressOut()
      }}
      onTouchCancel={onPressOut}
      style={{
        width: 'clamp(44px, 12vmin, 56px)',
        height: 'clamp(44px, 12vmin, 56px)',
        minWidth: 44,
        minHeight: 44,
        borderRadius: 12,
        border: '2px solid rgba(0,0,0,0.2)',
        background: 'rgba(255,255,255,0.85)',
        fontSize: 'clamp(18px, 5vmin, 22px)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        touchAction: 'none',
      }}
    >
      {children}
    </button>
  )
}

export default App

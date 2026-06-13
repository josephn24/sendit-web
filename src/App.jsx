import { Routes, Route, NavLink, useLocation } from 'react-router-dom'
import { useState, useRef, useCallback } from 'react'
import Home from './pages/Home'
import Map from './pages/Map'
import Trip from './pages/Trip'
import Profile from './pages/Profile'
import SpotDetail from './pages/SpotDetail'
import { AppProvider } from './context/AppContext'
import './App.css'

export function useAddToTripAnimation() {
  const [flyingCard, setFlyingCard] = useState(null)
  const tripNavRef = useRef(null)

  const triggerAnimation = useCallback((sourceRect, label) => {
    setFlyingCard({ sourceRect, label, id: Date.now() })
    setTimeout(() => setFlyingCard(null), 800)
  }, [])

  return { flyingCard, tripNavRef, triggerAnimation }
}

function FlyingCard({ flyingCard, tripNavRef }) {
  if (!flyingCard) return null

  const tripBtn = tripNavRef.current
  const tripRect = tripBtn?.getBoundingClientRect()
  const { sourceRect } = flyingCard

  if (!tripRect) return null

  const targetX = tripRect.left + tripRect.width / 2
  const targetY = tripRect.top + tripRect.height / 2

  return (
    <div
      key={flyingCard.id}
      style={{
        position: 'fixed',
        left: sourceRect.left,
        top: sourceRect.top,
        width: sourceRect.width,
        height: sourceRect.height,
        backgroundColor: '#1b4332',
        borderRadius: 10,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#95d5b2',
        fontSize: 12,
        fontWeight: 700,
        zIndex: 9999,
        pointerEvents: 'none',
        animation: `flyToTrip 0.7s cubic-bezier(0.4, 0, 0.2, 1) forwards`,
        '--target-x': `${targetX - sourceRect.left - sourceRect.width / 2}px`,
        '--target-y': `${targetY - sourceRect.top - sourceRect.height / 2}px`,
      }}
    >
      🗓️ Added!
    </div>
  )
}

export default function App() {
  const [flyingCard, setFlyingCard] = useState(null)
  const tripNavRef = useRef(null)

  const triggerAnimation = useCallback((sourceRect) => {
    setFlyingCard({ sourceRect, id: Date.now() })
    setTimeout(() => setFlyingCard(null), 800)
  }, [])

  return (
    <AppProvider triggerAnimation={triggerAnimation}>
      <style>{`
        @keyframes flyToTrip {
          0% {
            transform: translate(0, 0) scale(1);
            opacity: 1;
          }
          60% {
            opacity: 1;
          }
          100% {
            transform: translate(var(--target-x), var(--target-y)) scale(0.1);
            opacity: 0;
          }
        }
      `}</style>

      {flyingCard && <FlyingCard flyingCard={flyingCard} tripNavRef={tripNavRef} />}

      <div style={{
        minHeight: '100vh',
        backgroundColor: '#f5f5f0',
        fontFamily: "'Inter', 'Helvetica Neue', Arial, sans-serif",
        display: 'flex',
        flexDirection: 'column',
        backgroundImage: `url("data:image/svg+xml,%3Csvg%20width%3D%22300%22%20height%3D%22300%22%20viewBox%3D%220%200%20300%20300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%0A%20%20%3Cg%20transform%3D%22translate%2815%2C15%29%20scale%280.18%29%22%20fill%3D%22%23aaaaaa%22%20opacity%3D%220.5%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M60.644%2C251.367c33.504%2C0%2C60.667-27.162%2C60.667-60.666c0-21.343-11.049-40.076-27.708-50.892l10.509-19.5c1.361-2.529%2C3.364-2.432%2C4.476%2C0.218l25.423%2C60.555c-2.668%2C3.996-4.232%2C8.79-4.232%2C13.954c0%2C13.655%2C10.897%2C24.71%2C24.458%2C25.091l4.182%2C21.149h22.47c2.879%2C0%2C5.199-2.325%2C5.199-5.199c0-2.869-2.32-5.2-5.199-5.2h-13.924l-2.483-12.588c9.155-3.764%2C15.61-12.746%2C15.61-23.258c0-7.195-3.058-13.645-7.896-18.225c0.121-0.162%2C0.31-0.3%2C0.416-0.467l36.912-58.382c1.533-2.427%2C3.666-2.245%2C4.768%2C0.411l7.536%2C18.21c-19.773%2C9.998-33.362%2C30.452-33.362%2C54.121c0%2C33.499%2C27.167%2C60.666%2C60.672%2C60.666c33.504%2C0%2C60.661-27.162%2C60.661-60.666c0-33.505-27.157-60.667-60.661-60.667c-5.145%2C0-10.105%2C0.706-14.873%2C1.915l-9.283-32.875c-0.645-2.291-2.777-3.981-5.123-4.367c1.64-3.616%2C4.026-7.195%2C7.24-8.104c0.457-0.127%2C0.812-0.396%2C1.128-0.716c0.305%2C0.203%2C0.579%2C0.401%2C0.924%2C0.599l8.43%2C4.758v3.448c0%2C1.432%2C1.168%2C2.6%2C2.6%2C2.6h8.968c1.433%2C0%2C2.6-1.168%2C2.6-2.6V65.564c0-1.432-1.167-2.6-2.6-2.6h-8.968c-1.432%2C0-2.6%2C1.168-2.6%2C2.6v3.24l-8.155%2C3.422c-4.667%2C1.965-5.53%2C4.956-5.616%2C6.556c-0.051%2C0.808%2C0.076%2C1.965%2C0.716%2C3.25c-2.864%2C1.163-5.123%2C3.377-6.87%2C5.931l-2.986-9.643c1.27-0.563%2C2.275-1.092%2C2.783-1.381c2.503-1.407%2C3.397-4.565%2C2.001-7.069c-1.402-2.498-4.561-3.412-7.069-2.011c-3.148%2C1.742-7.413%2C3.026-8.338%2C2.798c-0.554-0.624-1.036-1.315-1.523-2.011c-3.026-4.235-6.773-8.19-15.102-8.353c-1.706-1.442-4.002-2.168-6.378-1.742l-24.702%2C4.433c-4.237%2C0.761-7.056%2C4.819-6.296%2C9.059c0.68%2C3.778%2C3.966%2C6.424%2C7.667%2C6.424c0.46%2C0%2C0.927-0.041%2C1.394-0.127l24.7-4.434c2.097-0.381%2C3.844-1.563%2C4.986-3.184c2.722%2C0.441%2C3.829%2C1.95%2C5.271%2C3.956c0.722%2C1.015%2C1.438%2C2.016%2C2.271%2C2.93c2.183%2C2.427%2C5.083%2C3.265%2C8.038%2C3.265c0.071%2C0%2C0.143-0.015%2C0.219-0.015l4.524%2C14.599l-92.143%2C8.927c-0.65%2C0.065-1.262%2C0.04-1.836-0.036l-9.65-18.646c9.188-4.184%2C18.128-2.153%2C15.851-15.478c0%2C0%2C0.432-4.768-14.736-3.899s-44.199-1.3-41.599%2C17.768c2.6%2C19.068%2C20.792%2C22.968%2C31.631%2C8.668c0.16-0.213%2C0.337-0.37%2C0.498-0.573l5.626%2C10.872c-2.303%2C1.437-4.674%2C3.91-5.692%2C6.129l-11.936%2C26.014c-7.487-3.311-15.75-5.174-24.458-5.174C27.162%2C130.029%2C0%2C157.186%2C0%2C190.696C-0.023%2C224.205%2C27.142%2C251.367%2C60.644%2C251.367z%20M227.473%2C150.199l13.173%2C31.798c-2.254%2C2.198-3.655%2C5.266-3.655%2C8.668c0%2C6.702%2C5.428%2C12.131%2C12.126%2C12.131c6.703%2C0%2C12.137-5.434%2C12.137-12.131c0-6.703-5.434-12.132-12.137-12.132c-0.563%2C0-1.117%2C0.092-1.66%2C0.168l-9.207-32.621c3.483-0.848%2C7.119-1.346%2C10.867-1.346c25.375%2C0%2C45.936%2C20.566%2C45.936%2C45.931s-20.561%2C45.93-45.936%2C45.93c-25.37%2C0-45.926-20.565-45.926-45.93C203.21%2C173.171%2C213.036%2C157.942%2C227.473%2C150.199z%20M126.5%2C116.694l68.91-4.52c2.874-0.183%2C3.936%2C1.62%2C2.377%2C4.037l-35.312%2C54.943c-2.399-0.756-4.895-1.279-7.541-1.279c-3.697%2C0-7.183%2C0.843-10.339%2C2.275l-21.261-50.323C122.217%2C119.182%2C123.641%2C116.887%2C126.5%2C116.694z%20M60.644%2C144.77c6.522%2C0%2C12.705%2C1.376%2C18.319%2C3.819l-14.112%2C30.767c-1.315-0.487-2.719-0.792-4.212-0.792c-6.703%2C0-12.131%2C5.434-12.131%2C12.132c0%2C6.702%2C5.428%2C12.131%2C12.131%2C12.131c6.703%2C0%2C12.131-5.434%2C12.131-12.131c0-2.813-0.992-5.368-2.595-7.419l16.412-30.468c12.063%2C8.277%2C19.982%2C22.15%2C19.982%2C37.887c0%2C25.364-20.558%2C45.93-45.93%2C45.93c-25.37%2C0-45.931-20.565-45.931-45.93C14.713%2C165.336%2C35.274%2C144.77%2C60.644%2C144.77z%22%2F%3E%0A%20%20%3C%2Fg%3E%0A%20%20%3Cg%20transform%3D%22translate%28165%2C10%29%20scale%280.055%29%22%20fill%3D%22%23aaaaaa%22%20opacity%3D%220.5%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M917.344%2C94.56c-2.6-10-12.899-16-22.899-13.4l-37.601%2C9.9c-10%2C2.6-16%2C12.9-13.399%2C22.9l15.5%2C59.1c0%2C0-106-33.4-126.601-38.1c9.9-14.7%2C15.5-32.5%2C14.7-51.7c-1.7-44.2-37.3-80.3-81.5-82.6c-49.7-2.6-90.9%2C36.9-90.9%2C86.1c0%2C9.9%2C1.7%2C19.5%2C4.801%2C28.3l-26.801-1.7c-18.6-1.2-37.199%2C1.8-54.399%2C8.7l-109.401%2C43.9c-9.7%2C3.9-14.399%2C14.9-10.5%2C24.6l14.3%2C35.7c3.9%2C9.7%2C14.9%2C14.4%2C24.601%2C10.5l79-31.7c24.8-10%2C51.8-13.3%2C78.399-9.7l75.5%2C10.2l35.801%2C227.1l-168.101%2C24.5c-31%2C4.5-57.4%2C25.4-68.9%2C54.599l-49.7%2C126.4c-58.101%2C9.1-110%2C27.7-151.5%2C54c-3.4%2C2.1-17.4-4-21.2-4.8c-8.4-1.8-16.8-3.3-25.3-4.3c-17-2.101-34.2-2.601-51.3-1.601c-34.2%2C2.101-68.1%2C10.3-99.4%2C24.3c-15.5%2C7-29.8%2C15.4-43.7%2C25.2c-1.9%2C1.3-3.7%2C2.7-5.5%2C4.101c-1%2C0.8-1.5%2C2.1-1.3%2C3.3c0.1%2C0.899%2C0.7%2C2%2C1.7%2C1.7c3-0.601%2C6.7-1.301%2C11-2.2c90.8-14.4%2C176%2C12.5%2C254.7%2C53.1c56.8%2C29.3%2C109.8%2C65.101%2C165.9%2C95.601c82%2C44.6%2C171.601%2C78.199%2C267.5%2C51.6c5.7-1.6%2C10.8-3%2C15.2-4.4c4.4-1.6%2C8.1-3.1%2C11.1-4.199l0.2-0.101c2-0.8%2C2.3-4.899%2C0.4-5.1h-0.2c-0.2%2C0-0.5-0.101-0.7-0.101c-2.8-0.399-6.1-0.899-9.899-1.399c-26-3.2-51.301-9.9-75.9-18.9c-19.5-7.2-38.6-15.899-57.3-25.6c-2.3-1.2-4.601-2.4-6.9-3.601c29%2C4.101%2C57.5%2C6.101%2C85.3%2C6.101c92.101%2C0%2C175-22%2C235.7-60.4c3-1.899%2C3.7-5.899%2C1.6-8.7c-32.6-43.5-80.5-82.699-139.199-113.399l-1.2-4.601c-1.8-7.3-1.3-14.699%2C1.3-21.5c1.3-3.3%2C3-6.399%2C5.2-9.199l8.1-10.4l25.2-32.2c44.3-56.5%2C63.8-128.3%2C54.8-199c-0.399%2C8.8-1.6%2C18-3.899%2C27.4c-10.9%2C44.399-43.9%2C78-82.301%2C100.5c-24.399%2C14.3-51.3%2C25-78.6%2C32.5c-4.5%2C10.3-29.9%2C75.3-30%2C75.699c-21-6.199-42.7-11.5-65.1-15.6c-28-5.1-55.7-8.3-82.801-9.5l29.7-75.6c56.101-6.601%2C113.2-10.7%2C168.8-20.8c51.101-9.301%2C106.9-41.301%2C126.601-91.4c20.8-52.8-0.4-113.5-11.4-166.7c-2.399-11.8-4.899-23.7-7.3-35.5l70.3%2C21.3c35.101%2C10.6%2C68.2-21.3%2C58.9-56.7L917.344%2C94.56z%22%2F%3E%0A%20%20%3C%2Fg%3E%0A%20%20%3Cg%20transform%3D%22translate%2810%2C160%29%20scale%280.19%29%22%20fill%3D%22%23aaaaaa%22%20opacity%3D%220.5%22%3E%0A%20%20%20%20%3Cpath%20d%3D%22M463.534%2C418.371L271.805%2C117.509l23.66-37.108l-22.497-14.328L256%2C92.703l-16.966-26.629l-22.498%2C14.328l23.644%2C37.108L48.466%2C418.371H0v27.556h512v-27.556H463.534z%20M287.94%2C418.371l-19.199-95.998l66.769%2C95.998H287.94z%20M354.85%2C418.371l-99.635-138.542l-1.21-5.452L188.21%2C418.371H80.091L256%2C142.323l175.909%2C276.047H354.85z%22%2F%3E%0A%20%20%3C%2Fg%3E%0A%3C%2Fsvg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '300px 300px',
      }}>
        <header style={{
          backgroundColor: '#fff',
          borderBottom: '1px solid #e8e8e2',
          padding: '0 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: 64,
          position: 'sticky',
          top: 0,
          zIndex: 100,
          boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: '#1b4332', letterSpacing: 6 }}>SEND IT</div>
            <div style={{ width: 1, height: 20, backgroundColor: '#e0e0e0' }} />
            <div style={{ fontSize: 11, color: '#999', letterSpacing: 2, fontWeight: 400 }}>explore · send · repeat</div>
          </div>
          <nav style={{ display: 'flex', gap: 4 }}>
            {[
              { to: '/', label: 'Explore', icon: '🔍' },
              { to: '/map', label: 'Map', icon: '🗺️' },
              { to: '/trip', label: 'Trip', icon: '🗓️', ref: tripNavRef },
              { to: '/profile', label: 'Profile', icon: '👤' },
            ].map(({ to, label, icon, ref }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                ref={ref}
                style={({ isActive }) => ({
                  padding: '7px 16px', borderRadius: 8, textDecoration: 'none',
                  fontSize: 13, fontWeight: 500,
                  display: 'flex', alignItems: 'center', gap: 6,
                  backgroundColor: isActive ? '#1b4332' : 'transparent',
                  color: isActive ? '#95d5b2' : '#555',
                })}
              >
                <span>{icon}</span><span>{label}</span>
              </NavLink>
            ))}
          </nav>
        </header>

        <main style={{
          maxWidth: 760, margin: '0 auto',
          padding: '32px 24px 80px',
          flex: 1, width: '100%', boxSizing: 'border-box',
          backgroundColor: 'rgba(245,245,240,0.92)',
        }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/map" element={<Map />} />
            <Route path="/trip" element={<Trip />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/spot/:id" element={<SpotDetail />} />
          </Routes>
        </main>

        <footer style={{
          borderTop: '1px solid #e8e8e2', backgroundColor: '#fff',
          padding: '20px 40px', display: 'flex',
          justifyContent: 'space-between', alignItems: 'center',
        }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#1b4332', letterSpacing: 4 }}>SEND IT</div>
          <div style={{ fontSize: 12, color: '#aaa' }}>© 2026 Joseph Nagothu · explore · send · repeat</div>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <a href="https://apps.apple.com/app/id6778971902" target="_blank" rel="noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: 8,
              backgroundColor: '#000', color: '#fff', padding: '8px 14px',
              borderRadius: 8, textDecoration: 'none', fontSize: 12, fontWeight: 500,
            }}>
              <span>🍎</span> App Store
            </a>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              backgroundColor: '#e0e0e0', color: '#999', padding: '8px 14px',
              borderRadius: 8, fontSize: 12, fontWeight: 500,
            }}>
              <span>▶</span> Google Play · Coming soon
            </div>
          </div>
        </footer>
      </div>
    </AppProvider>
  )
}
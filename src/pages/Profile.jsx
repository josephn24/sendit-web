import { useState, useEffect } from 'react'
import { useApp } from '../context/AppContext'
import { auth } from '../firebase'
import {
  createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signOut, onAuthStateChanged, updateProfile, sendEmailVerification,
} from 'firebase/auth'

const ALL_SPORTS = [
  { id: 'surf', icon: '🏄', label: 'Surf' },
  { id: 'mtb', icon: '🚵', label: 'MTB' },
  { id: 'climb', icon: '🧗', label: 'Climb' },
  { id: 'snow', icon: '🏔️', label: 'Snow' },
  { id: 'hike', icon: '🥾', label: 'Hike' },
  { id: 'kayak', icon: '🛶', label: 'Kayak' },
  { id: 'fish', icon: '🎣', label: 'Fish' },
  { id: 'run', icon: '🏃', label: 'Run' },
  { id: 'camp', icon: '⛺', label: 'Camp' },
]

const isValidEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)
const isStrongPassword = (p) => p.length >= 8 && /[A-Z]/.test(p) && /[0-9]/.test(p)

const inputStyle = {
  width: '100%', padding: '12px 14px', borderRadius: 10,
  border: '1px solid #ddd', fontSize: 14, color: '#333',
  outline: 'none', boxSizing: 'border-box', marginBottom: 12,
  backgroundColor: '#fff',
}

const btnStyle = {
  width: '100%', padding: 14, borderRadius: 10, border: 'none',
  backgroundColor: '#1b4332', color: '#fff', fontSize: 14,
  fontWeight: 600, cursor: 'pointer', marginBottom: 16,
}

export default function Profile() {
  const { sentSpots } = useApp()
  const [user, setUser] = useState(null)
  const [authLoading, setAuthLoading] = useState(true)
  const [loading, setLoading] = useState(false)
  const [screen, setScreen] = useState('login')
  const [showLogin, setShowLogin] = useState(true)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [instagram, setInstagram] = useState('')
  const [location, setLocation] = useState('')
  const [selectedSports, setSelectedSports] = useState([])
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        if (!firebaseUser.emailVerified) { setScreen('verify'); setUser(firebaseUser); setAuthLoading(false); return }
        setUser(firebaseUser)
        const saved = localStorage.getItem('sendit_profile')
        if (saved) {
          const p = JSON.parse(saved)
          setSelectedSports(p.sports || [])
          setLocation(p.location || '')
          setInstagram(p.instagram || '')
        }
        setScreen('profile')
      } else {
        setUser(null)
        setScreen('login')
      }
      setAuthLoading(false)
    })
    return unsub
  }, [])

  const handleSignup = async () => {
    if (!name.trim()) { alert('Please enter your name'); return }
    if (!isValidEmail(email)) { setEmailError('Please enter a valid email'); return }
    if (!isStrongPassword(password)) { setPasswordError('8+ characters, one uppercase, one number'); return }
    try {
      setLoading(true)
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      await updateProfile(cred.user, { displayName: name })
      await sendEmailVerification(cred.user)
      setScreen('verify')
    } catch (e) {
      if (e.code === 'auth/email-already-in-use') setEmailError('Email already in use')
      else alert(e.message)
    } finally { setLoading(false) }
  }

  const handleLogin = async () => {
    if (!isValidEmail(email)) { setEmailError('Please enter a valid email'); return }
    if (!password) { setPasswordError('Please enter your password'); return }
    try {
      setLoading(true)
      const cred = await signInWithEmailAndPassword(auth, email, password)
      if (!cred.user.emailVerified) { setScreen('verify'); return }
    } catch (e) {
      if (e.code === 'auth/invalid-credential') setPasswordError('Incorrect email or password')
      else alert(e.message)
    } finally { setLoading(false) }
  }

  const handleLogout = async () => {
    await signOut(auth)
    setName(''); setEmail(''); setPassword('')
    setSelectedSports([]); setLocation(''); setInstagram('')
    setShowLogin(true)
  }

  const handleSaveProfile = () => {
    localStorage.setItem('sendit_profile', JSON.stringify({ sports: selectedSports, location, instagram }))
    alert('Profile saved!')
    setScreen('profile')
  }

  const toggleSport = (id) => setSelectedSports(prev => prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id])

  const handleCheckVerification = async () => {
    setLoading(true)
    await auth.currentUser?.reload()
    if (auth.currentUser?.emailVerified) { setUser(auth.currentUser); setScreen('onboard-sports') }
    else alert('Not verified yet -- check your email.')
    setLoading(false)
  }

  if (authLoading) return <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>Loading...</div>

  if (screen === 'verify') return (
    <div style={{ textAlign: 'center', padding: '60px 20px' }}>
      <div style={{ fontSize: 56, marginBottom: 16 }}>📬</div>
      <div style={{ fontSize: 28, fontWeight: 900, color: '#1b4332', marginBottom: 12 }}>Check your email</div>
      <div style={{ fontSize: 14, color: '#555', marginBottom: 8 }}>We sent a verification link to</div>
      <div style={{ fontSize: 14, fontWeight: 700, color: '#1b4332', marginBottom: 8 }}>{auth.currentUser?.email}</div>
      <div style={{ fontSize: 12, color: '#aaa', marginBottom: 28 }}>Click the link in the email then tap below.</div>
      <button onClick={handleCheckVerification} disabled={loading} style={{ ...btnStyle, maxWidth: 300 }}>
        {loading ? 'Checking...' : 'I verified my email ✓'}
      </button>
      <button onClick={async () => { await sendEmailVerification(auth.currentUser); alert('Email resent!') }} style={{ background: 'none', border: 'none', color: '#2d6a4f', cursor: 'pointer', fontSize: 13, fontWeight: 500 }}>
        Resend verification email
      </button>
      <br />
      <button onClick={() => { signOut(auth); setScreen('login') }} style={{ background: 'none', border: 'none', color: '#aaa', cursor: 'pointer', fontSize: 13, marginTop: 8 }}>
        Back to login
      </button>
    </div>
  )

  if (screen === 'onboard-sports') return (
    <div style={{ maxWidth: 500, margin: '0 auto' }}>
      <div style={{ fontSize: 32, fontWeight: 900, color: '#1b4332', marginBottom: 8 }}>What do you send?</div>
      <div style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Pick all the sports you do.</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 24 }}>
        {ALL_SPORTS.map(sport => {
          const active = selectedSports.includes(sport.id)
          return (
            <button key={sport.id} onClick={() => toggleSport(sport.id)} style={{
              padding: 14, borderRadius: 12, cursor: 'pointer', textAlign: 'center',
              backgroundColor: active ? '#1b4332' : '#fff',
              border: `1px solid ${active ? '#1b4332' : '#ddd'}`,
              position: 'relative',
            }}>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{sport.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 600, color: active ? '#95d5b2' : '#666' }}>{sport.label}</div>
              {active && <div style={{ position: 'absolute', top: 6, right: 6, width: 18, height: 18, borderRadius: 9, backgroundColor: '#95d5b2', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#1b4332' }}>✓</span>
              </div>}
            </button>
          )
        })}
      </div>
      <button onClick={() => setScreen('onboard-location')} disabled={selectedSports.length === 0} style={{ ...btnStyle, opacity: selectedSports.length === 0 ? 0.5 : 1 }}>
        Next → {selectedSports.length > 0 ? `(${selectedSports.length} selected)` : ''}
      </button>
    </div>
  )

  if (screen === 'onboard-location') return (
    <div style={{ maxWidth: 500, margin: '0 auto' }}>
      <div style={{ fontSize: 32, fontWeight: 900, color: '#1b4332', marginBottom: 8 }}>Where are you based?</div>
      <div style={{ fontSize: 13, color: '#888', marginBottom: 24 }}>Helps us show the best local spots.</div>
      <input style={inputStyle} placeholder="Your city or town" value={location} onChange={e => setLocation(e.target.value)} />
      <input style={inputStyle} placeholder="Instagram handle (optional)" value={instagram} onChange={e => setInstagram(e.target.value)} autoCapitalize="none" />
      <button onClick={handleSaveProfile} disabled={!location} style={{ ...btnStyle, opacity: !location ? 0.5 : 1 }}>
        Let's go 🤙
      </button>
    </div>
  )

  if (screen === 'login') return (
    <div style={{ maxWidth: 400, margin: '0 auto' }}>
      <div style={{ fontSize: 36, fontWeight: 900, color: '#1b4332', marginBottom: 8 }}>
        {showLogin ? 'Welcome back.' : 'Join the crew.'}
      </div>
      <div style={{ fontSize: 13, color: '#888', marginBottom: 28 }}>
        {showLogin ? 'Log in to track your sends and plan trips.' : 'Create an account to get started.'}
      </div>

      {!showLogin && (
        <input style={inputStyle} placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
      )}
      <input style={{ ...inputStyle, borderColor: emailError ? '#e24b4a' : '#ddd' }} placeholder="Email" value={email} onChange={e => { setEmail(e.target.value); setEmailError('') }} type="email" autoCapitalize="none" />
      {emailError && <div style={{ fontSize: 12, color: '#e24b4a', marginTop: -8, marginBottom: 10 }}>{emailError}</div>}
      <input style={{ ...inputStyle, borderColor: passwordError ? '#e24b4a' : '#ddd' }} placeholder="Password" value={password} onChange={e => { setPassword(e.target.value); setPasswordError('') }} type="password" />
      {passwordError && <div style={{ fontSize: 12, color: '#e24b4a', marginTop: -8, marginBottom: 10 }}>{passwordError}</div>}
      {!showLogin && <div style={{ fontSize: 11, color: '#aaa', marginBottom: 16 }}>8+ characters, one uppercase letter, and one number</div>}

      <button onClick={showLogin ? handleLogin : handleSignup} disabled={loading} style={btnStyle}>
        {loading ? 'Loading...' : showLogin ? 'Log in' : 'Create account'}
      </button>
      <button onClick={() => { setShowLogin(!showLogin); setEmailError(''); setPasswordError('') }} style={{ background: 'none', border: 'none', color: '#2d6a4f', cursor: 'pointer', fontSize: 12, fontWeight: 500, width: '100%', textAlign: 'center' }}>
        {showLogin ? "Don't have an account? Sign up" : 'Already have an account? Log in'}
      </button>
    </div>
  )

  const displayName = user?.displayName || 'Explorer'
  const userSports = ALL_SPORTS.filter(s => selectedSports.includes(s.id))
  const totalSends = sentSpots?.size || 0

  return (
    <div>
      {/* Profile hero */}
      <div style={{ backgroundColor: '#1b4332', borderRadius: 16, padding: 24, marginBottom: 16, textAlign: 'center' }}>
        <div style={{ width: 64, height: 64, borderRadius: 32, backgroundColor: '#95d5b2', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px' }}>
          <span style={{ fontSize: 28, fontWeight: 900, color: '#1b4332' }}>{displayName[0].toUpperCase()}</span>
        </div>
        <div style={{ fontSize: 24, fontWeight: 900, color: '#fff', letterSpacing: 2, marginBottom: 4 }}>{displayName.toUpperCase()}</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', marginBottom: 4 }}>{user?.email}</div>
        {instagram && <div style={{ fontSize: 12, color: '#95d5b2', marginBottom: 4 }}>📸 @{instagram}</div>}
        {location && <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)', marginBottom: 12 }}>📍 {location}</div>}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', marginBottom: 16 }}>
          {userSports.map((s, i) => (
            <span key={i} style={{ backgroundColor: 'rgba(149,213,178,0.2)', borderRadius: 4, padding: '4px 10px', fontSize: 11, color: '#95d5b2', fontWeight: 600 }}>
              {s.icon} {s.label}
            </span>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
          <button onClick={() => setScreen('onboard-sports')} style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 8, padding: '6px 14px', color: 'rgba(255,255,255,0.8)', cursor: 'pointer', fontSize: 12 }}>
            Edit sports
          </button>
          <button onClick={handleLogout} style={{ backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.3)', borderRadius: 8, padding: '6px 14px', color: 'rgba(255,255,255,0.6)', cursor: 'pointer', fontSize: 12 }}>
            Log out
          </button>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
        {[
          { value: totalSends, label: 'Sends' },
          { value: selectedSports.length, label: 'Sports' },
          { value: location ? 1 : 0, label: 'Home base' },
          { value: 0, label: 'Wishlist' },
        ].map((s, i) => (
          <div key={i} style={{ backgroundColor: '#fff', borderRadius: 10, padding: 12, border: '1px solid #e0e0e0', textAlign: 'center' }}>
            <div style={{ fontSize: 24, fontWeight: 900, color: '#2d6a4f' }}>{s.value}</div>
            <div style={{ fontSize: 9, color: '#aaa', textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Sports progress */}
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1.2, textTransform: 'uppercase', color: '#999', marginBottom: 10 }}>Sports progress</div>
      {userSports.length > 0 ? userSports.map((p, i) => (
        <div key={i} style={{ backgroundColor: '#fff', borderRadius: 10, padding: 12, border: '1px solid #e0e0e0', marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>{p.icon} {p.label}</span>
            <span style={{ fontSize: 11, color: '#aaa' }}>0 sends</span>
          </div>
          <div style={{ height: 4, backgroundColor: '#f0f0ea', borderRadius: 2 }}>
            <div style={{ height: 4, backgroundColor: '#2d6a4f', borderRadius: 2, width: '0%' }} />
          </div>
        </div>
      )) : (
        <div style={{ textAlign: 'center', padding: 30, backgroundColor: '#fff', borderRadius: 12, border: '1px solid #e0e0e0' }}>
          <div style={{ fontSize: 36, marginBottom: 10 }}>🏄</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#111', marginBottom: 4 }}>No sports added yet</div>
          <button onClick={() => setScreen('onboard-sports')} style={{ background: 'none', border: 'none', color: '#2d6a4f', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>Tap to add your sports →</button>
        </div>
      )}
    </div>
  )
}
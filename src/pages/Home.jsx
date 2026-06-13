import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const SPORTS = [
  { id: 'surf', label: 'Surf', icon: '🏄' },
  { id: 'mtb', label: 'MTB', icon: '🚵' },
  { id: 'climb', label: 'Climb', icon: '🧗' },
  { id: 'snow', label: 'Snow', icon: '🏔️' },
  { id: 'hike', label: 'Hike', icon: '🥾' },
  { id: 'run', label: 'Run', icon: '🏃' },
  { id: 'camp', label: 'Camp', icon: '⛺' },
]

const TAGLINES = {
  surf: 'paddle out', mtb: 'drop in', climb: 'clip in',
  snow: 'strap in', hike: 'lace up', run: 'pace out', camp: 'set up camp',
}

const FEATURES = [
  {
    icon: '🔍',
    title: 'Explore spots',
    desc: 'Search any location and instantly find the best surf breaks, MTB trails, climbing crags, hiking routes, ski resorts, and campsites nearby. Live conditions included.',
    color: '#E6F1FB',
  },
  {
    icon: '🗺️',
    title: 'Bucket list map',
    desc: 'Every iconic outdoor destination across the US on one interactive map. Click any spot to mark it as sent. Build your bucket list one send at a time.',
    color: '#EAF3DE',
  },
  {
    icon: '🗓️',
    title: 'Plan your trip',
    desc: 'Add spots, food stops, and gear shops to your trip planner. Get a custom packing list for every sport. Share your itinerary with your crew.',
    color: '#FAEEDA',
  },
  {
    icon: '👤',
    title: 'Track your sends',
    desc: 'Log your sports, track how many spots you\'ve sent, and build your outdoor profile. Connect with other shredders.',
    color: '#FAECE7',
  },
]

const SPORTS_SHOWCASE = [
  { icon: '🏄', label: 'Surf', desc: 'Live swell, wind & tide data' },
  { icon: '🚵', label: 'MTB', desc: 'Trails & bike parks' },
  { icon: '🧗', label: 'Climb', desc: 'Gyms & outdoor crags' },
  { icon: '🏔️', label: 'Snow', desc: 'Ski & snowboard resorts' },
  { icon: '🥾', label: 'Hike', desc: 'Trails & trailheads' },
  { icon: '⛺', label: 'Camp', desc: 'Campgrounds & dispersed sites' },
  { icon: '🏃', label: 'Run', desc: 'Trail running routes' },
]

export default function Home() {
  const navigate = useNavigate()
  const {
    searchLocation, setSearchLocation,
    spotsByCategory, fetchSpotsForSport, loadingSpots,
    conditions, loadingConditions, marineConditions, isSent,
  } = useApp()

  const [activeSport, setActiveSport] = useState('surf')
  const [climbType, setClimbType] = useState('indoor')
  const [radiusMiles, setRadiusMiles] = useState(25)
  const [searchInput, setSearchInput] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showApp, setShowApp] = useState(false)

  useEffect(() => {
    if (searchLocation) setShowApp(true)
  }, [searchLocation])

  useEffect(() => {
    if (searchLocation?.lat && searchLocation?.lng) {
      fetchSpotsForSport(activeSport, searchLocation.lat, searchLocation.lng, radiusMiles, climbType)
    }
  }, [activeSport, climbType])

  const fetchSuggestions = async (input) => {
    if (input.length < 2) { setSuggestions([]); return }
    if (!window.google?.maps?.places) { setSuggestions([]); return }
    try {
      const request = { input, includedRegionCodes: ['us'] }
      const { suggestions: results } = await window.google.maps.places.AutocompleteSuggestion.fetchAutocompleteSuggestions(request)
      setSuggestions(results.map(s => ({
        description: s.placePrediction.text.text,
        place_id: s.placePrediction.placeId,
        main_text: s.placePrediction.structuredFormat?.mainText?.text || s.placePrediction.text.text,
      })))
    } catch (e) { setSuggestions([]) }
  }

  const handleSearchInput = (e) => {
    setSearchInput(e.target.value)
    setShowSuggestions(true)
    fetchSuggestions(e.target.value)
  }

  const handleSearchEnter = (e) => {
    if (e.key === 'Enter' && searchInput.trim()) {
      setShowSuggestions(false)
      setSuggestions([])
      setShowApp(true)
      setSearchLocation({ name: searchInput.trim(), lat: null, lng: null }, activeSport, climbType)
    }
  }

  const handleSelectPlace = (place) => {
    const name = place.main_text || place.description
    setSearchInput(name)
    setShowSuggestions(false)
    setSuggestions([])
    setShowApp(true)
    setSearchLocation({ name, lat: null, lng: null }, activeSport, climbType)
  }

  const spotKey = activeSport === 'climb' ? `climb-${climbType}` : activeSport
  const spots = spotsByCategory[spotKey] || []

  const buildConditions = () => {
    const w = conditions
    if (!w?.temp) return [
      { icon: '🌡️', label: 'Temp', value: '--', sub: 'loading...', status: '...' },
      { icon: '💨', label: 'Wind', value: '--', sub: 'loading...', status: '...' },
      { icon: '☁️', label: 'Sky', value: '--', sub: 'loading...', status: '...' },
    ]
    if (activeSport === 'surf' && marineConditions?.hasData) {
      const swellH = marineConditions.swellHeight || '--'
      const swellRating = parseFloat(swellH) >= 4 ? 'Pumping' : parseFloat(swellH) >= 2 ? 'Fun' : parseFloat(swellH) >= 1 ? 'Rideable' : 'Flat'
      return [
        { icon: '🌊', label: 'Swell', value: `${swellH}ft`, sub: marineConditions.swellPeriod ? `${marineConditions.swellPeriod}s period` : '', status: swellRating },
        { icon: '💨', label: 'Wind', value: `${w.windSpeed}mph`, sub: `from ${w.windDir}`, status: w.windSpeed < 8 ? 'Offshore ✓' : w.windSpeed < 15 ? 'Light onshore' : 'Blown out' },
        { icon: '🌡️', label: 'Temp', value: `${w.temp}°F`, sub: `${w.humidity}% humidity`, status: w.temp > 70 ? 'Warm' : 'Good' },
      ]
    }
    return [
      { icon: '🌡️', label: 'Temp', value: `${w.temp}°F`, sub: `feels like ${w.feelsLike}°F`, status: w.temp > 75 ? 'Warm' : w.temp > 55 ? 'Good' : 'Cold' },
      { icon: '💨', label: 'Wind', value: `${w.windSpeed}mph`, sub: `from ${w.windDir}`, status: w.windSpeed < 10 ? 'Light' : w.windSpeed < 20 ? 'Moderate' : 'Strong' },
      { icon: w.icon || '🌤️', label: 'Sky', value: w.description ? w.description.split(' ').map(w => w[0].toUpperCase() + w.slice(1)).join(' ') : '--', sub: `${w.humidity}% humidity`, status: w.clouds < 30 ? 'Clear' : w.clouds < 70 ? 'Partly cloudy' : 'Overcast' },
    ]
  }

  const conds = buildConditions()

  // LANDING PAGE
  if (!showApp) {
    return (
      <div style={{ margin: '-32px -24px -80px' }}>

        {/* Hero */}
        <div style={{
          background: 'linear-gradient(160deg, #1b4332 0%, #2d6a4f 60%, #40916c 100%)',
          padding: '80px 40px 60px',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}>
          <div style={{ fontSize: 13, color: '#95d5b2', fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', marginBottom: 16 }}>
            explore · send · repeat
          </div>
          <div style={{ fontSize: 56, fontWeight: 900, color: '#fff', letterSpacing: 4, marginBottom: 16, lineHeight: 1.1 }}>
            SEND IT
          </div>
          <div style={{ fontSize: 20, color: 'rgba(255,255,255,0.85)', fontWeight: 400, marginBottom: 8, lineHeight: 1.5 }}>
            Plan your next adventure.
          </div>
          <div style={{ fontSize: 15, color: 'rgba(255,255,255,0.55)', marginBottom: 40 }}>
            Surf, MTB, climb, hike, ski, camp and more.
          </div>

          {/* Search bar in hero */}
          <div style={{ position: 'relative', maxWidth: 480, margin: '0 auto 24px' }}>
            <input
              value={searchInput}
              onChange={handleSearchInput}
              onKeyDown={handleSearchEnter}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
              placeholder="🔍  Search a city or location..."
              style={{
                width: '100%', padding: '16px 20px', borderRadius: 14,
                border: 'none', fontSize: 15, color: '#333',
                outline: 'none', boxSizing: 'border-box',
                backgroundColor: '#fff',
                boxShadow: '0 8px 32px rgba(0,0,0,0.2)',
              }}
            />
            {showSuggestions && suggestions.length > 0 && (
              <div style={{
                position: 'absolute', top: '100%', left: 0, right: 0,
                backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: 12,
                zIndex: 999, maxHeight: 200, overflowY: 'auto', marginTop: 4,
                boxShadow: '0 8px 24px rgba(0,0,0,0.15)',
                textAlign: 'left',
              }}>
                {suggestions.map((s, i) => (
                  <div key={i} onMouseDown={() => handleSelectPlace(s)} style={{
                    padding: '10px 16px', cursor: 'pointer', fontSize: 13, color: '#333',
                    borderBottom: '1px solid #eee',
                  }}
                    onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f5f5f0'}
                    onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fff'}
                  >
                    📍 {s.description}
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={() => { if (searchInput.trim()) { setShowApp(true); setSearchLocation({ name: searchInput.trim(), lat: null, lng: null }, activeSport, climbType) } else setShowApp(true) }}
            style={{
              backgroundColor: '#95d5b2', color: '#1b4332', border: 'none',
              padding: '14px 32px', borderRadius: 12, fontSize: 14, fontWeight: 700,
              cursor: 'pointer', letterSpacing: 1,
            }}
          >
            GET STARTED →
          </button>

          {/* Floating sport pills */}
          <div style={{ display: 'flex', gap: 8, justifyContent: 'center', flexWrap: 'wrap', marginTop: 32 }}>
            {SPORTS_SHOWCASE.map((s, i) => (
              <div key={i} style={{
                backgroundColor: 'rgba(255,255,255,0.12)', borderRadius: 999,
                padding: '6px 14px', fontSize: 12, color: 'rgba(255,255,255,0.9)',
                fontWeight: 500, backdropFilter: 'blur(4px)',
              }}>
                {s.icon} {s.label}
              </div>
            ))}
          </div>
        </div>

        {/* Sports grid */}
        <div style={{ padding: '48px 32px', backgroundColor: '#fff' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ fontSize: 11, color: '#2d6a4f', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>What you can plan</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#111' }}>7 sports, one app</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 12 }}>
            {SPORTS_SHOWCASE.map((s, i) => (
              <div key={i} style={{
                backgroundColor: '#f5f5f0', borderRadius: 14, padding: '20px 12px',
                textAlign: 'center', cursor: 'pointer',
                transition: 'transform 0.15s',
              }}
                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                onClick={() => setShowApp(true)}
              >
                <div style={{ fontSize: 32, marginBottom: 8 }}>{s.icon}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#111', marginBottom: 4 }}>{s.label}</div>
                <div style={{ fontSize: 11, color: '#888' }}>{s.desc}</div>
              </div>
            ))}
            <div
              onClick={() => setShowApp(true)}
              style={{
                backgroundColor: '#1b4332', borderRadius: 14, padding: '20px 12px',
                textAlign: 'center', cursor: 'pointer',
              }}
            >
              <div style={{ fontSize: 32, marginBottom: 8 }}>+</div>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#95d5b2', marginBottom: 4 }}>More</div>
              <div style={{ fontSize: 11, color: 'rgba(149,213,178,0.6)' }}>Kayak, fish & more</div>
            </div>
          </div>
        </div>

        {/* Features */}
        <div style={{ padding: '48px 32px', backgroundColor: '#f5f5f0' }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ fontSize: 11, color: '#2d6a4f', fontWeight: 700, letterSpacing: 2, textTransform: 'uppercase', marginBottom: 8 }}>Everything you need</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#111' }}>Built for outdoor people</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {FEATURES.map((f, i) => (
              <div key={i} style={{
                backgroundColor: f.color, borderRadius: 16, padding: 24,
                cursor: 'pointer',
              }} onClick={() => setShowApp(true)}>
                <div style={{ fontSize: 36, marginBottom: 12 }}>{f.icon}</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: '#111', marginBottom: 8 }}>{f.title}</div>
                <div style={{ fontSize: 12, color: '#555', lineHeight: 1.6 }}>{f.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* App store CTA */}
        <div style={{
          background: 'linear-gradient(160deg, #1b4332 0%, #2d6a4f 100%)',
          padding: '48px 32px', textAlign: 'center',
        }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: '#fff', marginBottom: 8 }}>Also on iOS</div>
          <div style={{ fontSize: 14, color: 'rgba(255,255,255,0.6)', marginBottom: 24 }}>Download the app for the full experience with live conditions and offline maps.</div>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a href="https://apps.apple.com/app/id6778971902" target="_blank" rel="noreferrer" style={{
              display: 'flex', alignItems: 'center', gap: 10,
              backgroundColor: '#fff', color: '#1b4332', padding: '12px 24px',
              borderRadius: 12, textDecoration: 'none', fontSize: 14, fontWeight: 700,
            }}>
              🍎 Download on App Store
            </a>
            <button onClick={() => setShowApp(true)} style={{
              backgroundColor: 'transparent', border: '2px solid rgba(255,255,255,0.4)',
              color: '#fff', padding: '12px 24px', borderRadius: 12,
              fontSize: 14, fontWeight: 600, cursor: 'pointer',
            }}>
              Use web app →
            </button>
          </div>
        </div>

      </div>
    )
  }

  // APP VIEW
  return (
    <div>
      {/* Search */}
      <div style={{ position: 'relative', marginBottom: 16 }}>
        <input
          value={searchInput}
          onChange={handleSearchInput}
          onKeyDown={handleSearchEnter}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          placeholder="🔍  Search any location..."
          style={{
            width: '100%', padding: '12px 14px', borderRadius: 10,
            border: '1px solid #ddd', fontSize: 14, color: '#333',
            outline: 'none', boxSizing: 'border-box', backgroundColor: '#fff',
          }}
        />
        {showSuggestions && suggestions.length > 0 && (
          <div style={{
            position: 'absolute', top: '100%', left: 0, right: 0,
            backgroundColor: '#fff', border: '1px solid #ddd', borderRadius: 10,
            zIndex: 999, maxHeight: 200, overflowY: 'auto', marginTop: 2,
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          }}>
            {suggestions.map((s, i) => (
              <div key={i} onMouseDown={() => handleSelectPlace(s)} style={{
                padding: '10px 14px', cursor: 'pointer', fontSize: 13, color: '#333',
                borderBottom: '1px solid #eee',
              }}
                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#f5f5f0'}
                onMouseLeave={e => e.currentTarget.style.backgroundColor = '#fff'}
              >
                📍 {s.description}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Sport Pills */}
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 12 }}>
        {SPORTS.map(sport => (
          <button key={sport.id} onClick={() => setActiveSport(sport.id)} style={{
            display: 'flex', alignItems: 'center', gap: 5, whiteSpace: 'nowrap',
            padding: '8px 14px', borderRadius: 999, cursor: 'pointer',
            backgroundColor: activeSport === sport.id ? '#1b4332' : '#fff',
            color: activeSport === sport.id ? '#95d5b2' : '#666',
            border: `1px solid ${activeSport === sport.id ? '#1b4332' : '#ddd'}`,
            fontSize: 12, fontWeight: 600,
          }}>
            {sport.icon} {sport.label}
          </button>
        ))}
      </div>

      {/* Climb subtabs */}
      {activeSport === 'climb' && (
        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          {[{ id: 'indoor', label: '🏢 Indoor gyms' }, { id: 'outdoor', label: '🪨 Outdoor crags' }].map(t => (
            <button key={t.id} onClick={() => setClimbType(t.id)} style={{
              flex: 1, padding: '10px', borderRadius: 10, cursor: 'pointer', fontWeight: 600, fontSize: 13,
              backgroundColor: climbType === t.id ? '#1b4332' : '#fff',
              color: climbType === t.id ? '#95d5b2' : '#666',
              border: `1px solid ${climbType === t.id ? '#1b4332' : '#ddd'}`,
            }}>{t.label}</button>
          ))}
        </div>
      )}

      {!searchLocation ? (
        <div style={{ textAlign: 'center', padding: '60px 20px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
          <div style={{ fontSize: 17, fontWeight: 700, color: '#111', marginBottom: 8 }}>Search a location to get started</div>
          <div style={{ fontSize: 13, color: '#aaa' }}>Type any city or address above to find the best {activeSport} spots nearby.</div>
        </div>
      ) : (
        <>
          <div style={{ marginBottom: 12 }}>
            <div style={{ fontSize: 11, color: '#2d6a4f', fontWeight: 600, marginBottom: 4 }}>
              {searchLocation.name} · {loadingConditions ? 'Loading...' : 'Live conditions'}
            </div>
            <div style={{ fontSize: 42, fontWeight: 900, color: '#111', letterSpacing: 2 }}>{activeSport.toUpperCase()}</div>
            <div style={{ fontSize: 13, color: '#888', fontStyle: 'italic' }}>{TAGLINES[activeSport]}</div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 16 }}>
            {conds.map((c, i) => (
              <div key={i} style={{ backgroundColor: '#fff', borderRadius: 12, padding: 12, border: '1px solid #e0e0e0', textAlign: 'center' }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>{c.icon}</div>
                <div style={{ fontSize: 9, fontWeight: 600, color: '#999', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 3 }}>{c.label}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#111' }}>{c.value}</div>
                <div style={{ fontSize: 9, color: '#aaa', marginBottom: 5 }}>{c.sub}</div>
                <div style={{ backgroundColor: '#e8f5e9', borderRadius: 4, padding: '2px 6px', display: 'inline-block' }}>
                  <span style={{ fontSize: 9, fontWeight: 600, color: '#2d6a4f' }}>{c.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ backgroundColor: '#fff', borderRadius: 12, padding: 14, border: '1px solid #e0e0e0', marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#555' }}>Search radius</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: '#1b4332' }}>{radiusMiles} mi</span>
            </div>
            <input type="range" min={5} max={150} step={5} value={radiusMiles}
              onChange={e => setRadiusMiles(Number(e.target.value))}
              onMouseUp={() => searchLocation?.lat && fetchSpotsForSport(activeSport, searchLocation.lat, searchLocation.lng, radiusMiles, climbType)}
              style={{ width: '100%', accentColor: '#1b4332' }}
            />
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 10, color: '#bbb' }}>5mi</span>
              <span style={{ fontSize: 10, color: '#bbb' }}>75mi</span>
              <span style={{ fontSize: 10, color: '#bbb' }}>150mi</span>
            </div>
          </div>

          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: 1.2, textTransform: 'uppercase', color: '#999', marginBottom: 10 }}>
            {activeSport === 'climb' ? (climbType === 'indoor' ? 'Climbing gyms nearby' : 'Outdoor crags nearby') : `Best ${activeSport} spots nearby`}
          </div>

          {loadingSpots ? (
            <div style={{ textAlign: 'center', padding: 30, color: '#aaa' }}>Finding spots near {searchLocation.name}...</div>
          ) : spots.length === 0 ? (
            <div style={{ textAlign: 'center', padding: 30 }}>
              <div style={{ fontSize: 36, marginBottom: 10 }}>🤷</div>
              <div style={{ fontSize: 14, color: '#555' }}>No spots found nearby</div>
              <div style={{ fontSize: 12, color: '#aaa' }}>Try increasing the search radius.</div>
            </div>
          ) : (
            spots.map(spot => (
              <div
                key={spot.id}
                onClick={() => !spot.isPlaceholder && navigate(`/spot/${spot.id}`, { state: { spot, sport: activeSport } })}
                style={{
                  backgroundColor: '#fff', borderRadius: 12, padding: 14, marginBottom: 8,
                  border: '1px solid #e0e0e0', display: 'flex', justifyContent: 'space-between',
                  alignItems: 'flex-start', cursor: spot.isPlaceholder ? 'default' : 'pointer',
                }}
                onMouseEnter={e => { if (!spot.isPlaceholder) e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)' }}
                onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}
              >
                <div style={{ flex: 1, marginRight: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#111', marginBottom: 2 }}>{spot.name}</div>
                  <div style={{ fontSize: 11, color: '#888', marginBottom: 8 }}>{spot.sub}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {spot.chips?.map((chip, i) => (
                      <span key={i} style={{ backgroundColor: '#f0f0ea', borderRadius: 4, padding: '2px 7px', fontSize: 10, color: '#666' }}>{chip}</span>
                    ))}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: 11, color: '#aaa', marginBottom: 2 }}>{spot.dist}</div>
                  <div style={{ fontSize: 12, color: '#BA7517', marginBottom: 4 }}>{spot.stars}</div>
                  {isSent(spot.id) && (
                    <span style={{ backgroundColor: '#e8f5e9', borderRadius: 4, padding: '2px 6px', fontSize: 10, fontWeight: 600, color: '#2d6a4f' }}>✓ Sent</span>
                  )}
                  {!spot.isPlaceholder && <div style={{ fontSize: 18, color: '#ccc' }}>›</div>}
                </div>
              </div>
            ))
          )}
        </>
      )}
    </div>
  )
}
import { useState } from 'react'
import { useApp } from '../context/AppContext'

const SPORT_ICONS = {
  surf: '🏄', mtb: '🚵', climb: '🧗', snow: '🏔️',
  hike: '🥾', kayak: '🛶', fish: '🎣', run: '🏃', camp: '⛺',
  food: '🍴', bathrooms: '🚻', gear: '🎒',
}

const PACK_LISTS = {
  surf: ['Surfboard', 'Leash', 'Wetsuit', 'Wax', 'Sunscreen SPF 50+', 'Rashguard', 'Towel', 'Water bottle'],
  mtb: ['Helmet', 'Gloves', 'Knee pads', 'Hydration pack', 'Spare tube', 'Multi-tool', 'Energy bars'],
  climb: ['Harness', 'Shoes', 'Chalk bag', 'Belay device', 'Carabiners', 'Helmet', 'Water'],
  hike: ['Trail shoes', 'Daypack', 'Water (2L+)', 'Snacks', 'Sunscreen', 'Hat', 'First aid kit'],
  snow: ['Skis/snowboard', 'Boots', 'Helmet', 'Goggles', 'Base layers', 'Gloves', 'Hand warmers'],
  camp: ['Tent', 'Sleeping bag', 'Sleeping pad', 'Camp stove', 'Food', 'Water filter', 'Headlamp'],
  run: ['Trail shoes', 'Hydration vest', 'Energy gels', 'Sunscreen', 'Hat'],
}

const ALWAYS_BRING = ['Water bottle', 'Phone charger', 'Cash', 'ID', 'First aid kit']

const calcDistance = (lat1, lng1, lat2, lng2) => {
  const R = 3958.8
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLng = (lng2 - lng1) * Math.PI / 180
  const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*Math.sin(dLng/2)**2
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
}

const waitForGoogle = () => new Promise((resolve) => {
  if (window.google?.maps?.places) { resolve(); return }
  const interval = setInterval(() => {
    if (window.google?.maps?.places) { clearInterval(interval); resolve() }
  }, 100)
})

export default function Trip() {
  const { tripSpots, removeFromTrip, addToTrip, triggerAnimation } = useApp()
  const [showPack, setShowPack] = useState(false)
  const [showFood, setShowFood] = useState(false)
  const [foodSpots, setFoodSpots] = useState([])
  const [loadingFood, setLoadingFood] = useState(false)
  const [addedIds, setAddedIds] = useState(new Set())

  const sportsInTrip = [...new Set(tripSpots.map(s => s.sport).filter(s => s && PACK_LISTS[s]))]
  const uniqueSports = [...new Set(tripSpots.map(s => s.sport).filter(Boolean))]

  const totalDistance = () => {
    let total = 0
    for (let i = 0; i < tripSpots.length - 1; i++) {
      const a = tripSpots[i], b = tripSpots[i + 1]
      if (a.lat && a.lng && b.lat && b.lng) total += calcDistance(a.lat, a.lng, b.lat, b.lng)
    }
    return total
  }

  const handleShare = async () => {
    const lines = tripSpots.map((s, i) => `${i + 1}. ${SPORT_ICONS[s.sport] || '📍'} ${s.name}`).join('\n')
    const text = `My Send It trip:\n\n${lines}\n\nPlanned with Send It 🤙`
    if (navigator.share) {
      await navigator.share({ text })
    } else {
      await navigator.clipboard.writeText(text)
      alert('Trip copied to clipboard!')
    }
  }

  const fetchFood = async () => {
    setLoadingFood(true)
    setFoodSpots([])
    try {
      const spotsWithCoords = tripSpots.filter(s => s.lat && s.lng)
      if (spotsWithCoords.length === 0) return
      const avgLat = spotsWithCoords.reduce((sum, s) => sum + s.lat, 0) / spotsWithCoords.length
      const avgLng = spotsWithCoords.reduce((sum, s) => sum + s.lng, 0) / spotsWithCoords.length

      await waitForGoogle()
      const service = new window.google.maps.places.PlacesService(document.createElement('div'))
      service.nearbySearch({
        location: new window.google.maps.LatLng(avgLat, avgLng),
        rankBy: window.google.maps.places.RankBy.DISTANCE,
        type: 'restaurant',
      }, (results, status) => {
        if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
          setFoodSpots(results.slice(0, 8).map(p => ({
            id: p.place_id,
            name: p.name,
            type: p.types?.includes('cafe') ? '☕ Cafe' : '🍴 Restaurant',
            rating: p.rating ? `★ ${p.rating}` : '',
            address: p.vicinity,
            open: p.opening_hours?.open_now,
            lat: p.geometry?.location?.lat(),
            lng: p.geometry?.location?.lng(),
          })))
        }
        setLoadingFood(false)
      })
    } catch (e) {
      setLoadingFood(false)
    }
  }

  const handleAddFood = (item, e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    triggerAnimation?.(rect)
    addToTrip({ id: `food-${item.id}`, name: item.name, sub: item.address, lat: item.lat, lng: item.lng, chips: [item.type], dist: '--', stars: item.rating }, 'food')
    setAddedIds(prev => new Set([...prev, item.id]))
  }

  if (tripSpots.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🗓️</div>
        <div style={{ fontSize: 18, fontWeight: 600, color: '#111', marginBottom: 8 }}>No trips planned yet</div>
        <div style={{ fontSize: 13, color: '#aaa' }}>Go to Explore, find a spot, and hit "Add to trip" to start planning.</div>
      </div>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 28, fontWeight: 900, color: '#1b4332' }}>Your trip</div>
        <span style={{ backgroundColor: '#e8f5e9', borderRadius: 999, padding: '4px 12px', fontSize: 12, fontWeight: 600, color: '#2d6a4f' }}>
          {tripSpots.length} {tripSpots.length === 1 ? 'stop' : 'stops'}
        </span>
      </div>

      {tripSpots.map((spot, i) => (
        <div key={spot.id} style={{
          backgroundColor: '#fff', borderRadius: 12, padding: 12, marginBottom: 8,
          border: '1px solid #e0e0e0', display: 'flex', alignItems: 'center', gap: 10,
        }}>
          <div style={{ width: 26, height: 26, borderRadius: 13, backgroundColor: '#1b4332', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#95d5b2' }}>{i + 1}</span>
          </div>
          <div style={{ width: 36, height: 36, borderRadius: 8, backgroundColor: '#f5f5f0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <span style={{ fontSize: 18 }}>{SPORT_ICONS[spot.sport] || '📍'}</span>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#111' }}>{spot.name}</div>
            <div style={{ fontSize: 11, color: '#aaa' }}>{spot.sub}</div>
          </div>
          <button onClick={() => removeFromTrip(spot.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 16, color: '#ccc', padding: 4 }}>✕</button>
        </div>
      ))}

      <div style={{ backgroundColor: '#fff', borderRadius: 14, padding: 16, marginTop: 8, marginBottom: 16, border: '1px solid #e0e0e0' }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', color: '#999', marginBottom: 14 }}>Trip summary</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 12 }}>
          {[
            { value: tripSpots.length, label: 'Stops' },
            { value: totalDistance() > 0 ? `${totalDistance().toFixed(1)}` : '--', label: 'Miles' },
            { value: uniqueSports.length, label: 'Sports' },
          ].map((s, i) => (
            <div key={i} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: 26, fontWeight: 900, color: '#1b4332' }}>{s.value}</div>
              <div style={{ fontSize: 10, color: '#aaa', textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</div>
            </div>
          ))}
        </div>
        {uniqueSports.length > 0 && (
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
            {uniqueSports.map((s, i) => (
              <span key={i} style={{ backgroundColor: '#e8f5e9', borderRadius: 6, padding: '4px 10px', fontSize: 12, color: '#2d6a4f', fontWeight: 600 }}>
                {SPORT_ICONS[s] || '📍'} {s}
              </span>
            ))}
          </div>
        )}
        <button onClick={handleShare} style={{ width: '100%', padding: 13, borderRadius: 10, backgroundColor: '#1b4332', color: '#95d5b2', border: 'none', fontWeight: 600, fontSize: 13, cursor: 'pointer' }}>
          📤 Share this trip
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
        <button onClick={() => { setShowFood(true); fetchFood() }} style={{ padding: 12, borderRadius: 10, backgroundColor: '#fff', border: '1px solid #e0e0e0', cursor: 'pointer', fontSize: 12, fontWeight: 500, color: '#555' }}>
          🍜 Add food stops
        </button>
        <button onClick={() => setShowPack(true)} style={{ padding: 12, borderRadius: 10, backgroundColor: '#fff', border: '1px solid #e0e0e0', cursor: 'pointer', fontSize: 12, fontWeight: 500, color: '#555' }}>
          🎒 What to pack
        </button>
      </div>

      {showPack && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }} onClick={() => setShowPack(false)}>
          <div style={{ backgroundColor: '#fff', borderRadius: '24px 24px 0 0', padding: 24, width: '100%', maxWidth: 600, maxHeight: '75vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>🎒 What to pack</div>
              <button onClick={() => setShowPack(false)} style={{ background: 'none', border: 'none', fontSize: 18, color: '#aaa', cursor: 'pointer' }}>✕</button>
            </div>
            {sportsInTrip.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>Add sport spots to your trip to get a packing list.</div>
            ) : (
              <>
                {sportsInTrip.map(sport => (
                  <div key={sport} style={{ marginBottom: 20 }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: '#1b4332', marginBottom: 10 }}>{SPORT_ICONS[sport]} {sport.charAt(0).toUpperCase() + sport.slice(1)}</div>
                    {PACK_LISTS[sport].map((item, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                        <div style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#2d6a4f', flexShrink: 0 }} />
                        <span style={{ fontSize: 13, color: '#333' }}>{item}</span>
                      </div>
                    ))}
                  </div>
                ))}
                <div style={{ marginBottom: 20 }}>
                  <div style={{ fontSize: 13, fontWeight: 700, color: '#1b4332', marginBottom: 10 }}>📦 Always bring</div>
                  {ALWAYS_BRING.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                      <div style={{ width: 6, height: 6, borderRadius: 3, backgroundColor: '#2d6a4f', flexShrink: 0 }} />
                      <span style={{ fontSize: 13, color: '#333' }}>{item}</span>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {showFood && (
        <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1000, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }} onClick={() => setShowFood(false)}>
          <div style={{ backgroundColor: '#fff', borderRadius: '24px 24px 0 0', padding: 24, width: '100%', maxWidth: 600, maxHeight: '75vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <div style={{ fontSize: 18, fontWeight: 700 }}>🍜 Food stops nearby</div>
              <button onClick={() => setShowFood(false)} style={{ background: 'none', border: 'none', fontSize: 18, color: '#aaa', cursor: 'pointer' }}>✕</button>
            </div>
            {loadingFood ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>Finding food near your trip...</div>
            ) : foodSpots.length === 0 ? (
              <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>No results found. Make sure your spots have locations.</div>
            ) : foodSpots.map((item, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '12px 0', borderBottom: '1px solid #f0f0ea', gap: 10 }}>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#111', marginBottom: 2 }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: '#888' }}>{item.type}{item.rating ? `  ${item.rating}` : ''}</div>
                  <div style={{ fontSize: 10, color: '#bbb' }}>📍 {item.address}</div>
                  {item.open !== undefined && (
                    <div style={{ fontSize: 10, fontWeight: 600, color: item.open ? '#2d6a4f' : '#e24b4a', marginTop: 2 }}>
                      {item.open ? '● Open' : '● Closed'}
                    </div>
                  )}
                </div>
                <button
                  onClick={(e) => handleAddFood(item, e)}
                  style={{ width: 36, height: 36, borderRadius: 10, border: 'none', cursor: 'pointer', backgroundColor: addedIds.has(item.id) ? '#e8f5e9' : '#1b4332', color: addedIds.has(item.id) ? '#2d6a4f' : '#95d5b2', fontSize: 18, fontWeight: 700 }}
                >
                  {addedIds.has(item.id) ? '✓' : '+'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
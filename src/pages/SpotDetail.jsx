import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const SPORT_COLORS = {
  surf: '#E6F1FB', mtb: '#EAF3DE', climb: '#FAECE7',
  snow: '#EEEDFE', hike: '#E1F5EE', run: '#E1F5EE', camp: '#FAEEDA',
}

const SPORT_EMOJIS = {
  surf: '🏄', mtb: '🚵', climb: '🧗', snow: '🏔️',
  hike: '🥾', run: '🏃', camp: '⛺',
}

const GEAR_KEYWORDS = {
  surf: 'surf shop surfboard rental',
  mtb: 'bike shop bicycle rental',
  climb: 'climbing gear REI outdoor',
  snow: 'ski rental snowboard shop',
  hike: 'outdoor gear REI hiking',
  run: 'running store trail gear',
  camp: 'camping gear outdoor supply',
}

const FOOD_FILTERS = [
  { id: 'nearest', label: '📍 Nearest' },
  { id: 'burritos', label: '🌯 Burritos' },
  { id: 'coffee', label: '☕ Coffee' },
  { id: 'lunch', label: '🍽️ Lunch' },
  { id: 'dessert', label: '🍦 Dessert' },
]

const FOOD_KEYWORDS = {
  nearest: 'restaurant',
  burritos: 'burrito taco mexican',
  coffee: 'coffee cafe espresso',
  lunch: 'restaurant lunch',
  dessert: 'ice cream dessert bakery',
}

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

const placesSearch = async (keyword, lat, lng, type) => {
  await waitForGoogle()
  return new Promise((resolve) => {
    const service = new window.google.maps.places.PlacesService(document.createElement('div'))
    service.nearbySearch({
      location: new window.google.maps.LatLng(lat, lng),
      rankBy: window.google.maps.places.RankBy.DISTANCE,
      keyword,
      ...(type ? { type } : {}),
    }, (results, status) => {
      resolve(status === window.google.maps.places.PlacesServiceStatus.OK ? results : [])
    })
  })
}

export default function SpotDetail() {
  const location = useLocation()
  const navigate = useNavigate()
  const { toggleSent, isSent, addToTrip, isInTrip, conditions, triggerAnimation } = useApp()
  const { spot, sport } = location.state || {}

  const [activeCategory, setActiveCategory] = useState(null)
  const [foodFilter, setFoodFilter] = useState('nearest')
  const [foodSort, setFoodSort] = useState('distance')
  const [nearbyFood, setNearbyFood] = useState([])
  const [nearbyBath, setNearbyBath] = useState([])
  const [nearbyGear, setNearbyGear] = useState([])
  const [loading, setLoading] = useState(false)
  const [showAdded, setShowAdded] = useState(false)

  useEffect(() => {
    if (!spot) navigate('/')
  }, [spot])

  useEffect(() => {
    if (!spot || spot.isPlaceholder) return
    if (activeCategory === 'food') fetchFood(foodFilter)
    if (activeCategory === 'bathrooms' || activeCategory === 'gear') fetchSupportingNearby()
  }, [activeCategory])

  const fetchFood = async (filter) => {
    try {
      setLoading(true)
      const lat = spot.lat || 34.0259
      const lng = spot.lng || -118.7798
      const keyword = FOOD_KEYWORDS[filter]
      const results = await placesSearch(keyword, lat, lng, filter === 'nearest' ? 'restaurant' : null)
      const mapped = results.map(p => {
        const pLat = p.geometry?.location?.lat()
        const pLng = p.geometry?.location?.lng()
        return {
          name: p.name,
          type: p.types?.includes('cafe') ? '☕ Cafe' : p.types?.includes('bakery') ? '🥐 Bakery' : '🍴 Restaurant',
          rating: p.rating ? `★ ${p.rating}` : '',
          address: p.vicinity,
          open: p.opening_hours?.open_now,
          lat: pLat, lng: pLng,
          _dist: pLat && pLng ? calcDistance(lat, lng, pLat, pLng) : 9999,
          _rating: p.rating || 0,
        }
      })
      const sorted = foodSort === 'rating'
        ? [...mapped].sort((a,b) => b._rating - a._rating)
        : [...mapped].sort((a,b) => a._dist - b._dist)
      setNearbyFood(sorted.slice(0, 10))
    } catch (e) { setNearbyFood([]) } finally { setLoading(false) }
  }

  const fetchSupportingNearby = async () => {
    try {
      setLoading(true)
      const lat = spot.lat || 34.0259
      const lng = spot.lng || -118.7798
      const gearKeyword = GEAR_KEYWORDS[sport] || 'outdoor gear shop'
      const [bathResults, gearResults] = await Promise.all([
        placesSearch('public restroom bathroom', lat, lng, null),
        placesSearch(gearKeyword, lat, lng, null),
      ])
      setNearbyBath(bathResults.slice(0, 6).map(p => ({
        name: p.name, type: '🚻 Public restroom', address: p.vicinity,
        lat: p.geometry?.location?.lat(), lng: p.geometry?.location?.lng(),
      })))
      setNearbyGear(gearResults.slice(0, 6).map(p => ({
        name: p.name,
        type: '🎒 ' + (p.types?.[0]?.replace(/_/g, ' ') || 'gear shop'),
        rating: p.rating ? `★ ${p.rating}` : '',
        address: p.vicinity,
        open: p.opening_hours?.open_now,
        lat: p.geometry?.location?.lat(), lng: p.geometry?.location?.lng(),
      })))
    } catch (e) {} finally { setLoading(false) }
  }

  const openMaps = (name, lat, lng) => {
    if (lat && lng) window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank')
    else window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`, '_blank')
  }

  const handleAddToTrip = (e) => {
    if (isInTrip(spot.id) || spot.isPlaceholder) return
    const rect = e.currentTarget.getBoundingClientRect()
    triggerAnimation?.(rect)
    addToTrip(spot, sport)
    setShowAdded(true)
    setTimeout(() => setShowAdded(false), 2500)
  }

  if (!spot) return null

  const bgColor = SPORT_COLORS[sport] || '#F1EFE8'
  const sent = isSent(spot.id)
  const inTrip = isInTrip(spot.id)

  const NearbyCard = ({ item, category }) => (
    <div style={{ backgroundColor: '#fff', borderRadius: 12, padding: 14, border: '1px solid #e0e0e0', marginBottom: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ flex: 1, marginRight: 10 }}>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#111', marginBottom: 3 }}>{item.name}</div>
          <div style={{ fontSize: 11, color: '#888', marginBottom: 2 }}>{item.type}</div>
          <div style={{ fontSize: 10, color: '#bbb' }}>📍 {item.address}</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          {item.rating && <div style={{ fontSize: 12, color: '#BA7517', marginBottom: 4 }}>{item.rating}</div>}
          {item.open !== undefined && (
            <div style={{ fontSize: 10, fontWeight: 600, color: item.open ? '#2d6a4f' : '#e24b4a' }}>
              {item.open ? '● Open' : '● Closed'}
            </div>
          )}
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => openMaps(item.name, item.lat, item.lng)} style={{
          flex: 1, padding: '8px', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 12,
          backgroundColor: '#f0f0ea', border: '1px solid #ddd', color: '#555',
        }}>🗺️ Directions</button>
        <button
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect()
            triggerAnimation?.(rect)
            addToTrip({ id: `${category}-${item.name}`, name: item.name, sub: item.address, lat: item.lat, lng: item.lng, chips: [item.type], dist: '--', stars: item.rating || '' }, category)
          }}
          style={{
            flex: 1, padding: '8px', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 12,
            backgroundColor: '#1b4332', border: 'none', color: '#95d5b2',
          }}
        >+ Add to trip</button>
      </div>
    </div>
  )

  if (activeCategory) {
    const titles = { conditions: '🌊 Conditions', parking: '🅿️ Parking', food: '🍴 Food & coffee', bathrooms: '🚻 Bathrooms', gear: '🎒 Gear shops' }
    return (
      <div>
        <div style={{ backgroundColor: bgColor, padding: '16px 0 14px', borderRadius: 12, marginBottom: 16 }}>
          <button onClick={() => setActiveCategory(null)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2d6a4f', fontWeight: 600, fontSize: 13, marginBottom: 8, display: 'block' }}>
            ← Back to {spot.name}
          </button>
          <div style={{ fontSize: 20, fontWeight: 700, color: '#111' }}>{titles[activeCategory]}</div>
          <div style={{ fontSize: 12, color: '#666' }}>{spot.name}</div>
        </div>

        {activeCategory === 'conditions' && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
              {[
                { icon: '🌡️', label: 'Temperature', value: conditions?.temp ? `${conditions.temp}°F` : '--', sub: `Feels like ${conditions?.feelsLike || '--'}°F` },
                { icon: '💨', label: 'Wind', value: conditions?.windSpeed ? `${conditions.windSpeed}mph` : '--', sub: `From ${conditions?.windDir || '--'}` },
                { icon: conditions?.icon || '☁️', label: 'Sky', value: conditions?.description || '--', sub: `${conditions?.clouds || '--'}% clouds` },
                { icon: '💧', label: 'Humidity', value: conditions?.humidity ? `${conditions.humidity}%` : '--', sub: 'Current reading' },
              ].map((c, i) => (
                <div key={i} style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e0e0e0', textAlign: 'center' }}>
                  <div style={{ fontSize: 28, marginBottom: 6 }}>{c.icon}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: '#111' }}>{c.value}</div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#999', textTransform: 'uppercase', letterSpacing: 0.5 }}>{c.label}</div>
                  <div style={{ fontSize: 11, color: '#aaa' }}>{c.sub}</div>
                </div>
              ))}
            </div>
            <div style={{ backgroundColor: '#fff', borderRadius: 12, padding: 14, border: '1px solid #e0e0e0' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#999', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 10 }}>Spot tags</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {(spot.chips || []).map((chip, i) => (
                  <span key={i} style={{ backgroundColor: '#f5f5f0', borderRadius: 6, padding: '4px 10px', fontSize: 12, color: '#555' }}>{chip}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeCategory === 'parking' && (
          <div>
            {(spot.park || []).length > 0 ? (spot.park || []).map((p, i) => (
              <div key={i} style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e0e0e0', marginBottom: 8, display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: 13, color: '#888' }}>{p.l}</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#111' }}>{p.v}</span>
              </div>
            )) : (
              <div style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e0e0e0', marginBottom: 8, color: '#888', fontSize: 13 }}>
                No parking info available for this spot.
              </div>
            )}
            <button onClick={() => openMaps(spot.name + ' parking', spot.lat, spot.lng)} style={{
              width: '100%', padding: 14, borderRadius: 10, backgroundColor: '#e8f5e9',
              border: '1px solid #C0DD97', cursor: 'pointer', fontWeight: 600, fontSize: 13, color: '#2d6a4f',
            }}>🗺️ Find parking on Maps →</button>
          </div>
        )}

        {activeCategory === 'food' && (
          <div>
            <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 12 }}>
              {FOOD_FILTERS.map(f => (
                <button key={f.id} onClick={() => { setFoodFilter(f.id); fetchFood(f.id) }} style={{
                  whiteSpace: 'nowrap', padding: '7px 14px', borderRadius: 999, cursor: 'pointer', fontSize: 12, fontWeight: 600,
                  backgroundColor: foodFilter === f.id ? '#1b4332' : '#fff',
                  color: foodFilter === f.id ? '#95d5b2' : '#666',
                  border: `1px solid ${foodFilter === f.id ? '#1b4332' : '#ddd'}`,
                }}>{f.label}</button>
              ))}
            </div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
              {['distance', 'rating'].map(s => (
                <button key={s} onClick={() => { setFoodSort(s); fetchFood(foodFilter) }} style={{
                  flex: 1, padding: '8px', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 12,
                  backgroundColor: foodSort === s ? '#e8f5e9' : '#fff',
                  border: `1px solid ${foodSort === s ? '#2d6a4f' : '#ddd'}`,
                  color: foodSort === s ? '#2d6a4f' : '#888',
                }}>{s === 'distance' ? '📍 Nearest first' : '★ Best rated'}</button>
              ))}
            </div>
            {loading ? <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>Finding nearby food...</div>
              : nearbyFood.length > 0 ? nearbyFood.map((item, i) => <NearbyCard key={i} item={item} category="food" />)
              : <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>No results found nearby</div>}
          </div>
        )}

        {(activeCategory === 'bathrooms' || activeCategory === 'gear') && (() => {
          const items = activeCategory === 'bathrooms' ? nearbyBath : nearbyGear
          return loading
            ? <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>Finding nearby places...</div>
            : items.length > 0
              ? items.map((item, i) => <NearbyCard key={i} item={item} category={activeCategory} />)
              : <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>No results found nearby</div>
        })()}
      </div>
    )
  }

  return (
    <div>
      {showAdded && (
        <div style={{
          position: 'fixed', top: 80, left: '50%', transform: 'translateX(-50%)',
          backgroundColor: '#1b4332', borderRadius: 20, padding: '10px 20px', zIndex: 999,
        }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: '#95d5b2' }}>🗓️ Added to your trip!</span>
        </div>
      )}

      <div style={{ backgroundColor: bgColor, borderRadius: 12, padding: 20, marginBottom: 16 }}>
        <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#2d6a4f', fontWeight: 600, fontSize: 13, marginBottom: 10, display: 'block' }}>
          ← Back
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <span style={{ fontSize: 36 }}>{SPORT_EMOJIS[sport] || '📍'}</span>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#111', marginBottom: 3 }}>{spot.name}</div>
            <div style={{ fontSize: 13, color: '#555' }}>{spot.sub}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <span style={{ backgroundColor: 'rgba(255,255,255,0.75)', borderRadius: 6, padding: '4px 8px', fontSize: 12 }}>📍 {spot.dist}</span>
          {spot.stars && <span style={{ backgroundColor: 'rgba(255,255,255,0.75)', borderRadius: 6, padding: '4px 8px', fontSize: 12 }}>{spot.stars}</span>}
          {sent && <span style={{ backgroundColor: '#e8f5e9', borderRadius: 6, padding: '4px 8px', fontSize: 12, fontWeight: 600, color: '#2d6a4f' }}>✓ Sent</span>}
          {inTrip && <span style={{ backgroundColor: '#E6F1FB', borderRadius: 6, padding: '4px 8px', fontSize: 12, fontWeight: 600, color: '#0C447C' }}>🗓️ In trip</span>}
        </div>
      </div>

      <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase', color: '#999', marginBottom: 12 }}>Explore this spot</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
        {[
          { id: 'conditions', icon: '🌊', label: 'Conditions' },
          { id: 'parking', icon: '🅿️', label: 'Parking' },
          { id: 'food', icon: '🍴', label: 'Food & coffee' },
          { id: 'bathrooms', icon: '🚻', label: 'Bathrooms' },
          { id: 'gear', icon: '🎒', label: 'Gear shops' },
        ].map(cat => (
          <button key={cat.id} onClick={() => setActiveCategory(cat.id)} style={{
            backgroundColor: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e0e0e0',
            display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer', textAlign: 'left',
          }}>
            <span style={{ fontSize: 24 }}>{cat.icon}</span>
            <span style={{ flex: 1, fontSize: 15, fontWeight: 600, color: '#111' }}>{cat.label}</span>
            <span style={{ fontSize: 20, color: '#ccc' }}>›</span>
          </button>
        ))}
      </div>

      <button onClick={() => openMaps(spot.name, spot.lat, spot.lng)} style={{
        width: '100%', backgroundColor: '#e8f5e9', borderRadius: 12, padding: 16,
        border: '1px solid #C0DD97', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16,
      }}>
        <span style={{ fontSize: 24 }}>🗺️</span>
        <span style={{ flex: 1, fontSize: 14, fontWeight: 600, color: '#2d6a4f' }}>Get directions to {spot.name}</span>
        <span style={{ fontSize: 20, color: '#2d6a4f' }}>›</span>
      </button>

      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={() => toggleSent(spot.id)} style={{
          flex: 1, borderRadius: 10, padding: 14, cursor: 'pointer', fontWeight: 600, fontSize: 13,
          backgroundColor: sent ? '#e8f5e9' : '#1b4332',
          color: sent ? '#2d6a4f' : '#fff', border: 'none',
        }}>{sent ? '✓ Sent it!' : 'Mark as sent'}</button>
        <button onClick={handleAddToTrip} style={{
          flex: 1, borderRadius: 10, padding: 14, cursor: 'pointer', fontWeight: 600, fontSize: 13,
          backgroundColor: inTrip ? '#E6F1FB' : '#0d1a0a',
          color: inTrip ? '#0C447C' : '#fff', border: 'none',
        }}>{inTrip ? '✓ In trip' : '+ Add to trip'}</button>
      </div>
    </div>
  )
}
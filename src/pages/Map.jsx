import { useState, useEffect, useRef } from 'react'

const GOOGLE_API_KEY = 'AIzaSyCmQHlfKZlxkpUyYOGDvfwl6pcZieu5SWA'

const CURATED_SPOTS = [
  { id: 'c-trestles', name: 'Trestles (Lowers)', sport: 'surf', sub: 'San Clemente CA · World class point break', lat: 33.3833, lng: -117.5891 },
  { id: 'c-mavericks', name: 'Mavericks', sport: 'surf', sub: 'Half Moon Bay CA · Iconic big wave', lat: 37.4956, lng: -122.5022 },
  { id: 'c-pipeline', name: 'Banzai Pipeline', sport: 'surf', sub: 'Oahu HI', lat: 21.6650, lng: -158.0530 },
  { id: 'c-rincon', name: 'Rincon Point', sport: 'surf', sub: 'Carpinteria CA', lat: 34.3722, lng: -119.4750 },
  { id: 'c-steamer', name: 'Steamer Lane', sport: 'surf', sub: 'Santa Cruz CA', lat: 36.9513, lng: -122.0261 },
  { id: 'c-wedge', name: 'The Wedge', sport: 'surf', sub: 'Newport Beach CA', lat: 33.5996, lng: -117.8819 },
  { id: 'c-yosemite', name: 'Yosemite Valley', sport: 'hike', sub: 'Yosemite NP CA', lat: 37.7459, lng: -119.5332 },
  { id: 'c-grandcanyon', name: 'Grand Canyon', sport: 'hike', sub: 'Grand Canyon NP AZ', lat: 36.1069, lng: -112.1129 },
  { id: 'c-zion', name: 'Zion National Park', sport: 'hike', sub: 'Springdale UT', lat: 37.2982, lng: -113.0263 },
  { id: 'c-joshuatree', name: 'Joshua Tree NP', sport: 'hike', sub: 'Twentynine Palms CA', lat: 33.8734, lng: -115.9010 },
  { id: 'c-arches', name: 'Arches National Park', sport: 'hike', sub: 'Moab UT', lat: 38.7331, lng: -109.5925 },
  { id: 'c-moab', name: 'Slickrock Trail', sport: 'mtb', sub: 'Moab UT', lat: 38.5733, lng: -109.5197 },
  { id: 'c-mammoth-bike', name: 'Mammoth Bike Park', sport: 'mtb', sub: 'Mammoth Lakes CA', lat: 37.6308, lng: -118.9728 },
  { id: 'c-downieville', name: 'Downieville Downhill', sport: 'mtb', sub: 'Sierra City CA', lat: 39.5590, lng: -120.8283 },
  { id: 'c-bentonville', name: 'Bentonville Trails', sport: 'mtb', sub: 'Bentonville AR', lat: 36.3728, lng: -94.2088 },
  { id: 'c-redrocks', name: 'Red Rock Canyon', sport: 'climb', sub: 'Las Vegas NV', lat: 36.1350, lng: -115.4269 },
  { id: 'c-smithrock', name: 'Smith Rock', sport: 'climb', sub: 'Terrebonne OR', lat: 44.3676, lng: -121.1427 },
  { id: 'c-jtree-climb', name: 'Joshua Tree Climbing', sport: 'climb', sub: 'Joshua Tree CA', lat: 34.0136, lng: -116.1669 },
  { id: 'c-yosemite-climb', name: 'Yosemite Climbing', sport: 'climb', sub: 'Yosemite CA', lat: 37.7345, lng: -119.6438 },
  { id: 'c-whitney', name: 'Mt Whitney', sport: 'peak', sub: 'Sierra Nevada · 14,505ft', lat: 36.5786, lng: -118.2922 },
  { id: 'c-rainier', name: 'Mt Rainier', sport: 'peak', sub: 'Cascades WA · 14,411ft', lat: 46.8529, lng: -121.7269 },
  { id: 'c-shasta', name: 'Mt Shasta', sport: 'peak', sub: 'Cascades · 14,179ft', lat: 41.4092, lng: -122.1947 },
  { id: 'c-elbert', name: 'Mt Elbert', sport: 'peak', sub: 'Colorado · 14,440ft', lat: 39.1178, lng: -106.4453 },
  { id: 'c-hood', name: 'Mt Hood', sport: 'peak', sub: 'Cascades OR · 11,249ft', lat: 45.3736, lng: -121.6960 },
  { id: 'c-camp4', name: 'Camp 4 Yosemite', sport: 'camp', sub: 'Yosemite CA', lat: 37.7414, lng: -119.5983 },
  { id: 'c-havasu', name: 'Havasupai', sport: 'camp', sub: 'Supai AZ', lat: 36.2552, lng: -112.6975 },
  { id: 'c-crystalcove', name: 'Crystal Cove', sport: 'camp', sub: 'Newport Beach CA', lat: 33.5664, lng: -117.8297 },
]

const SPORT_CONFIG = {
  surf:  { icon: '🏄', color: '#2563EB', label: 'Surf' },
  mtb:   { icon: '🚵', color: '#16a34a', label: 'MTB' },
  hike:  { icon: '🥾', color: '#65a30d', label: 'Hike' },
  climb: { icon: '🧗', color: '#dc2626', label: 'Climb' },
  peak:  { icon: '🏔️', color: '#7c3aed', label: 'Peaks' },
  camp:  { icon: '⛺', color: '#d97706', label: 'Camp' },
}

const FILTERS = [
  { id: 'all', label: '🗺️ All' },
  { id: 'surf', label: '🏄 Surf' },
  { id: 'mtb', label: '🚵 MTB' },
  { id: 'hike', label: '🥾 Hike' },
  { id: 'climb', label: '🧗 Climb' },
  { id: 'peak', label: '🏔️ Peaks' },
  { id: 'camp', label: '⛺ Camp' },
]

export default function Map() {
  const mapRef = useRef(null)
  const googleMapRef = useRef(null)
  const markersRef = useRef([])
  const infoWindowRef = useRef(null)
  const [filter, setFilter] = useState('all')
  const [sentCurated, setSentCurated] = useState(new Set())
  const [mapLoaded, setMapLoaded] = useState(false)

  const filtered = CURATED_SPOTS.filter(s => filter === 'all' || s.sport === filter)

  const toggleSent = (id) => {
    setSentCurated(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  useEffect(() => {
    if (window.google?.maps) { setMapLoaded(true); return }
    const check = setInterval(() => {
      if (window.google?.maps) { setMapLoaded(true); clearInterval(check) }
    }, 100)
    return () => clearInterval(check)
  }, [])

  useEffect(() => {
    if (!mapLoaded || !mapRef.current) return
    if (!googleMapRef.current) {
      googleMapRef.current = new window.google.maps.Map(mapRef.current, {
        center: { lat: 38.5, lng: -115 },
        zoom: 5,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        styles: [{ featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] }],
      })
      infoWindowRef.current = new window.google.maps.InfoWindow()
    }
  }, [mapLoaded])

  useEffect(() => {
    if (!googleMapRef.current || !mapLoaded) return
    markersRef.current.forEach(m => m.setMap(null))
    markersRef.current = []
    filtered.forEach(spot => {
      const cfg = SPORT_CONFIG[spot.sport] || SPORT_CONFIG.hike
      const sent = sentCurated.has(spot.id)
      const marker = new window.google.maps.Marker({
        position: { lat: spot.lat, lng: spot.lng },
        map: googleMapRef.current,
        title: spot.name,
        label: { text: cfg.icon, fontSize: '16px' },
        icon: {
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: 16,
          fillColor: sent ? cfg.color : '#fff',
          fillOpacity: 1,
          strokeColor: cfg.color,
          strokeWeight: 2.5,
        },
      })
      marker.addListener('click', () => {
        infoWindowRef.current.setContent(`
          <div style="padding:8px;min-width:180px;font-family:sans-serif">
            <div style="font-size:15px;font-weight:700;margin-bottom:4px">${spot.name}</div>
            <div style="font-size:12px;color:#666;margin-bottom:10px">${spot.sub}</div>
            <button id="sent-btn-${spot.id}" style="width:100%;padding:8px;border-radius:8px;border:none;cursor:pointer;font-weight:600;font-size:12px;background:${sentCurated.has(spot.id) ? '#e8f5e9' : '#1b4332'};color:${sentCurated.has(spot.id) ? '#2d6a4f' : '#fff'}">
              ${sentCurated.has(spot.id) ? '✓ Sent -- tap to remove' : '✓ Mark as sent'}
            </button>
          </div>
        `)
        infoWindowRef.current.open(googleMapRef.current, marker)
        setTimeout(() => {
          const btn = document.getElementById(`sent-btn-${spot.id}`)
          if (btn) btn.onclick = () => { toggleSent(spot.id); infoWindowRef.current.close() }
        }, 100)
      })
      markersRef.current.push(marker)
    })
  }, [filter, mapLoaded, sentCurated])

  return (
    <div>
      <h2 style={{ fontSize: 22, fontWeight: 700, color: '#111', marginBottom: 4 }}>Bucket List Map</h2>
      <p style={{ fontSize: 13, color: '#888', marginBottom: 16 }}>Top outdoor destinations across the US -- click any marker to mark as sent</p>
      <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 8, marginBottom: 16 }}>
        {FILTERS.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} style={{
            whiteSpace: 'nowrap', padding: '7px 14px', borderRadius: 999, cursor: 'pointer',
            fontSize: 12, fontWeight: 600,
            backgroundColor: filter === f.id ? '#1b4332' : '#fff',
            color: filter === f.id ? '#95d5b2' : '#555',
            border: `1px solid ${filter === f.id ? '#1b4332' : '#ddd'}`,
          }}>{f.label}</button>
        ))}
      </div>
      <div ref={mapRef} style={{ width: '100%', height: 480, borderRadius: 12, marginBottom: 16, border: '1px solid #e0e0e0' }} />
      {!mapLoaded && <div style={{ textAlign: 'center', padding: 40, color: '#aaa' }}>Loading map...</div>}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
        {Object.entries(SPORT_CONFIG).map(([sport, cfg]) => (
          <div key={sport} style={{ display: 'flex', alignItems: 'center', gap: 5, backgroundColor: '#fff', borderRadius: 6, padding: '4px 10px', border: '1px solid #e0e0e0' }}>
            <div style={{ width: 10, height: 10, borderRadius: 5, backgroundColor: cfg.color }} />
            <span style={{ fontSize: 11, color: '#555', fontWeight: 500 }}>{cfg.icon} {cfg.label}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
        {[
          { value: sentCurated.size, label: 'Spots Sent' },
          { value: CURATED_SPOTS.length - sentCurated.size, label: 'Remaining' },
          { value: CURATED_SPOTS.length, label: 'Total Spots' },
        ].map((s, i) => (
          <div key={i} style={{ backgroundColor: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e0e0e0', textAlign: 'center' }}>
            <div style={{ fontSize: 28, fontWeight: 900, color: '#1b4332' }}>{s.value}</div>
            <div style={{ fontSize: 10, color: '#aaa', textTransform: 'uppercase', letterSpacing: 0.5 }}>{s.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
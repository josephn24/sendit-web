import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { findNearestSurfSpots } from '../SurfSpots'

const AppContext = createContext()
const OPENWEATHER_KEY = '35bf871e40631b503b7a7de6bb339cc9'

export function AppProvider({ children, triggerAnimation }) {
  const [tripSpots, setTripSpots] = useState([])
  const [sentSpots, setSentSpots] = useState(new Set())
  const [searchLocation, setSearchLocationState] = useState(null)
  const [spotsByCategory, setSpotsByCategory] = useState({})
  const [loadingSpots, setLoadingSpots] = useState(false)
  const [conditions, setConditions] = useState({})
  const [loadingConditions, setLoadingConditions] = useState(false)
  const [marineConditions, setMarineConditions] = useState({})
  const cache = useRef({})

  const waitForGoogle = () => new Promise((resolve) => {
    if (window.google?.maps?.places) { resolve(); return }
    const interval = setInterval(() => {
      if (window.google?.maps?.places) { clearInterval(interval); resolve() }
    }, 100)
  })

  const geocode = async (name) => {
    if (cache.current[`geo_${name}`]) return cache.current[`geo_${name}`]
    await waitForGoogle()
    return new Promise((resolve) => {
      const geocoder = new window.google.maps.Geocoder()
      geocoder.geocode({ address: name }, (results, status) => {
        if (status === 'OK' && results[0]) {
          const loc = {
            lat: results[0].geometry.location.lat(),
            lng: results[0].geometry.location.lng(),
          }
          cache.current[`geo_${name}`] = loc
          resolve(loc)
        } else { resolve(null) }
      })
    })
  }

  const fetchConditions = async (lat, lng) => {
    try {
      setLoadingConditions(true)
      const [weatherRes, marineRes] = await Promise.all([
        fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lng}&appid=${OPENWEATHER_KEY}&units=imperial`),
        fetch(`https://marine-api.open-meteo.com/v1/marine?latitude=${lat}&longitude=${lng}&current=wave_height,wave_period,swell_wave_height,swell_wave_period,swell_wave_direction&wind_speed_unit=mph`),
      ])
      const [weatherData, marineData] = await Promise.all([weatherRes.json(), marineRes.json()])
      if (weatherData.main) {
        setConditions({
          temp: Math.round(weatherData.main.temp),
          feelsLike: Math.round(weatherData.main.feels_like),
          humidity: weatherData.main.humidity,
          windSpeed: Math.round(weatherData.wind?.speed || 0),
          windDir: getWindDir(weatherData.wind?.deg || 0),
          description: weatherData.weather?.[0]?.description || '',
          icon: getWeatherIcon(weatherData.weather?.[0]?.main || ''),
          clouds: weatherData.clouds?.all || 0,
        })
      }
      if (marineData?.current) {
        const m = marineData.current
        const swellFt = m.swell_wave_height != null ? (m.swell_wave_height * 3.281).toFixed(1) : null
        const waveFt = m.wave_height != null ? (m.wave_height * 3.281).toFixed(1) : null
        setMarineConditions({
          swellHeight: swellFt, waveHeight: waveFt,
          swellPeriod: m.swell_wave_period ? Math.round(m.swell_wave_period) : null,
          swellDir: m.swell_wave_direction != null ? getWindDir(m.swell_wave_direction) : null,
          hasData: swellFt != null || waveFt != null,
        })
      } else { setMarineConditions({ hasData: false }) }
    } catch (e) {
      setMarineConditions({ hasData: false })
    } finally { setLoadingConditions(false) }
  }

  const getWindDir = (deg) => {
    const dirs = ['N','NE','E','SE','S','SW','W','NW']
    return dirs[Math.round(deg / 45) % 8]
  }

  const getWeatherIcon = (main) => {
    const icons = { Clear:'☀️', Clouds:'☁️', Rain:'🌧️', Drizzle:'🌦️', Thunderstorm:'⛈️', Snow:'❄️', Mist:'🌫️', Fog:'🌫️' }
    return icons[main] || '🌤️'
  }

  const calcDistance = (lat1, lng1, lat2, lng2) => {
    const R = 3958.8
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLng = (lng2 - lng1) * Math.PI / 180
    const a = Math.sin(dLat/2)**2 + Math.cos(lat1*Math.PI/180) * Math.cos(lat2*Math.PI/180) * Math.sin(dLng/2)**2
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  }

  const textSearch = async (query, lat, lng, radiusMeters) => {
    const key = `ts_${query}_${Math.round(lat*10)}_${Math.round(lng*10)}_${radiusMeters}`
    if (cache.current[key]) return cache.current[key]
    await waitForGoogle()
    return new Promise((resolve) => {
      const service = new window.google.maps.places.PlacesService(document.createElement('div'))
      service.textSearch({
        query,
        location: new window.google.maps.LatLng(lat, lng),
        radius: Math.min(radiusMeters, 50000),
      }, (results, status) => {
        const spots = status === window.google.maps.places.PlacesServiceStatus.OK ? results : []
        cache.current[key] = spots
        resolve(spots)
      })
    })
  }

  const nearbySearch = async (keyword, lat, lng, radiusMeters, type) => {
    await waitForGoogle()
    return new Promise((resolve) => {
      const service = new window.google.maps.places.PlacesService(document.createElement('div'))
      const request = {
        location: new window.google.maps.LatLng(lat, lng),
        radius: Math.min(radiusMeters, 50000),
        keyword,
      }
      if (type) request.type = type
      service.nearbySearch(request, (results, status) => {
        resolve(status === window.google.maps.places.PlacesServiceStatus.OK ? results : [])
      })
    })
  }

  const buildSpotFromGoogle = (p, sport, searchLat, searchLng) => {
    const lat = p.geometry?.location?.lat()
    const lng = p.geometry?.location?.lng()
    if (!lat || !lng) return null
    const dist = calcDistance(searchLat, searchLng, lat, lng)
    const distStr = dist < 0.1 ? `${Math.round(dist * 5280)}ft` : `${dist.toFixed(1)}mi`
    return {
      id: p.place_id, name: p.name,
      sub: p.formatted_address || p.vicinity || 'Nearby',
      dist: distStr, stars: p.rating ? `★ ${p.rating}` : '★ --',
      chips: p.rating ? [`★ ${p.rating} (${p.user_ratings_total || 0} reviews)`] : [sport],
      lat, lng, _dist: dist,
    }
  }

  const fetchSpotsForSport = useCallback(async (sport, lat, lng, radiusMiles = 25, climbType = 'indoor') => {
    if (!lat || !lng) return
    setLoadingSpots(true)
    const radiusMeters = Math.round(radiusMiles * 1609.34)
    try {
      let spots = []
      if (sport === 'surf') {
        const surfSpots = findNearestSurfSpots(lat, lng, radiusMiles, 12)
        spots = surfSpots.length === 0
          ? [{ id: 'no-surf', name: 'No surf spots in range', sub: 'Try a coastal city', dist: '--', stars: '', chips: [], isPlaceholder: true }]
          : surfSpots
      } else if (sport === 'climb') {
        const query = climbType === 'indoor' ? 'climbing gym bouldering' : 'outdoor rock climbing crag'
        const BAD = climbType === 'indoor'
          ? ['yoga','pilates','aerial','dance','spin','crossfit','martial','boxing']
          : ['gym','indoor','yoga','shop','store','hotel','restaurant']
        const results = await textSearch(query, lat, lng, radiusMeters)
        spots = results
          .filter(p => !BAD.some(w => p.name.toLowerCase().includes(w)))
          .map(p => buildSpotFromGoogle(p, 'climb', lat, lng)).filter(Boolean)
          .sort((a,b) => a._dist - b._dist).slice(0, 10)
        if (spots.length === 0) spots = [{ id: 'no-climb', name: 'No spots found', sub: 'Try increasing radius', dist: '--', stars: '', chips: [], isPlaceholder: true }]
      } else {
        const queries = {
          snow: 'ski resort snowboard mountain',
          mtb: 'mountain bike trail singletrack',
          hike: 'hiking trail trailhead',
          run: 'trail running path park',
          camp: 'campground camping state park',
        }
        const BAD_WORDS = ['bar','restaurant','grill','yoga','spa','shop','hotel','store']
        const results = await textSearch(queries[sport] || sport, lat, lng, radiusMeters)
        spots = results
          .filter(p => !BAD_WORDS.some(w => p.name.toLowerCase().includes(w)))
          .map(p => buildSpotFromGoogle(p, sport, lat, lng)).filter(Boolean)
          .sort((a,b) => a._dist - b._dist).slice(0, 10)
        if (spots.length === 0) spots = [{ id: 'no-spots', name: 'No spots found nearby', sub: 'Try increasing the radius', dist: '--', stars: '', chips: [], isPlaceholder: true }]
      }
      const key = sport === 'climb' ? `climb-${climbType}` : sport
      setSpotsByCategory(prev => ({ ...prev, [key]: spots }))
    } catch (e) {
      console.log('Spots fetch error:', e)
    } finally { setLoadingSpots(false) }
  }, [])

  const setSearchLocation = useCallback(async (loc, activeSport = 'surf', climbType = 'indoor') => {
    setSearchLocationState(loc)
    let lat = loc.lat, lng = loc.lng
    if (!lat || !lng) {
      const coords = await geocode(loc.name)
      if (coords) { lat = coords.lat; lng = coords.lng; setSearchLocationState({ ...loc, lat, lng }) }
    }
    if (lat && lng) {
      fetchConditions(lat, lng)
      fetchSpotsForSport(activeSport, lat, lng, 25, climbType)
    }
  }, [fetchSpotsForSport])

  const addToTrip = (spot, sport) => {
    if (tripSpots.find(s => s.id === spot.id)) return
    setTripSpots(prev => [...prev, { ...spot, sport }])
  }
  const removeFromTrip = (spotId) => setTripSpots(prev => prev.filter(s => s.id !== spotId))
  const toggleSent = (spotId) => {
    setSentSpots(prev => {
      const next = new Set(prev)
      next.has(spotId) ? next.delete(spotId) : next.add(spotId)
      return next
    })
  }
  const isSent = (spotId) => sentSpots.has(spotId)
  const isInTrip = (spotId) => tripSpots.some(s => s.id === spotId)

  return (
    <AppContext.Provider value={{
      tripSpots, addToTrip, removeFromTrip,
      sentSpots, toggleSent, isSent, isInTrip,
      searchLocation, setSearchLocation,
      spotsByCategory, fetchSpotsForSport, loadingSpots,
      conditions, loadingConditions, marineConditions,
      nearbySearch, triggerAnimation,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  return useContext(AppContext)
}
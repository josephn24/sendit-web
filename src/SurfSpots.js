export const SURF_SPOTS = [
  // ── SOUTHERN CALIFORNIA ──────────────────────────────────────────
  // San Diego County
  { id: 'blacks', name: "Black's Beach", sub: 'Powerful reef break · Advanced', lat: 32.8884, lng: -117.2536, chips: ['Reef break', 'Clothing optional', 'Hike in'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Torrey Pines',v:'$20/day'},{l:'Hike',v:'Steep trail down'}] },
  { id: 'windansea', name: 'Windansea Beach', sub: 'La Jolla · Reef break · Intermediate', lat: 32.8311, lng: -117.2785, chips: ['Reef break', 'Locals', 'La Jolla'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free limited'}] },
  { id: 'la-jolla-cove', name: 'La Jolla Cove', sub: 'La Jolla · Beginner friendly', lat: 32.8508, lng: -117.2727, chips: ['Beach break', 'Protected', 'Scenic'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'ocean-beach-sd', name: 'Ocean Beach Pier', sub: 'San Diego · All levels', lat: 32.7490, lng: -117.2543, chips: ['Pier break', 'Consistent', 'OB locals'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lot',v:'Free'},{l:'Street',v:'Free'}] },
  { id: 'pacific-beach', name: 'Pacific Beach', sub: 'San Diego · Beginner friendly', lat: 32.7974, lng: -117.2519, chips: ['Beach break', 'Beginner', 'Lively'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'mission-beach', name: 'Mission Beach', sub: 'San Diego · All levels', lat: 32.7697, lng: -117.2519, chips: ['Beach break', 'Consistent', 'Crowded'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lots',v:'$10-15/day'}] },
  { id: 'sunset-cliffs', name: 'Sunset Cliffs', sub: 'San Diego · Advanced', lat: 32.7183, lng: -117.2571, chips: ['Reef break', 'Advanced', 'Scenic'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'tourmaline', name: 'Tourmaline Surf Park', sub: 'San Diego · Longboard · All levels', lat: 32.8072, lng: -117.2574, chips: ['Longboard', 'Mellow', 'Surf park'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lot',v:'Free'}] },
  { id: 'cardiff-reef', name: 'Cardiff Reef', sub: 'Cardiff · Reef break · Intermediate', lat: 33.0169, lng: -117.2817, chips: ['Reef break', 'Consistent', 'Cardiff'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Beach lot',v:'$3/hr'}] },
  { id: 'swamis', name: "Swami's", sub: 'Encinitas · Point break · Intermediate', lat: 33.0356, lng: -117.2921, chips: ['Point break', 'Kelp beds', 'Consistent'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free limited'}] },
  { id: 'pipes', name: 'Pipes', sub: 'Cardiff · Reef break · Intermediate', lat: 33.0119, lng: -117.2802, chips: ['Reef break', 'Less crowded', 'Local vibe'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Beach lot',v:'$3/hr'}] },
  { id: 'moonlight', name: 'Moonlight Beach', sub: 'Encinitas · All levels', lat: 33.0536, lng: -117.2935, chips: ['Beach break', 'Family friendly', 'Encinitas'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lot',v:'Free 2hr'}] },
  { id: 'tamarack', name: 'Tamarack Beach', sub: 'Carlsbad · All levels', lat: 33.1425, lng: -117.3436, chips: ['Beach break', 'Consistent', 'Carlsbad'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'oceanside-pier', name: 'Oceanside Pier', sub: 'Oceanside · All levels', lat: 33.1939, lng: -117.3897, chips: ['Pier break', 'Consistent', 'Military town'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Pier lot',v:'$2/hr'}] },
  { id: 'trestles', name: 'Trestles (Lowers)', sub: 'San Clemente · World class · Advanced', lat: 33.3833, lng: -117.5891, chips: ['Point break', 'World class', 'WSL venue'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'San Onofre SP',v:'$15/day'},{l:'Hike in',v:'1.5mi'}] },
  { id: 'uppers', name: 'Uppers (Trestles)', sub: 'San Clemente · Right hand · Intermediate', lat: 33.3855, lng: -117.5903, chips: ['Right point', 'Less crowded', 'Fun waves'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'San Onofre SP',v:'$15/day'}] },
  { id: 'san-onofre', name: 'San Onofre State Beach', sub: 'San Clemente · Longboard · Beginner', lat: 33.3734, lng: -117.5623, chips: ['Longboard', 'Mellow', 'State beach'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach',v:'$15/day'}] },
  { id: 'trail-1', name: 'Trail 1 (San Onofre)', sub: 'San Clemente · Intermediate', lat: 33.3700, lng: -117.5580, chips: ['Beach break', 'Fun', 'Less known'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'San Onofre SP',v:'$15/day'}] },
  { id: 'cotton-point', name: 'Cotton Point', sub: 'San Clemente · Private · Advanced', lat: 33.3769, lng: -117.5814, chips: ['Point break', 'Private beach', 'World class'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Limited access',v:'Private'}] },
  { id: 'salt-creek', name: 'Salt Creek', sub: 'Dana Point · All levels', lat: 33.4717, lng: -117.7311, chips: ['Beach break', 'Reef section', 'Dana Point'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Salt Creek lot',v:'$1/hr'}] },
  { id: 'doheny', name: 'Doheny State Beach', sub: 'Dana Point · Beginner paradise', lat: 33.4625, lng: -117.6847, chips: ['Mellow', 'Beginner', 'State beach'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach',v:'$15/day'}] },
  { id: 'thousand-steps', name: 'Thousand Steps', sub: 'Laguna Beach · Reef · Intermediate', lat: 33.5086, lng: -117.7589, chips: ['Reef break', 'Scenic', 'Steps to beach'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'brooks-street', name: "Brooks Street", sub: 'Laguna Beach · Reef · Intermediate', lat: 33.5378, lng: -117.7836, chips: ['Reef break', 'Local vibe', 'Laguna'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'huntington-pier', name: 'Huntington Beach Pier', sub: 'Surf City USA · All levels', lat: 33.6535, lng: -117.9990, chips: ['Pier break', 'Beach break', 'Surf City'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Pier lot',v:'$3/hr'},{l:'Street',v:'2hr free'}] },
  { id: 'bolsa-chica', name: 'Bolsa Chica State Beach', sub: 'Huntington Beach · Consistent · All levels', lat: 33.7000, lng: -118.0400, chips: ['Beach break', 'Long stretch', 'Consistent'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach',v:'$15/day'}] },
  { id: 'seal-beach-pier', name: 'Seal Beach Pier', sub: 'Seal Beach · All levels', lat: 33.7394, lng: -118.1052, chips: ['Pier break', 'Mellow', 'OC locals'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'seal-beach-jetty', name: 'Seal Beach Jetty', sub: 'Seal Beach · A-frame · Intermediate', lat: 33.7367, lng: -118.1075, chips: ['Jetty break', 'A-frame', 'Good shape'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free 2hr'}] },
  { id: 'blackies', name: "Blackie's", sub: 'Newport Beach · All levels', lat: 33.6189, lng: -117.9289, chips: ['Beach break', 'Consistent', 'Newport'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'newport-pier', name: 'Newport Pier', sub: 'Newport Beach · Intermediate', lat: 33.6085, lng: -117.9283, chips: ['Pier break', 'Beach break', 'Newport'], win: [0,0,0,1,1,1,0,0,0,0,0,0], park: [{l:'Pier lot',v:'$2/hr'}] },
  { id: 'the-wedge', name: 'The Wedge', sub: 'Newport Beach · Expert bodysurf/bodyboard', lat: 33.5996, lng: -117.8819, chips: ['Shore break', 'Massive', 'Expert only'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Balboa lot',v:'$2/hr'}] },
  { id: '54th-street', name: '54th Street', sub: 'Newport Beach · Intermediate', lat: 33.6244, lng: -117.9350, chips: ['Beach break', 'Sandbar', 'Newport'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'el-porto', name: 'El Porto', sub: 'Manhattan Beach · Steep · Intermediate', lat: 33.9072, lng: -118.4192, chips: ['Beach break', 'Steep', 'Consistent'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'2hr free'}] },
  { id: 'manhattan-pier', name: 'Manhattan Beach Pier', sub: 'Manhattan Beach · All levels', lat: 33.8847, lng: -118.4109, chips: ['Pier break', 'Beach break', 'South Bay'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'2hr free'}] },
  { id: 'hermosa', name: 'Hermosa Beach', sub: 'Hermosa Beach · All levels', lat: 33.8622, lng: -118.3995, chips: ['Beach break', 'Lively', 'South Bay'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'redondo-breakwater', name: 'Redondo Breakwater', sub: 'Redondo Beach · Protected · Intermediate', lat: 33.8494, lng: -118.3931, chips: ['Breakwater', 'Protected', 'Fun waves'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Harbor lot',v:'$2/hr'}] },
  { id: 'venice-breakwater', name: 'Venice Breakwater', sub: 'Venice · All levels', lat: 33.9850, lng: -118.4723, chips: ['Breakwater', 'Consistent', 'Venice vibe'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lot 3',v:'$15/day'}] },
  { id: 'malibu-first', name: 'First Point Malibu', sub: 'Malibu · Iconic longboard wave', lat: 34.0359, lng: -118.6761, chips: ['Point break', 'Longboard', 'Iconic'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lot 3',v:'$15/day'},{l:'PCH',v:'Free 2hr'}] },
  { id: 'malibu-second', name: 'Second Point Malibu', sub: 'Malibu · Point break · Intermediate', lat: 34.0363, lng: -118.6780, chips: ['Point break', 'Less crowd', 'Fun'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lot 3',v:'$15/day'}] },
  { id: 'malibu-third', name: 'Third Point Malibu', sub: 'Malibu · Hollow · Advanced', lat: 34.0370, lng: -118.6800, chips: ['Point break', 'Hollow', 'Advanced'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'PCH pullout',v:'Free limited'}] },
  { id: 'pt-dume', name: 'Point Dume', sub: 'Malibu · Reef · Intermediate', lat: 34.0007, lng: -118.8067, chips: ['Reef break', 'Less crowded', 'Hike in'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Westward Beach',v:'$12/day'}] },
  { id: 'zuma', name: 'Zuma Beach', sub: 'Malibu · Beach break · Beginner', lat: 34.0157, lng: -118.8222, chips: ['Beach break', 'Beginner', 'Lifeguards'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'County lots',v:'$15/day'}] },
  { id: 'county-line', name: 'County Line', sub: 'Malibu/Ventura · All levels', lat: 34.0500, lng: -118.9644, chips: ['Beach break', 'Consistent', 'Exposed swell'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'PCH pullout',v:'Free'}] },
  { id: 'leo-carrillo', name: 'Leo Carrillo State Beach', sub: 'Malibu · Reef + beach · All levels', lat: 34.0452, lng: -118.9321, chips: ['Reef', 'Beach break', 'State beach'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach',v:'$15/day'}] },
  { id: 'rincon', name: 'Rincon Point', sub: 'Carpinteria · World class · Advanced', lat: 34.3722, lng: -119.4750, chips: ['Point break', 'World class', 'Long rides'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Rincon lot',v:'Free'}] },
  { id: 'c-street', name: 'C Street (California St)', sub: 'Ventura · Longboard · All levels', lat: 34.2658, lng: -119.3039, chips: ['Point break', 'Longboard', 'Fun'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free 2hr'}] },
  { id: 'emma-wood', name: 'Emma Wood State Beach', sub: 'Ventura · Rivermouth · Intermediate', lat: 34.2903, lng: -119.3236, chips: ['Beach break', 'Rivermouth', 'Ventura'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach',v:'$10/day'}] },
  { id: 'pitas-point', name: 'Pitas Point', sub: 'Ventura · Point break · Advanced', lat: 34.3194, lng: -119.3731, chips: ['Point break', 'Less crowded', 'Advanced'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'PCH pullout',v:'Free'}] },
  { id: 'solimar', name: 'Solimar Beach', sub: 'Ventura · Reef · Intermediate', lat: 34.2383, lng: -119.2058, chips: ['Reef break', 'Less known', 'Good shape'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'PCH pullout',v:'Free'}] },
  { id: 'hobson', name: 'Hobson Beach', sub: 'Ventura · Beach break · All levels', lat: 34.2944, lng: -119.3975, chips: ['Beach break', 'Campground nearby', 'Fun'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'County park',v:'$12/day'}] },
  { id: 'santa-barbara-leadbetter', name: 'Leadbetter Beach', sub: 'Santa Barbara · Beginner', lat: 34.4063, lng: -119.6938, chips: ['Beginner', 'Protected', 'SB classic'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lot',v:'$2/hr'}] },
  { id: 'hammonds', name: "Hammond's Reef", sub: 'Santa Barbara · Reef · Intermediate', lat: 34.4000, lng: -119.6450, chips: ['Reef break', 'Montecito', 'Private access'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Limited',v:'Street'}] },

  // ── CENTRAL CALIFORNIA ───────────────────────────────────────────
  { id: 'jalama', name: 'Jalama Beach', sub: 'Lompoc · Remote · All levels', lat: 34.5033, lng: -120.5030, chips: ['Beach break', 'Remote', 'Windy'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'County park',v:'$10/day'}] },
  { id: 'pismo', name: 'Pismo Beach', sub: 'Pismo Beach · All levels', lat: 35.1428, lng: -120.6413, chips: ['Beach break', 'Central Coast', 'Consistent'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach',v:'$10/day'}] },
  { id: 'shell-beach', name: 'Shell Beach', sub: 'Pismo · Reef · Intermediate', lat: 35.1617, lng: -120.6711, chips: ['Reef break', 'Less crowded', 'Pismo area'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'cayucos-pier', name: 'Cayucos Pier', sub: 'Cayucos · All levels', lat: 35.4430, lng: -120.8933, chips: ['Pier break', 'Consistent', 'Small town vibe'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'morro-bay', name: 'Morro Bay Sandspit', sub: 'Morro Bay · Intermediate', lat: 35.3658, lng: -120.8530, chips: ['Beach break', 'Sandspit', 'Cold water'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State beach',v:'$10/day'}] },
  { id: 'atascadero-beach', name: 'Atascadero State Beach', sub: 'Morro Bay · All levels', lat: 35.3883, lng: -120.8619, chips: ['Beach break', 'Consistent', 'State beach'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach',v:'$10/day'}] },
  { id: 'san-simeon', name: 'San Simeon State Beach', sub: 'San Simeon · Intermediate', lat: 35.6358, lng: -121.1083, chips: ['Beach break', 'Remote', 'Hearst nearby'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State beach',v:'$10/day'}] },
  { id: 'big-sur-sand-dollar', name: 'Sand Dollar Beach', sub: 'Big Sur · All levels', lat: 35.9283, lng: -121.4625, chips: ['Beach break', 'Remote', 'Big Sur'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'USFS lot',v:'$10/day'}] },

  // ── SANTA CRUZ / MONTEREY ────────────────────────────────────────
  { id: 'steamer-lane', name: 'Steamer Lane', sub: 'Santa Cruz · Iconic · Advanced', lat: 36.9513, lng: -122.0261, chips: ['Reef break', 'Advanced', 'Iconic'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'West Cliff Dr',v:'Free street'}] },
  { id: 'the-hook', name: 'The Hook', sub: 'Santa Cruz · Longboard · Intermediate', lat: 36.9508, lng: -121.9738, chips: ['Point break', 'Longboard', 'Mellow'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free 2hr'}] },
  { id: 'pleasure-point', name: 'Pleasure Point', sub: 'Santa Cruz · Reef · Intermediate', lat: 36.9619, lng: -121.9763, chips: ['Point break', 'Reef', 'Consistent'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free 2hr'}] },
  { id: 'capitola', name: 'Capitola Beach', sub: 'Santa Cruz · Beginner', lat: 36.9758, lng: -121.9527, chips: ['Beach break', 'Mellow', 'Beginner'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Capitola lot',v:'$2/hr'}] },
  { id: 'natural-bridges', name: 'Natural Bridges', sub: 'Santa Cruz · All levels', lat: 36.9522, lng: -122.0583, chips: ['Beach break', 'State park', 'Scenic'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State park',v:'$10/day'}] },
  { id: 'four-mile', name: 'Four Mile Beach', sub: 'Santa Cruz · Intermediate', lat: 37.0567, lng: -122.1636, chips: ['Beach break', 'Less crowded', 'Scenic'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Pullout',v:'Free'}] },
  { id: 'scott-creek', name: 'Scott Creek', sub: 'Davenport · All levels', lat: 37.0472, lng: -122.2200, chips: ['Beach break', 'Remote', 'Rivermouth'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Pullout',v:'Free'}] },
  { id: 'mavericks', name: 'Mavericks', sub: 'Half Moon Bay · Big wave · Expert only', lat: 37.4956, lng: -122.5022, chips: ['Big wave', 'Expert only', 'Iconic'], win: [0,0,0,0,0,0,1,1,1,0,0,0], park: [{l:'Pillar Point',v:'Free'}] },
  { id: 'montara', name: 'Montara State Beach', sub: 'Montara · Intermediate', lat: 37.5378, lng: -122.5147, chips: ['Beach break', 'Powerful', 'Cold'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State beach',v:'Free'}] },

  // ── SAN FRANCISCO / NORTH ────────────────────────────────────────
  { id: 'linda-mar', name: 'Linda Mar (Pacifica)', sub: 'Pacifica · All levels · Beginner friendly', lat: 37.5869, lng: -122.4972, chips: ['Beach break', 'Consistent', 'Beginner OK'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Linda Mar lot',v:'Free'}] },
  { id: 'rockaway', name: 'Rockaway Beach', sub: 'Pacifica · Intermediate', lat: 37.6128, lng: -122.4880, chips: ['Beach break', 'Protected', 'Pacifica'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'ocean-beach-sf', name: 'Ocean Beach SF', sub: 'San Francisco · Advanced · Powerful', lat: 37.7608, lng: -122.5094, chips: ['Beach break', 'Powerful', 'Cold water'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Street',v:'Free'},{l:'Balboa lot',v:'Free'}] },
  { id: 'fort-point', name: 'Fort Point', sub: 'San Francisco · Advanced · Under GG Bridge', lat: 37.8103, lng: -122.4769, chips: ['Reef break', 'Expert', 'Under GG Bridge'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Fort Point lot',v:'Free'}] },
  { id: 'bolinas', name: 'Bolinas Beach', sub: 'Bolinas · All levels · Mellow', lat: 37.9086, lng: -122.6861, chips: ['Beach break', 'Mellow', 'Local vibe'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'stinson', name: 'Stinson Beach', sub: 'Stinson Beach · Beginner friendly', lat: 37.8961, lng: -122.6461, chips: ['Beach break', 'Beginner', 'Scenic'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach lot',v:'Free'}] },
  { id: 'dillon-beach', name: 'Dillon Beach', sub: 'Tomales · Intermediate', lat: 38.2386, lng: -122.9578, chips: ['Beach break', 'Remote', 'Marin county'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Private lot',v:'$10/day'}] },
  { id: 'bodega-bay', name: 'Salmon Creek (Bodega)', sub: 'Bodega Bay · Intermediate', lat: 38.3469, lng: -123.0628, chips: ['Beach break', 'Exposed', 'Cold water'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State beach',v:'$8/day'}] },

  // ── NORTH CALIFORNIA ─────────────────────────────────────────────
  { id: 'fort-bragg', name: "Glass Beach (Fort Bragg)", sub: 'Fort Bragg · Intermediate', lat: 39.4458, lng: -123.8147, chips: ['Beach break', 'Remote', 'Glass beach'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'shelter-cove', name: 'Shelter Cove', sub: 'Humboldt · Advanced', lat: 40.0261, lng: -124.0675, chips: ['Remote', 'Advanced', 'Humboldt'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'trinidad', name: 'Trinidad State Beach', sub: 'Trinidad · Intermediate', lat: 41.0572, lng: -124.1467, chips: ['Beach break', 'Scenic', 'North CA'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State beach',v:'Free'}] },
  { id: 'crescent-city', name: 'Crescent City', sub: 'Del Norte · All levels', lat: 41.7558, lng: -124.2022, chips: ['Beach break', 'Cold water', 'Far north'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free'}] },

  // ── OREGON ───────────────────────────────────────────────────────
  { id: 'brookings', name: 'Brookings Beach', sub: 'Brookings OR · Intermediate', lat: 42.0522, lng: -124.2817, chips: ['Beach break', 'Southern OR', 'Consistent'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'gold-beach', name: 'Gold Beach', sub: 'Gold Beach OR · All levels', lat: 42.4075, lng: -124.4239, chips: ['Beach break', 'Rivermouth', 'Oregon'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'bandon', name: 'Bandon Beach', sub: 'Bandon OR · Intermediate', lat: 43.1189, lng: -124.4406, chips: ['Beach break', 'Sea stacks', 'Scenic'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State park',v:'Free'}] },
  { id: 'coos-bay', name: 'Bastendorff Beach', sub: 'Coos Bay OR · Intermediate', lat: 43.3533, lng: -124.3725, chips: ['Beach break', 'Consistent', 'Coos Bay'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'County park',v:'$5/day'}] },
  { id: 'florence', name: 'South Jetty Florence', sub: 'Florence OR · Intermediate', lat: 43.9617, lng: -124.1983, chips: ['Jetty break', 'Consistent', 'Florence'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State park',v:'Free'}] },
  { id: 'newport-or', name: 'Agate Beach Newport', sub: 'Newport OR · All levels', lat: 44.6650, lng: -124.0622, chips: ['Beach break', 'Consistent', 'Newport OR'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'State beach',v:'Free'}] },
  { id: 'lincoln-city', name: 'Lincoln City Beach', sub: 'Lincoln City OR · All levels', lat: 44.9578, lng: -124.0117, chips: ['Beach break', 'Consistent', 'Lincoln City'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'shorty', name: "Short Sands Shortys", sub: 'Arch Cape OR · All levels', lat: 45.7614, lng: -123.9644, chips: ['Beach break', 'Protected', 'Consistent'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Oswald West SP',v:'Free'}] },
  { id: 'cannon-beach', name: 'Cannon Beach', sub: 'Cannon Beach OR · Intermediate', lat: 45.8918, lng: -123.9615, chips: ['Beach break', 'Cold water', 'Scenic'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Public lots',v:'Free'}] },
  { id: 'seaside-or', name: 'Seaside Cove', sub: 'Seaside OR · All levels', lat: 45.9934, lng: -123.9230, chips: ['Beach break', 'Consistent', 'Seaside'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },

  // ── WASHINGTON ───────────────────────────────────────────────────
  { id: 'westport', name: 'Westport Beach', sub: 'Westport WA · Intermediate', lat: 46.9019, lng: -124.1044, chips: ['Beach break', 'Exposed', 'Washington'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State park',v:'$10/day'}] },
  { id: 'grayland', name: 'Grayland Beach', sub: 'Grayland WA · Intermediate', lat: 46.7808, lng: -124.0933, chips: ['Beach break', 'Consistent', 'Washington'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State beach',v:'$10/day'}] },
  { id: 'la-push', name: "La Push First Beach", sub: 'La Push WA · Advanced', lat: 47.9097, lng: -124.6367, chips: ['Beach break', 'Powerful', 'Olympic Peninsula'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Quileute tribal lot',v:'$5/day'}] },
  { id: 'kalaloch', name: 'Kalaloch Beach', sub: 'Olympic NP WA · Advanced', lat: 47.6075, lng: -124.3717, chips: ['Beach break', 'Remote', 'Olympic NP'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'NP lot',v:'$35/week'}] },

  // ── HAWAII ────────────────────────────────────────────────────────
  { id: 'pipeline', name: 'Banzai Pipeline', sub: "Oahu North Shore · Expert only · World's best", lat: 21.6650, lng: -158.0530, chips: ['Reef break', 'Expert only', 'Iconic'], win: [0,0,0,0,0,0,1,1,1,0,0,0], park: [{l:'Street',v:'Free limited'}] },
  { id: 'sunset-hi', name: 'Sunset Beach', sub: 'Oahu North Shore · Advanced', lat: 21.6786, lng: -158.0497, chips: ['Beach break', 'Advanced', 'Big wave season'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'waimea', name: 'Waimea Bay', sub: 'Oahu North Shore · Expert only · Big wave', lat: 21.6419, lng: -158.0655, chips: ['Big wave', 'Shore break', 'Iconic'], win: [0,0,0,0,0,0,1,1,1,0,0,0], park: [{l:'Beach park',v:'Free'}] },
  { id: 'haleiwa', name: 'Haleiwa Ali\'i Beach', sub: 'Oahu North Shore · Intermediate', lat: 21.5933, lng: -158.1086, chips: ['Reef break', 'Contest site', 'North Shore'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Beach park',v:'Free'}] },
  { id: 'laniakea', name: "Laniakea (Turtle Beach)", sub: 'Oahu · Intermediate', lat: 21.6294, lng: -158.0728, chips: ['Reef break', 'Turtles', 'North Shore'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'waikiki', name: 'Waikiki Beach', sub: 'Oahu · Beginner paradise', lat: 21.2766, lng: -157.8297, chips: ['Reef break', 'Mellow', 'Beginner paradise'], win: [1,1,0,0,0,1,1,1,1,0,0,1], park: [{l:'Street',v:'Metered'}] },
  { id: 'ala-moana', name: "Ala Moana Bowls", sub: 'Oahu · Advanced', lat: 21.2886, lng: -157.8528, chips: ['Reef break', 'Advanced', 'Honolulu'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Beach park',v:'Free'}] },
  { id: 'diamond-head', name: 'Diamond Head', sub: 'Oahu · Intermediate', lat: 21.2544, lng: -157.8019, chips: ['Reef break', 'Consistent', 'Scenic'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'honolua-bay', name: 'Honolua Bay', sub: 'Maui · World class · Advanced', lat: 21.0100, lng: -156.6433, chips: ['Point break', 'World class', 'Winter only'], win: [0,0,0,0,0,1,1,1,1,0,0,0], park: [{l:'Roadside',v:'Free'}] },
  { id: 'hookipa', name: "Hookipa Beach", sub: 'Maui · Advanced · Windswell', lat: 20.9381, lng: -156.3453, chips: ['Reef break', 'Advanced', 'Windswell'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Beach park',v:'Free'}] },
  { id: 'lahaina-breaks', name: "Lahaina Breakwall", sub: 'Maui · Beginner friendly', lat: 20.8751, lng: -156.6825, chips: ['Reef break', 'Beginner', 'Lahaina'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Harbor lot',v:'$2/hr'}] },
  { id: 'hanalei', name: 'Hanalei Bay', sub: 'Kauai · All levels · Scenic', lat: 22.2044, lng: -159.5017, chips: ['Beach break', 'Scenic', 'Kauai'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Beach park',v:'Free'}] },
  { id: 'poipu', name: "Po'ipū Beach", sub: 'Kauai · Beginner friendly', lat: 21.8728, lng: -159.4572, chips: ['Beach break', 'Beginner', 'South Kauai'], win: [1,1,1,1,0,0,0,0,1,1,1,1], park: [{l:'Beach park',v:'Free'}] },

  // ── FLORIDA ───────────────────────────────────────────────────────
  { id: 'sebastian-inlet', name: 'Sebastian Inlet', sub: 'Brevard · Best in FL · Intermediate', lat: 27.8597, lng: -80.4497, chips: ['Inlet break', 'Best in FL', 'Consistent'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State park',v:'$8/day'}] },
  { id: 'cocoa-beach', name: 'Cocoa Beach Pier', sub: 'Cocoa Beach · All levels', lat: 28.3322, lng: -80.6081, chips: ['Beach break', 'Warm water', 'Space Coast'], win: [0,0,0,1,1,1,1,1,0,0,0,0], park: [{l:'Pier lot',v:'Free'}] },
  { id: 'new-smyrna', name: 'New Smyrna Beach', sub: 'New Smyrna · All levels', lat: 29.0258, lng: -80.9273, chips: ['Beach break', 'Consistent', 'NSB'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Beach lots',v:'$10/day'}] },
  { id: 'ponce-inlet', name: 'Ponce Inlet', sub: 'Ponce Inlet · Intermediate', lat: 29.0825, lng: -80.9333, chips: ['Inlet break', 'Consistent', 'Daytona area'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'jax-beach', name: 'Jacksonville Beach', sub: 'Jacksonville · All levels', lat: 30.2825, lng: -81.3939, chips: ['Beach break', 'Consistent', 'North FL'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Beach lots',v:'$5/day'}] },
  { id: 'flagler-beach', name: 'Flagler Beach Pier', sub: 'Flagler Beach · All levels', lat: 29.4725, lng: -81.1281, chips: ['Pier break', 'Consistent', 'Flagler'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'south-beach-miami', name: 'South Beach Miami', sub: 'Miami Beach · Beginner', lat: 25.7907, lng: -80.1300, chips: ['Beach break', 'Warm water', 'South Beach'], win: [0,0,0,0,1,1,1,0,0,0,0,0], park: [{l:'Meters',v:'$4/hr'}] },
  { id: 'fort-pierce', name: 'Fort Pierce Inlet', sub: 'Fort Pierce · Intermediate', lat: 27.4636, lng: -80.2928, chips: ['Inlet break', 'Consistent', 'Treasure Coast'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'State park',v:'$6/day'}] },
  { id: 'lantana', name: 'Lantana Beach', sub: 'Palm Beach · All levels', lat: 26.5875, lng: -80.0525, chips: ['Beach break', 'Palm Beach', 'Consistent'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },

  // ── EAST COAST ────────────────────────────────────────────────────
  { id: 'hatteras', name: 'Cape Hatteras', sub: 'OBX NC · Advanced · Powerful', lat: 35.2271, lng: -75.5277, chips: ['Beach break', 'Powerful', 'OBX'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'National seashore',v:'Free'}] },
  { id: 'nags-head', name: 'Nags Head', sub: 'OBX NC · All levels', lat: 35.9571, lng: -75.6244, chips: ['Beach break', 'Consistent', 'OBX'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'kill-devil-hills', name: 'Kill Devil Hills', sub: 'OBX NC · All levels', lat: 36.0308, lng: -75.6783, chips: ['Beach break', 'Consistent', 'OBX'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'folly-beach', name: 'Folly Beach', sub: 'Charleston SC · All levels', lat: 32.6554, lng: -79.9400, chips: ['Beach break', 'Warm water', 'Charleston'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Beach lots',v:'$10/day'}] },
  { id: 'va-beach', name: 'Virginia Beach', sub: 'Virginia Beach · All levels', lat: 36.8529, lng: -75.9780, chips: ['Beach break', 'Consistent', 'VA Beach'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Beach lots',v:'$5-10/day'}] },
  { id: 'ocean-city-md', name: 'Ocean City Maryland', sub: 'Ocean City MD · All levels', lat: 38.3365, lng: -75.0849, chips: ['Beach break', 'Summer surf', 'Mid-Atlantic'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Beach lots',v:'Paid'}] },
  { id: 'asbury-park', name: 'Asbury Park', sub: 'NJ · All levels', lat: 40.2205, lng: -74.0121, chips: ['Beach break', 'NJ surf scene', 'Consistent'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Beach lots',v:'$10/day'}] },
  { id: 'manasquan', name: 'Manasquan Inlet', sub: 'NJ · Intermediate', lat: 40.1017, lng: -74.0333, chips: ['Inlet break', 'Consistent', 'NJ classic'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Lots',v:'Paid'}] },
  { id: 'long-beach-ny', name: 'Long Beach NY', sub: 'Long Island · All levels', lat: 40.5884, lng: -73.6579, chips: ['Beach break', 'NYC area', 'Accessible'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'City lots',v:'$10/day'}] },
  { id: 'rockaway-ny', name: 'Rockaway Beach', sub: 'Queens NY · All levels', lat: 40.5806, lng: -73.8247, chips: ['Beach break', 'NYC surf', 'Subway access'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lots',v:'$10/day'}] },
  { id: 'ditch-plains', name: 'Ditch Plains Montauk', sub: 'Montauk NY · All levels', lat: 41.0484, lng: -71.9355, chips: ['Beach break', 'Consistent', 'Hamptons'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'County park',v:'$20/day'}] },
  { id: 'rhode-island-ruggles', name: 'Ruggles Ave', sub: 'Newport RI · Advanced', lat: 41.4656, lng: -71.3253, chips: ['Reef break', 'Advanced', 'Newport RI'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'Street',v:'Metered'}] },
  { id: 'narragansett', name: 'Narragansett Town Beach', sub: 'Narragansett RI · All levels', lat: 41.4281, lng: -71.4558, chips: ['Beach break', 'Consistent', 'Rhode Island'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Town lot',v:'$10/day'}] },
  { id: 'newport-ri', name: 'First Beach Newport', sub: 'Newport RI · All levels', lat: 41.4831, lng: -71.3067, chips: ['Beach break', 'Consistent', 'Newport RI'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Lots',v:'$10/day'}] },
  { id: 'wellfleet', name: 'Wellfleet Cape Cod', sub: 'Cape Cod MA · Intermediate', lat: 41.9281, lng: -70.0328, chips: ['Beach break', 'Cape Cod', 'Cold water'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'National seashore',v:'$25/week'}] },
  { id: 'marconi-beach', name: 'Marconi Beach', sub: 'Cape Cod MA · Intermediate', lat: 41.8797, lng: -69.9700, chips: ['Beach break', 'Powerful', 'Cape Cod'], win: [0,0,0,0,1,1,1,1,0,0,0,0], park: [{l:'National seashore',v:'$25/week'}] },

  // ── GULF COAST ────────────────────────────────────────────────────
  { id: 'south-padre', name: 'South Padre Island', sub: 'Texas · All levels', lat: 26.1153, lng: -97.1678, chips: ['Beach break', 'Texas surf', 'Warm water'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Street',v:'Free'}] },
  { id: 'galveston', name: 'Galveston Seawall', sub: 'Galveston TX · Beginner', lat: 29.2986, lng: -94.7842, chips: ['Beach break', 'Gulf swell', 'Beginner'], win: [0,0,0,1,1,1,1,0,0,0,0,0], park: [{l:'Seawall lots',v:'$5/day'}] },
];

const calcDist = (lat1, lng1, lat2, lng2) => {
  const R = 3958.8;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLng = (lng2 - lng1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLng/2) * Math.sin(dLng/2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
};

export const findNearestSurfSpots = (lat, lng, radiusMiles = 50, limit = 12) => {
  return SURF_SPOTS
    .map(spot => ({ ...spot, _dist: calcDist(lat, lng, spot.lat, spot.lng) }))
    .filter(spot => spot._dist <= radiusMiles)
    .sort((a, b) => a._dist - b._dist)
    .slice(0, limit)
    .map(spot => {
      const d = spot._dist;
      return { ...spot, dist: d < 0.1 ? `${Math.round(d * 5280)}ft` : `${d.toFixed(1)}mi` };
    });
};

/* data.js - content payload for each phenomenon */
const CONTENT = {
  "solar_wind": {
    "title": "Solar Wind",
    "intro": "A steady stream of charged particles (plasma) flowing out from the Sun. It shapes the space around planets.",
    "video": "videos/solar_wind.mp4",
    "nasa_fact": "Solar wind speeds vary from ~300 to 800 km/s and are shaped by coronal holes and active regions.",
    "impact": ["Can buffets Earth's magnetosphere and lead to auroras.","Changes satellite drag slightly at LEO altitudes."],
    "fun": "If the Sun blew a stronger wind for a day, what color would you paint a spaceship to protect it?"
  },
  "solar_storms": {
    "title": "Solar Storms (Geomagnetic Storms)",
    "intro": "When the Sun sends a gust of plasma and magnetic fields strong enough to disturb Earth's magnetosphere.",
    "video": "videos/solar_storms.mp4",
    "nasa_fact": "Geomagnetic storms can cause currents in the ground and impact power grids.",
    "impact": ["Can produce beautiful auroras far from the poles.","May induce currents that affect power systems."],
    "fun": "If you could see the aurora in your city, what would you tell your friends?"
  },
  "solar_flares": {
    "title": "Solar Flares",
    "intro": "Sudden bright flashes of energy from the Sun that send X-rays and UV light racing toward Earth.",
    "video": "videos/solar_flares.mp4",
    "nasa_fact": "Solar flares travel at the speed of light and affect Earth's dayside ionosphere immediately.",
    "impact": ["Can cause radio blackouts for HF communications.","Can increase ionization in the atmosphere briefly."],
    "fun": "Draw a superhero that protects radios during solar flares — what power would they have?"
  },
  "cme": {
    "title": "Coronal Mass Ejections (CMEs)",
    "intro": "Huge clouds of solar plasma and magnetic field launched into space — sometimes headed toward Earth.",
    "video": "videos/cme.mp4",
    "nasa_fact": "Fast CMEs can reach Earth in 15–18 hours; forecasters use coronagraph images to track them.",
    "impact": ["The magnetic fields in CMEs are key to how strongly they interact with Earth.","Can produce strong geomagnetic storms if directed toward Earth."],
    "fun": "If a CME were a bubble, what would you call it and why?"
  },
  "radiation_belts": {
    "title": "Radiation Belts",
    "intro": "Rings of energetic electrons and protons trapped by Earth's magnetic field. They can change quickly and affect spacecraft electronics.",
    "video": "videos/radiation_belts.mp4",
    "nasa_fact": "The Van Allen belts contain high-energy electrons that can cause deep dielectric charging on satellites.",
    "impact": ["Can damage satellite electronics over time.","Can be a hazard for astronauts in some orbits."],
    "fun": "How would you design a toy that can survive inside the Van Allen belts?"
  },
  "auroras": {
    "title": "Auroras",
    "intro": "Light shows near the poles produced when energetic particles strike the upper atmosphere.",
    "video": "videos/auroras.mp4",
    "nasa_fact": "Auroras typically form 80–500 km above Earth and are caused by charged particles colliding with gas atoms.",
    "impact": ["A stunning sky show — but also signals energetic processes in space.","Associated with ionospheric currents that affect communications."],
    "fun": "If auroras could sing, what song would you hear?"
  },
  "quiz": [
    {
      "title": "Quiz",
      "question": "Which space weather event can cause a radio blackout on the dayside of Earth?",
      "options": ["Solar Wind", "Solar Flare", "Radiation Belts"],
      "answer": 1,
      "explain": "Solar flares emit X-rays that enhance the D-layer and absorb HF radio waves."
    },
    {
      "title": "Quiz",
      "question": "What typically causes beautiful auroras near the poles?",
      "options": ["Energetic particles from the Sun", "Gravitational waves", "Volcanic ash in the atmosphere"],
      "answer": 0,
      "explain": "Auroras are produced when energetic charged particles collide with Earth's upper atmosphere, exciting atoms which emit light."
    },
    {
      "title": "Quiz",
      "question": "Which region contains energetic electrons that can damage satellites over time?",
      "options": ["Troposphere", "Radiation Belts", "Magnetopause"],
      "answer": 1,
      "explain": "The Van Allen radiation belts contain energetic particles that can affect spacecraft electronics."
    },
    {
      "title": "Quiz",
      "question": "Which solar phenomenon is a huge cloud of plasma and magnetic field launched into space?",
      "options": ["Solar Wind", "Solar Flare", "Coronal Mass Ejection (CME)"],
      "answer": 2,
      "explain": "A CME is a large ejection of plasma and magnetic field from the Sun."
    }
  ]
};

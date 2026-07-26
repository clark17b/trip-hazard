import { useState } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'

const defaultIcon = L.icon({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
})

function App() {
  const [selectedYear, setSelectedYear] = useState('All')
  const trips = [
    {
      id: 1,
      title: 'Dengue in Koh Kood',
      year: 2026,
      month: 'May',
      people: ['Nok'],
      color: 'crimson',
      notes: 'Scuba dive cert and thinking I got Dengue Fever',
      stops: [
        { name: 'Pensacola', coords: [30.42, -87.22] },
        { name: 'Dallas', coords: [32.78, -96.80] },
        { name: 'Hong Kong', coords: [22.32, 114.17] },
        { name: 'Bangkok', coords: [13.76, 100.50] },
        { name: 'Koh Kood', coords: [11.66, 102.55] },
      ],
    },
    {
      id: 2,
      title: 'Van Delivery',
      year: 2026,
      month: 'June',
      people: ['Nok', 'Elias', 'Mom', 'Jack', 'Tante', 'Aunty K', 'Tootoo', 'Grandma Kathy'],
      color: 'royalblue',
      notes: 'Nok met the fam, first cold-water dive, Mom moved to Bend, World Cup on the whole time',
      stops: [
        { name: 'Pensacola', coords: [30.42, -87.22] },
        { name: 'Denver', coords: [39.74, -104.99] },
        { name: 'Glacier NP', coords: [48.70, -113.72] },
        { name: 'Spokane', coords: [47.66, -117.43] },
        { name: 'Olympia', coords: [47.04, -122.90] },
        { name: 'Bend', coords: [44.06, -121.31] },
      ],
    },
    {
      id: 3,
      title: 'LA Weekend',
      year: 2026,
      month: 'March',
      people: ['Nok'],
      color: 'darkorange',
      notes: 'Nok fell asleep during the planetarium show, Hollywood, homeless bridge fire, Santa Monica',
      stops: [
        { name: 'Pensacola', coords: [30.42, -87.22] },
        { name: 'Dallas', coords: [32.78, -96.80] },
        { name: 'Los Angeles', coords: [34.05, -118.24] },
      ],
    },
    {
      id: 4,
      title: '3 Gen Camping',
      year: 2025,
      month: 'June–July',
      color: 'seagreen',
      people: ['Dad', 'Grandpa'],
      notes: 'Dad, grandpa, and I. NM camping, off-roading, hiking, living minimal in nature, deer sheds',
      stops: [
        { name: 'Bloomington, IN', coords: [39.17, -86.53] },
        { name: 'Santa Fe', coords: [35.69, -105.94] },
        { name: 'Taos', coords: [36.41, -105.57] },
        { name: 'Albuquerque', coords: [35.08, -106.65] },
        { name: 'Great Sand Dunes NP', coords: [37.79, -105.51] },
        { name: 'Rocky Mountain NP', coords: [40.34, -105.68] },
        { name: 'Bloomington, IN', coords: [39.17, -86.53] },
      ],
    },
  ]

  const filteredTrips =
    selectedYear === 'All'
      ? trips
      : trips.filter((trip) => trip.year === Number(selectedYear))

  return (
    <div>
      <h1>Trip Hazard</h1>

      <div>
        <label>Filter by year: </label>
        <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
          <option value="All">All</option>
          <option value="2026">2026</option>
          <option value="2025">2025</option>
        </select>
        <p>Currently showing: {selectedYear}</p>
      </div>

      <MapContainer center={[20, 0]} zoom={2} style={{ height: '500px', width: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {filteredTrips.map((trip) => (
          <Polyline
            key={`line-${trip.id}`}
            positions={trip.stops.map((stop) => stop.coords)}
            color={trip.color}
          />
        ))}

        {filteredTrips.map((trip) =>
          trip.stops.map((stop) => (
            <Marker key={`${trip.id}-${stop.name}`} position={stop.coords} icon={defaultIcon}>
              <Popup>
                <strong>{stop.name}</strong>
                <br />
                {trip.title} ({trip.month} {trip.year})
              </Popup>
            </Marker>
          ))
        )}
      </MapContainer>

      {filteredTrips.map((trip) => (
        <div key={trip.id}>
          <h2>{trip.title}</h2>
          <p>{trip.month} {trip.year}</p>
          <p>Stops: {trip.stops.map((stop) => stop.name).join(' → ')}</p>
          <p>{trip.notes}</p>
        </div>
      ))}
    </div>
  )
}

export default App
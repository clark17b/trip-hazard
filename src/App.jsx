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
  const trips = [
    {
      id: 1,
      title: 'Dengue in Koh Kood',
      year: 2026,
      month: 'May',
      notes: 'Scuba dive cert and thinking I got Dengue Fever',
      stops: [
        { name: 'Pensacola', coords: [30.42, -87.22] },
        { name: 'Dallas', coords: [32.78, -96.80] },
        { name: 'Hong Kong', coords: [22.32, 114.17] },
        { name: 'Bangkok', coords: [13.76, 100.50] },
        { name: 'Koh Kood', coords: [11.66, 102.55] },
      ],
      color: 'crimson'
    },
    {
      id: 2,
      title: 'Van Delivery',
      year: 2026,
      month: 'June',
      notes: 'Nok met the fam, first cold-water dive, Mom moved to Bend, World Cup on the whole time',
      stops: [
        { name: 'Pensacola', coords: [30.42, -87.22] },
        { name: 'Denver', coords: [39.74, -104.99] },
        { name: 'Glacier NP', coords: [48.70, -113.72] },
        { name: 'Spokane', coords: [47.66, -117.43] },
        { name: 'Olympia', coords: [47.04, -122.90] },
        { name: 'Bend', coords: [44.06, -121.31] },
      ],
      color: 'royalblue'
    },
    {
      id: 3,
      title: 'LA Weekend',
      year: 2026,
      month: 'March',
      notes: 'Nok fell asleep during the planetarium show, Hollywood, homeless bridge fire, Santa Monica',
      stops: [
        { name: 'Pensacola', coords: [30.42, -87.22] },
        { name: 'Dallas', coords: [32.78, -96.80] },
        { name: 'Los Angeles', coords: [34.05, -118.24] },
      ],
      color: 'darkorange',
    },
  ]

  return (
    <div>
      <h1>Trip Hazard</h1>

      <MapContainer center={[20, 0]} zoom={2} style={{ height: '500px', width: '100%' }}>
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {trips.map((trip) => (
          <Polyline
            key={`line-${trip.id}`}
            positions={trip.stops.map((stop) => stop.coords)}
            color={trip.color}
          />
        ))}

        {trips.map((trip) =>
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

      {trips.map((trip) => (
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
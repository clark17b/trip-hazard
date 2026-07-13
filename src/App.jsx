function App() {
  const trips = [
    {
      id: 1,
      title: 'Dengue in Koh Kood',
      year: 2026,
      month: 'May',
      route: 'Pcola → Dallas → HK → BKK → Koh Kood → BKK → HK → Dallas → Pcola',
      notes: 'Scuba dive cert and thinking I got Dengue Fever',
    },
    {
      id: 2,
      title: 'Van Delivery',
      year: 2026,
      month: 'June',
      route: 'Pcola → Denver → Glacier NP → Spokane → Olympia → Bend → home',
      notes: 'Nok met the fam, first cold-water dive, Mom moved to Bend, World Cup on the whole time',
    },
    {
      id: 3,
      title: 'LA Weekend',
      year: 2026,
      month: 'March',
      route: 'Pcola → Dallas → LA → Dallas → Pcola',
      notes: 'Nok fell asleep during the planetarium show, Hollywood, homeless bridge fire, Santa Monica',
    },
  ]

  return (
    <div>
      <h1>Trip Hazard</h1>
      {trips.map((trip) => (
        <div key={trip.id}>
          <h2>{trip.title}</h2>
          <p>{trip.month} {trip.year}</p>
          <p>Route: {trip.route}</p>
          <p>{trip.notes}</p>
        </div>
      ))}
    </div>
  )
}

export default App
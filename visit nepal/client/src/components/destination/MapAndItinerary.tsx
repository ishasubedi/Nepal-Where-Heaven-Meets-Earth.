import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import type { DestinationDetail } from '../../data/mockDestinationDolpo'

export default function MapAndItinerary({ d }: { d: DestinationDetail }) {
  return (
    <section id="map" className="px-8 md:px-16 py-20 bg-everest-700/20">
      <h2 className="font-display text-h2 mb-8">Map & suggested route</h2>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="rounded-xl overflow-hidden h-[380px] border border-snow-50/10">
          <MapContainer
            center={[d.coordinates.lat, d.coordinates.lng]}
            zoom={9}
            style={{ height: '100%', width: '100%' }}
          >
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={[d.coordinates.lat, d.coordinates.lng]}>
              <Popup>{d.name}</Popup>
            </Marker>
          </MapContainer>
        </div>

        <div>
          <p className="font-data text-xs uppercase text-stone-400 mb-4">
            {d.suggestedDurationDays}-day suggested itinerary
          </p>
          <ol className="relative border-l border-golden-500/40 pl-6 space-y-6">
            {d.itinerary.map((step) => (
              <li key={step.day} className="relative">
                <span className="absolute -left-[29px] top-1 w-3 h-3 rounded-full bg-golden-500" />
                <span className="font-data text-xs text-golden-500">Day {step.day}</span>
                <p className="text-snow-50">{step.title}</p>
              </li>
            ))}
          </ol>
          <p className="text-stone-400 text-sm mt-6">{d.transportation}</p>
        </div>
      </div>
    </section>
  )
}

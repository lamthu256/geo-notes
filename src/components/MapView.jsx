import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

export default function MapView({ notes }) {
  return (
    <MapContainer
      center={[10.762622, 106.660172]}
      zoom={13}
      style={{ height: "60vh", width: "100%" }}
    >
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {notes.map((n) => (
        <Marker key={n.id} position={[n.lat, n.lng]}>
          <Popup>
            <strong>{n.title}</strong>
            <br />
            {new Date(n.createdAt).toLocaleString()}
            <br />
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${n.lat},${n.lng}`}
              target="_blank"
              rel="noreferrer"
            >
              Đi tới
            </a>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

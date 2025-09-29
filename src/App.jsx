import React, { useEffect, useState } from "react";
import { getNotes, addNote } from "./utils/storage";
import MapView from "./components/MapView";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  Popup,
} from "react-leaflet";
import { Geolocation } from "@capacitor/geolocation";
import "leaflet/dist/leaflet.css";

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [selectedPos, setSelectedPos] = useState(null);
  const [mapCenter, setMapCenter] = useState([21.0285, 105.8542]); // Default to Hanoi
  const [radius, setRadius] = useState(0);
  const [currentPos, setCurrentPos] = useState(null);

  // Load notes from storage
  async function loadNotes() {
    const data = await getNotes();
    setNotes(data || []);
  }

  // Get current location
  useEffect(() => {
    loadNotes();
    Geolocation.getCurrentPosition()
      .then((pos) => {
        const { latitude, longitude } = pos.coords;
        setCurrentPos([latitude, longitude]);
        setMapCenter([latitude, longitude]);
      })
      .catch((err) => {
        setCurrentPos(null);
        console.warn(
          "Không lấy được vị trí hiện tại. Hãy kiểm tra quyền truy cập vị trí trên thiết bị.",
          err
        );
      });
  }, []);

  // Handle check-in
  async function handleCheckIn() {
    if (!selectedPos || !title.trim()) return;
    const note = {
      id: Date.now().toString(),
      title,
      lat: selectedPos[0],
      lng: selectedPos[1],
      createdAt: new Date().toISOString(),
    };
    await addNote(note);
    setTitle("");
    setSelectedPos(null);
    loadNotes();
  }

  // Component for selecting location on map
  function LocationSelector() {
    useMapEvents({
      click(e) {
        setSelectedPos([e.latlng.lat, e.latlng.lng]);
      },
    });
    return null;
  }

  // Hàm tính khoảng cách giữa 2 điểm lat/lng (Haversine)
  function getDistance(lat1, lng1, lat2, lng2) {
    function toRad(x) {
      return (x * Math.PI) / 180;
    }
    const R = 6371000; // m
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  // Lọc ghi chú theo bán kính
  useEffect(() => {
    console.log("currentPos:", currentPos);
  }, [currentPos]);

  const filteredNotes =
    radius > 0 && currentPos
      ? notes.filter(
          (n) =>
            getDistance(currentPos[0], currentPos[1], n.lat, n.lng) <= radius
        )
      : notes;

  return (
    <div
      style={{
        maxWidth: 480,
        margin: "24px auto",
        background: "#f8fafc",
        borderRadius: 18,
        boxShadow: "0 4px 32px #0002",
        padding: 18,
        fontFamily: "Inter, system-ui, sans-serif",
        minHeight: "100vh",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          marginBottom: 18,
        }}
      >
        <span style={{ fontSize: 36, lineHeight: 1 }}>📍</span>
        <h1
          style={{
            fontSize: 28,
            fontWeight: 800,
            margin: 0,
            letterSpacing: -1,
          }}
        >
          Geo-Notes
        </h1>
      </div>
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 2px 8px #0001",
          padding: 16,
          marginBottom: 18,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <label style={{ fontWeight: 600, fontSize: 15, marginBottom: 2 }}>
          Chọn vị trí trên bản đồ
        </label>
        <MapContainer
          center={mapCenter}
          zoom={15}
          style={{
            height: "220px",
            width: "100%",
            borderRadius: 10,
            overflow: "hidden",
          }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationSelector />
          {selectedPos && (
            <Marker position={selectedPos}>
              <Popup>Vị trí bạn chọn</Popup>
            </Marker>
          )}
        </MapContainer>
        <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Tiêu đề ghi chú..."
            style={{
              flex: 1,
              padding: "10px 12px",
              borderRadius: 8,
              border: "1.5px solid #d1d5db",
              fontSize: 15,
              outline: "none",
              background: "#f9fafb",
              fontWeight: 500,
              transition: "border 0.2s",
            }}
          />
          <button
            onClick={handleCheckIn}
            style={{
              padding: "0 18px",
              background: selectedPos && title.trim() ? "#2563eb" : "#cbd5e1",
              color: selectedPos && title.trim() ? "#fff" : "#64748b",
              border: "none",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 15,
              cursor: selectedPos && title.trim() ? "pointer" : "not-allowed",
              boxShadow: "0 1px 4px #2563eb22",
              transition: "background 0.2s, color 0.2s",
              height: 40,
            }}
            disabled={!selectedPos || !title.trim()}
          >
            Check-in
          </button>
        </div>
      </div>
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 2px 8px #0001",
          padding: 16,
          marginBottom: 18,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginBottom: 8,
            flexWrap: "wrap",
          }}
        >
          <label style={{ fontWeight: 600, fontSize: 15 }}>
            Bán kính lọc (m):
          </label>
          <input
            type="number"
            min={0}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            style={{
              width: 90,
              padding: 6,
              borderRadius: 6,
              border: "1px solid #ccc",
              fontSize: 15,
            }}
            placeholder="0 = tất cả"
          />
          {currentPos ? (
            <span style={{ color: "#2563eb", fontSize: 13 }}>
              Vị trí hiện tại: {currentPos[0].toFixed(5)},{" "}
              {currentPos[1].toFixed(5)}
            </span>
          ) : (
            <span style={{ color: "#e11d48", fontSize: 13, fontWeight: 600 }}>
              ⚠️ Không lấy được vị trí hiện tại.
              <br />
              Hãy kiểm tra và cấp quyền truy cập vị trí cho ứng dụng trên thiết
              bị.
              <br />
              <span style={{ fontWeight: 400, color: "#555" }}>
                (Vào phần Cài đặt &gt; Quyền riêng tư &gt; Dịch vụ định vị)
              </span>
            </span>
          )}
        </div>
        <h2
          style={{
            fontSize: 18,
            fontWeight: 700,
            margin: 0,
            marginBottom: 10,
            color: "#2563eb",
          }}
        >
          Danh sách ghi chú
        </h2>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {filteredNotes.length === 0 && (
            <li style={{ color: "#888", fontStyle: "italic", fontSize: 15 }}>
              Không có ghi chú nào trong bán kính này.
            </li>
          )}
          {filteredNotes.map((n) => (
            <li
              key={n.id}
              style={{
                background: "#f3f4f6",
                borderRadius: 8,
                padding: "10px 12px",
                marginBottom: 10,
                display: "flex",
                flexDirection: "column",
                gap: 2,
                fontSize: 15,
              }}
            >
              <span style={{ fontWeight: 600 }}>{n.title}</span>
              <span style={{ color: "#555", fontSize: 13 }}>
                {new Date(n.createdAt).toLocaleString()}
              </span>
              <span style={{ color: "#666", fontSize: 13 }}>
                Lat: {n.lat.toFixed(5)}, Lng: {n.lng.toFixed(5)}
              </span>
              <a
                href={
                  /iPhone|iPad|iPod/.test(navigator.userAgent)
                    ? `maps://?daddr=${n.lat},${n.lng}`
                    : `https://www.google.com/maps/dir/?api=1&destination=${n.lat},${n.lng}`
                }
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#2563eb",
                  fontWeight: 600,
                  marginTop: 2,
                  textDecoration: "underline",
                  fontSize: 14,
                }}
              >
                Dẫn đường
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div
        style={{
          background: "#fff",
          borderRadius: 14,
          boxShadow: "0 2px 8px #0001",
          padding: 16,
          marginBottom: 8,
        }}
      >
        <h2
          style={{
            fontSize: 18,
            fontWeight: 700,
            margin: 0,
            marginBottom: 10,
            color: "#2563eb",
          }}
        >
          Bản đồ các ghi chú
        </h2>
        <MapView notes={filteredNotes} />
      </div>
      <div
        style={{
          textAlign: "center",
          color: "#aaa",
          fontSize: 13,
          marginTop: 12,
        }}
      >
        © 2025 Geo-Notes
      </div>
    </div>
  );
}

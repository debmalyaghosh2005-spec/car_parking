"use client"

import { useEffect, useRef, useState } from "react"

export default function ParkingMap() {
  const mapRef = useRef(null)
  const [stats, setStats] = useState({ available: 85, occupied: 45, reserved: 20 })

  useEffect(() => {
    if (mapRef.current && window.L) {
      const map = window.L.map(mapRef.current).setView([40.7128, -74.006], 12)

      window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(map)

      // Add sample markers
      const parkingSpots = [
        { lat: 40.7128, lng: -74.006, name: "Downtown Lot", available: true },
        { lat: 40.7589, lng: -73.9851, name: "Central Parking", available: false },
        { lat: 40.7614, lng: -73.9776, name: "East Side Garage", available: true },
      ]

      parkingSpots.forEach((spot) => {
        const color = spot.available ? "#2ecc71" : "#e74c3c"
        window.L.circleMarker([spot.lat, spot.lng], {
          radius: 12,
          fillColor: color,
          color: "white",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8,
        })
          .bindPopup(`<strong>${spot.name}</strong><br/>${spot.available ? "Available" : "Full"}`)
          .addTo(map)
      })
    }
  }, [])

  return (
    <section style={styles.parkingMap}>
      <div className="container" style={styles.container}>
        <div style={styles.sectionTitle}>
          <h2>Interactive Parking Map</h2>
          <p>View real-time availability and reserve your spot directly from the map</p>
        </div>

        <div style={styles.mapContainer}>
          <div style={styles.mapOverlay}>
            <h3>Availability Overview</h3>
            <div style={styles.availabilityStats}>
              <div style={styles.stat}>
                <div style={{ ...styles.statValue, color: "#2ecc71" }}>{stats.available}</div>
                <div>Available</div>
              </div>
              <div style={styles.stat}>
                <div style={{ ...styles.statValue, color: "#e74c3c" }}>{stats.occupied}</div>
                <div>Occupied</div>
              </div>
              <div style={styles.stat}>
                <div style={{ ...styles.statValue, color: "#f39c12" }}>{stats.reserved}</div>
                <div>Reserved</div>
              </div>
            </div>

            <div style={styles.legend}>
              <div style={styles.legendItem}>
                <div style={{ ...styles.colorBox, backgroundColor: "#2ecc71" }}></div>
                <span>Available</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{ ...styles.colorBox, backgroundColor: "#e74c3c" }}></div>
                <span>Occupied</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{ ...styles.colorBox, backgroundColor: "#f39c12" }}></div>
                <span>Reserved</span>
              </div>
            </div>
          </div>

          <div ref={mapRef} style={styles.map}></div>
        </div>
      </div>

      <link rel="stylesheet" href="https://unpkg.com/leaflet/dist/leaflet.css" />
      <script src="https://unpkg.com/leaflet/dist/leaflet.js"></script>
    </section>
  )
}

const styles = {
  parkingMap: {
    padding: "80px 0",
    backgroundColor: "#f5f7fa",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  sectionTitle: {
    textAlign: "center",
    marginBottom: "50px",
  },
  mapContainer: {
    background: "white",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
    height: "500px",
    position: "relative",
  },
  mapOverlay: {
    position: "absolute",
    top: "20px",
    left: "20px",
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    zIndex: 1000,
    width: "300px",
  },
  availabilityStats: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  stat: {
    textAlign: "center",
  },
  statValue: {
    fontSize: "1.8rem",
    fontWeight: 700,
    marginBottom: "5px",
  },
  legend: {
    display: "flex",
    gap: "15px",
    marginTop: "15px",
  },
  legendItem: {
    display: "flex",
    alignItems: "center",
    gap: "5px",
    fontSize: "0.9rem",
  },
  colorBox: {
    width: "15px",
    height: "15px",
    borderRadius: "3px",
  },
  map: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    zIndex: 0,
  },
}

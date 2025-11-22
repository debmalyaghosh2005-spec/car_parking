"use client"

import { useState } from "react"

export default function SearchModal({ isOpen, onClose }) {
  const [searchMethod, setSearchMethod] = useState("manual")
  const [manualLocation, setManualLocation] = useState("")
  const [autoLocation, setAutoLocation] = useState(null)
  const [isLoadingGeo, setIsLoadingGeo] = useState(false)
  const [geoError, setGeoError] = useState(null)

  const handleAutoDetect = () => {
    setIsLoadingGeo(true)
    setGeoError(null)

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords
          setAutoLocation({ latitude, longitude })
          setIsLoadingGeo(false)

          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`,
            )
            const data = await response.json()
            setAutoLocation((prev) => ({
              ...prev,
              address: data.address?.city || data.address?.town || data.display_name,
            }))
          } catch (err) {
            console.error("Geocoding error:", err)
          }
        },
        (error) => {
          setGeoError(error.message)
          setIsLoadingGeo(false)
        },
      )
    } else {
      setGeoError("Geolocation is not supported by your browser")
      setIsLoadingGeo(false)
    }
  }

  const handleSearch = async () => {
    const searchQuery = searchMethod === "manual" ? manualLocation : autoLocation?.address
    if (!searchQuery) return

    console.log("Searching for:", searchQuery, searchMethod === "auto" ? autoLocation : null)
    // TODO: Call backend API to search parking spots
    onClose()
  }

  if (!isOpen) return null

  return (
    <div style={styles.modal}>
      <div style={styles.backdrop} onClick={onClose}></div>
      <div style={styles.modalContent}>
        <div style={styles.header}>
          <h2>Find Parking Near You</h2>
          <button onClick={onClose} style={styles.closeBtn}>
            ✕
          </button>
        </div>

        <div style={styles.methodTabs}>
          <button
            onClick={() => setSearchMethod("manual")}
            style={{
              ...styles.tab,
              ...{ backgroundColor: searchMethod === "manual" ? "#3498db" : "#ecf0f1" },
              ...{ color: searchMethod === "manual" ? "white" : "#2c3e50" },
            }}
          >
            <i className="fas fa-map-pin"></i> Enter Location
          </button>
          <button
            onClick={() => setSearchMethod("auto")}
            style={{
              ...styles.tab,
              ...{ backgroundColor: searchMethod === "auto" ? "#3498db" : "#ecf0f1" },
              ...{ color: searchMethod === "auto" ? "white" : "#2c3e50" },
            }}
          >
            <i className="fas fa-location-arrow"></i> Auto Detect
          </button>
        </div>

        <div style={styles.content}>
          {searchMethod === "manual" ? (
            <div>
              <label style={styles.label}>Enter Location or Area</label>
              <input
                type="text"
                placeholder="e.g., Downtown, Shopping Mall, Airport..."
                style={styles.input}
                value={manualLocation}
                onChange={(e) => setManualLocation(e.target.value)}
              />
              <p style={styles.hint}>Enter the area name, landmark, or parking lot name</p>
            </div>
          ) : (
            <div>
              <label style={styles.label}>Auto-Detect Current Location</label>
              {!autoLocation ? (
                <button
                  onClick={handleAutoDetect}
                  disabled={isLoadingGeo}
                  style={{
                    ...styles.autoButton,
                    ...{ opacity: isLoadingGeo ? 0.6 : 1 },
                  }}
                >
                  {isLoadingGeo ? (
                    <>
                      <i className="fas fa-spinner" style={{ animation: "spin 1s linear infinite" }}></i> Detecting...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-location-arrow"></i> Click to Detect My Location
                    </>
                  )}
                </button>
              ) : (
                <div style={styles.locationBox}>
                  <i className="fas fa-check-circle" style={{ color: "#2ecc71", marginRight: "10px" }}></i>
                  <div>
                    <strong>Location Detected</strong>
                    <p style={styles.locationDetails}>
                      {autoLocation.address ||
                        `${autoLocation.latitude.toFixed(4)}, ${autoLocation.longitude.toFixed(4)}`}
                    </p>
                  </div>
                </div>
              )}
              {geoError && <p style={styles.errorText}>{geoError}</p>}
            </div>
          )}

          <button
            onClick={handleSearch}
            disabled={searchMethod === "manual" ? !manualLocation : !autoLocation}
            style={{
              ...styles.searchBtn,
              ...{ opacity: (searchMethod === "manual" ? !manualLocation : !autoLocation) ? 0.5 : 1 },
            }}
          >
            <i className="fas fa-search"></i> Search Parking Spots
          </button>
        </div>
      </div>

      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  )
}

const styles = {
  modal: {
    position: "fixed",
    inset: 0,
    zIndex: 5000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  backdrop: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    cursor: "pointer",
  },
  modalContent: {
    position: "relative",
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
    width: "90%",
    maxWidth: "500px",
    zIndex: 5001,
  },
  header: {
    padding: "20px",
    borderBottom: "1px solid #ecf0f1",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },
  closeBtn: {
    background: "none",
    border: "none",
    fontSize: "24px",
    cursor: "pointer",
    color: "#95a5a6",
  },
  methodTabs: {
    display: "flex",
    gap: "10px",
    padding: "20px",
    borderBottom: "1px solid #ecf0f1",
  },
  tab: {
    flex: 1,
    padding: "12px 20px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: 600,
    transition: "all 0.3s",
  },
  content: {
    padding: "30px 20px",
  },
  label: {
    display: "block",
    marginBottom: "12px",
    fontWeight: 600,
    color: "#2c3e50",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "1rem",
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
    boxSizing: "border-box",
  },
  hint: {
    fontSize: "0.85rem",
    color: "#95a5a6",
    marginTop: "8px",
  },
  autoButton: {
    width: "100%",
    padding: "15px",
    background: "linear-gradient(135deg, #3498db, #2980b9)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
  },
  locationBox: {
    background: "#f0fdf4",
    border: "2px solid #2ecc71",
    padding: "15px",
    borderRadius: "6px",
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
  },
  locationDetails: {
    margin: "5px 0 0",
    fontSize: "0.9rem",
    color: "#666",
  },
  errorText: {
    color: "#e74c3c",
    marginTop: "10px",
    fontSize: "0.9rem",
  },
  searchBtn: {
    width: "100%",
    marginTop: "20px",
    padding: "12px 20px",
    background: "#2ecc71",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "1rem",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
  },
}

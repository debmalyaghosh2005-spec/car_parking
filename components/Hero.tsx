"use client"

import { useState, useEffect, useRef } from "react"
import SearchModal from "./SearchModal"

export default function Hero({ onAuthClick }) {
  const [searchInput, setSearchInput] = useState("")
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const suggestionsRef = useRef(null)

  const mockLocations = [
    { id: 1, name: "Central Mall Parking", area: "Downtown", address: "123 Main St" },
    { id: 2, name: "Airport Parking", area: "Airport Zone", address: "Airport Rd" },
    { id: 3, name: "Business District Lot", area: "Financial Hub", address: "Corporate Ave" },
    { id: 4, name: "Hospital Parking", area: "Medical District", address: "Health St" },
    { id: 5, name: "Shopping Center Lot", area: "Retail Zone", address: "Store Blvd" },
  ]

  useEffect(() => {
    if (searchInput.trim().length > 0) {
      const filtered = mockLocations.filter(
        (loc) =>
          loc.name.toLowerCase().includes(searchInput.toLowerCase()) ||
          loc.area.toLowerCase().includes(searchInput.toLowerCase()),
      )
      setSuggestions(filtered)
    } else {
      setSuggestions([])
    }
  }, [searchInput])

  const handleSearchClick = () => {
    setIsSearchModalOpen(true)
  }

  const handleSuggestionClick = (location) => {
    setSearchInput(location.name)
    setSuggestions([])
  }

  return (
    <>
      <section style={styles.hero}>
        <div className="container" style={styles.container}>
          <h2 style={styles.heroTitle}>Find & Reserve Parking Spots Effortlessly</h2>
          <p style={styles.heroDesc}>
            Never worry about parking again. Find available spots, reserve in advance, and remember your car's location
            with our smart parking solution.
          </p>

          <div style={styles.searchBox}>
            <input
              type="text"
              placeholder="Enter location, area, or parking lot name..."
              style={styles.searchInput}
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              onFocus={() => searchInput.trim() && setSuggestions(suggestions)}
            />
            <button onClick={handleSearchClick} style={styles.searchButton}>
              <i className="fas fa-search"></i> Search
            </button>

            {suggestions.length > 0 && (
              <div style={styles.suggestions} ref={suggestionsRef}>
                {suggestions.map((location) => (
                  <div key={location.id} style={styles.suggestionItem} onClick={() => handleSuggestionClick(location)}>
                    <i className="fas fa-map-marker-alt" style={{ color: "#3498db" }}></i>
                    <div>
                      <div>{location.name}</div>
                      <div style={styles.suggestionSub}>{location.area}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <SearchModal isOpen={isSearchModalOpen} onClose={() => setIsSearchModalOpen(false)} />
    </>
  )
}

const styles = {
  hero: {
    padding: "80px 0",
    background:
      "linear-gradient(rgba(44,62,80,0.8), rgba(52,152,219,0.8)), url('https://images.unsplash.com/photo-1547866951-4463f1cade80?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    color: "white",
    textAlign: "center",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  heroTitle: {
    fontSize: "2.8rem",
    marginBottom: "20px",
    fontWeight: 700,
  },
  heroDesc: {
    fontSize: "1.2rem",
    maxWidth: "700px",
    margin: "0 auto 30px",
    lineHeight: "1.6",
  },
  searchBox: {
    maxWidth: "600px",
    margin: "0 auto",
    display: "flex",
    background: "white",
    borderRadius: "50px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    position: "relative",
    overflow: "visible",
  },
  searchInput: {
    flex: 1,
    padding: "15px 25px",
    border: "none",
    outline: "none",
    fontSize: "1rem",
    borderRadius: "50px",
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
  },
  searchButton: {
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    padding: "0 25px",
    cursor: "pointer",
    transition: "all 0.3s",
    borderTopRightRadius: "50px",
    borderBottomRightRadius: "50px",
    fontWeight: 600,
  },
  suggestions: {
    position: "absolute",
    top: "58px",
    left: 0,
    right: 0,
    background: "white",
    borderRadius: "10px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
    maxHeight: "260px",
    overflow: "auto",
    zIndex: 1200,
    border: "1px solid #e6e6e6",
  },
  suggestionItem: {
    padding: "10px 14px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: "10px",
    fontSize: "0.95rem",
    color: "#2c3e50",
    transition: "background 0.2s",
  },
  suggestionSub: {
    fontSize: "0.82rem",
    color: "#95a5a6",
  },
}

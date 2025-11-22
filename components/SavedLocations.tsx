"use client"

import { useState } from "react"

export default function SavedLocations() {
  const [locations, setLocations] = useState([
    { id: 1, name: "Home", address: "123 Main St, Downtown", vehicle: "4-wheeler", notes: "Rooftop parking" },
    {
      id: 2,
      name: "Office",
      address: "456 Business Ave, Corporate District",
      vehicle: "4-wheeler",
      notes: "Level 3, Spot 45",
    },
  ])
  const [formData, setFormData] = useState({ name: "", address: "", vehicle: "", notes: "" })
  const [isFormOpen, setIsFormOpen] = useState(false)

  const handleAddLocation = () => {
    if (formData.name && formData.address) {
      setLocations([...locations, { ...formData, id: Date.now() }])
      setFormData({ name: "", address: "", vehicle: "", notes: "" })
      setIsFormOpen(false)
    }
  }

  const handleDeleteLocation = (id) => {
    setLocations(locations.filter((loc) => loc.id !== id))
  }

  return (
    <section style={styles.rememberLocation}>
      <div className="container" style={styles.container}>
        <div style={styles.sectionTitle}>
          <h2>Remember Your Parking Locations</h2>
          <p>Save and organize your favorite parking spots for quick access</p>
        </div>

        <div style={styles.locationCard}>
          {isFormOpen && (
            <div style={styles.formSection}>
              <h3>Add New Location</h3>
              <div style={styles.locationForm}>
                <div style={styles.formGroup}>
                  <label>Location Name</label>
                  <input
                    type="text"
                    placeholder="e.g., Home, Office, Shopping Center"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label>Address</label>
                  <input
                    type="text"
                    placeholder="Enter parking spot address"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    style={styles.input}
                  />
                </div>
                <div style={styles.formGroup}>
                  <label>Vehicle Type</label>
                  <select
                    value={formData.vehicle}
                    onChange={(e) => setFormData({ ...formData, vehicle: e.target.value })}
                    style={styles.input}
                  >
                    <option>Select vehicle</option>
                    <option>2-wheeler</option>
                    <option>3-wheeler</option>
                    <option>4-wheeler</option>
                  </select>
                </div>
                <div style={styles.formGroup}>
                  <label>Notes</label>
                  <input
                    type="text"
                    placeholder="Additional details..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    style={styles.input}
                  />
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "20px" }}>
                <button onClick={handleAddLocation} style={{ ...styles.btn, background: "#2ecc71", color: "white" }}>
                  Save Location
                </button>
                <button onClick={() => setIsFormOpen(false)} style={{ ...styles.btn, background: "#ecf0f1" }}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          <div style={styles.savedLocations}>
            <div
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" }}
            >
              <h3>Your Saved Locations</h3>
              <button
                onClick={() => setIsFormOpen(!isFormOpen)}
                style={{ ...styles.btn, background: "#3498db", color: "white" }}
              >
                <i className="fas fa-plus"></i> Add Location
              </button>
            </div>

            {locations.map((location) => (
              <div key={location.id} style={styles.locationItem}>
                <div style={styles.locationInfo}>
                  <h4>
                    <i className="fas fa-map-marker-alt" style={{ marginRight: "8px", color: "#3498db" }}></i>
                    {location.name}
                  </h4>
                  <p>{location.address}</p>
                  <small style={{ color: "#95a5a6" }}>
                    {location.vehicle && <span style={{ marginRight: "15px" }}>Vehicle: {location.vehicle}</span>}
                    {location.notes && <span>Notes: {location.notes}</span>}
                  </small>
                </div>
                <div style={styles.locationActions}>
                  <button style={styles.actionBtn} title="Edit">
                    <i className="fas fa-edit"></i>
                  </button>
                  <button style={styles.actionBtn} onClick={() => handleDeleteLocation(location.id)} title="Delete">
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

const styles = {
  rememberLocation: {
    padding: "80px 0",
    backgroundColor: "white",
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
  locationCard: {
    background: "white",
    borderRadius: "10px",
    padding: "30px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
    maxWidth: "800px",
    margin: "0 auto",
  },
  formSection: {
    marginBottom: "40px",
    paddingBottom: "40px",
    borderBottom: "1px solid #ecf0f1",
  },
  locationForm: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "20px",
    marginTop: "20px",
  },
  formGroup: {
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    border: "1px solid #ddd",
    borderRadius: "4px",
    fontSize: "1rem",
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
    boxSizing: "border-box",
  },
  savedLocations: {
    marginTop: "20px",
  },
  locationItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px",
    borderBottom: "1px solid #eee",
  },
  locationInfo: {
    flex: 1,
  },
  locationActions: {
    display: "flex",
    gap: "10px",
  },
  actionBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    fontSize: "1.2rem",
    color: "#95a5a6",
    transition: "all 0.3s",
  },
  btn: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "4px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
  },
}

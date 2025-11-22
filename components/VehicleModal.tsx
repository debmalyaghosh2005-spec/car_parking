"use client"

export default function VehicleModal({ isOpen, onVehicleSelect }) {
  const vehicles = [
    { type: "2-wheeler", icon: "fas fa-motorcycle", label: "2-wheeler" },
    { type: "3-wheeler", icon: "fas fa-shuttle-van", label: "3-wheeler" },
    { type: "4-wheeler", icon: "fas fa-car-side", label: "4-wheeler" },
  ]

  if (!isOpen) return null

  return (
    <div style={styles.modal}>
      <div style={styles.backdrop}></div>
      <div style={styles.container}>
        <button onClick={() => {}} style={styles.closeBtn}>
          ✕
        </button>

        <h3 style={styles.title}>Which vehicle are you using right now?</h3>
        <p style={styles.desc}>Choose the vehicle you'll be using for this session.</p>

        <div style={styles.vehicleGrid}>
          {vehicles.map((vehicle) => (
            <button key={vehicle.type} onClick={() => onVehicleSelect(vehicle.type)} style={styles.vehicleButton}>
              <div style={styles.vehicleIcon}>
                <i className={vehicle.icon}></i>
              </div>
              <div>{vehicle.label}</div>
            </button>
          ))}
        </div>

        <div style={styles.note}>You can change this later in your profile.</div>
      </div>
    </div>
  )
}

const styles = {
  modal: {
    position: "fixed",
    inset: 0,
    zIndex: 10000,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  backdrop: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
  },
  container: {
    position: "relative",
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    width: "90%",
    maxWidth: "450px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    zIndex: 10001,
    textAlign: "center",
  },
  closeBtn: {
    position: "absolute",
    right: "15px",
    top: "15px",
    border: "none",
    background: "none",
    fontSize: "24px",
    cursor: "pointer",
    color: "#95a5a6",
  },
  title: {
    marginBottom: "10px",
    color: "#2c3e50",
    fontSize: "1.3rem",
  },
  desc: {
    color: "#666",
    marginBottom: "30px",
    fontSize: "0.9rem",
  },
  vehicleGrid: {
    display: "flex",
    gap: "15px",
    justifyContent: "space-between",
    marginBottom: "30px",
  },
  vehicleButton: {
    flex: 1,
    padding: "20px",
    border: "2px solid #ecf0f1",
    borderRadius: "10px",
    background: "white",
    cursor: "pointer",
    transition: "all 0.3s",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "10px",
  },
  vehicleIcon: {
    fontSize: "2.5rem",
    color: "#3498db",
  },
  note: {
    fontSize: "0.85rem",
    color: "#95a5a6",
  },
}

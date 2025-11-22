"use client"

export default function Header({ user, onLogout, onAuthClick }) {
  return (
    <header style={styles.header}>
      <div className="container" style={styles.container}>
        <div style={styles.headerContent}>
          <div style={styles.logo}>
            <i className="fas fa-parking" style={{ fontSize: "2.5rem" }}></i>
            <h1 style={{ fontSize: "1.8rem", fontWeight: 700 }}>ParkEase</h1>
          </div>

          <nav style={styles.navLinks}>
            <a href="#" style={styles.navLink}>
              <i className="fas fa-home"></i> Home
            </a>
            <a href="#" style={styles.navLink}>
              <i className="fas fa-map-marker-alt"></i> Find Parking
            </a>
            <a href="#remember" style={styles.navLink}>
              <i className="fas fa-history"></i> History
            </a>
            <a href="#" style={styles.navLink}>
              <i className="fas fa-question-circle"></i> Help
            </a>
          </nav>

          <div style={styles.userActions}>
            {user ? (
              <>
                <span style={{ color: "white", marginRight: "15px" }}>Hi, {user.username}</span>
                <button onClick={onLogout} style={{ ...styles.btn, ...styles.btnPrimary }}>
                  <i className="fas fa-sign-out-alt"></i> Logout
                </button>
              </>
            ) : (
              <>
                <button onClick={onAuthClick} style={{ ...styles.btn, ...styles.btnOutline }}>
                  <i className="fas fa-sign-in-alt"></i> Sign In
                </button>
                <button onClick={onAuthClick} style={{ ...styles.btn, ...styles.btnPrimary }}>
                  <i className="fas fa-user-plus"></i> Register
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  )
}

const styles = {
  header: {
    background: "linear-gradient(135deg, #2c3e50, #3498db)",
    color: "white",
    padding: "20px 0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  headerContent: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    color: "white",
  },
  navLinks: {
    display: "flex",
    gap: "25px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    fontWeight: 500,
    padding: "8px 15px",
    borderRadius: "4px",
    transition: "all 0.3s",
    cursor: "pointer",
  },
  userActions: {
    display: "flex",
    gap: "15px",
    alignItems: "center",
    flexWrap: "wrap",
  },
  btn: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "4px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
  },
  btnPrimary: {
    backgroundColor: "#2ecc71",
    color: "white",
  },
  btnOutline: {
    backgroundColor: "transparent",
    border: "2px solid white",
    color: "white",
  },
}

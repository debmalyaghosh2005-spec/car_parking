export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container" style={styles.container}>
        <div style={styles.footerContent}>
          <div style={styles.footerColumn}>
            <h3>About ParkEase</h3>
            <ul style={styles.footerLinks}>
              <li>
                <a href="#">Our Mission</a>
              </li>
              <li>
                <a href="#">How It Works</a>
              </li>
              <li>
                <a href="#">Our Team</a>
              </li>
              <li>
                <a href="#">Careers</a>
              </li>
            </ul>
          </div>

          <div style={styles.footerColumn}>
            <h3>Features</h3>
            <ul style={styles.footerLinks}>
              <li>
                <a href="#">Find Parking</a>
              </li>
              <li>
                <a href="#">Reserve Spot</a>
              </li>
              <li>
                <a href="#">Save Locations</a>
              </li>
              <li>
                <a href="#">Payments</a>
              </li>
            </ul>
          </div>

          <div style={styles.footerColumn}>
            <h3>Support</h3>
            <ul style={styles.footerLinks}>
              <li>
                <a href="#">Help Center</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
              <li>
                <a href="#">FAQ</a>
              </li>
              <li>
                <a href="#">Blog</a>
              </li>
            </ul>
          </div>

          <div style={styles.footerColumn}>
            <h3>Connect With Us</h3>
            <div style={styles.socialLinks}>
              <a href="#" style={styles.socialLink} title="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" style={styles.socialLink} title="Twitter">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" style={styles.socialLink} title="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" style={styles.socialLink} title="LinkedIn">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </div>
        </div>

        <div style={styles.copyright}>
          <p>&copy; 2025 ParkEase. All rights reserved. | Privacy Policy | Terms of Service</p>
        </div>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    backgroundColor: "#2c3e50",
    color: "white",
    padding: "50px 0 20px",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
  },
  footerContent: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "40px",
    marginBottom: "40px",
  },
  footerColumn: {
    color: "white",
  },
  footerLinks: {
    listStyle: "none",
    marginTop: "20px",
  },
  socialLinks: {
    display: "flex",
    gap: "15px",
    marginTop: "20px",
  },
  socialLink: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    background: "rgba(255,255,255,0.1)",
    borderRadius: "50%",
    color: "white",
    textDecoration: "none",
    transition: "all 0.3s",
  },
  copyright: {
    textAlign: "center",
    paddingTop: "20px",
    borderTop: "1px solid rgba(255,255,255,0.1)",
    color: "#ddd",
    fontSize: "0.9rem",
  },
}

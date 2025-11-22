export default function Features() {
  const features = [
    {
      icon: "fas fa-map-marked-alt",
      title: "Real-Time Availability",
      description:
        "Check available parking spots in real-time before you even leave your home. No more driving around searching for parking.",
    },
    {
      icon: "fas fa-calendar-check",
      title: "Reserve in Advance",
      description:
        "Book your parking spot ahead of time to guarantee availability when you arrive at your destination.",
    },
    {
      icon: "fas fa-car",
      title: "Remember Your Location",
      description:
        "Never forget where you parked again. Our system automatically saves your parking location with details.",
    },
    {
      icon: "fas fa-route",
      title: "Navigation Assistance",
      description:
        "Get turn-by-turn directions to available parking spots and back to your vehicle when you're ready to leave.",
    },
    {
      icon: "fas fa-money-bill-wave",
      title: "Digital Payments",
      description:
        "Pay for parking seamlessly through our app with multiple payment options and automatic receipt generation.",
    },
    {
      icon: "fas fa-bell",
      title: "Smart Notifications",
      description:
        "Receive alerts when your parking time is about to expire or if there are changes to your reserved spot.",
    },
  ]

  return (
    <section style={styles.features}>
      <div className="container" style={styles.container}>
        <div style={styles.sectionTitle}>
          <h2>How ParkEase Solves Your Parking Problems</h2>
          <p>Our comprehensive solution addresses all the challenges faced by vehicle owners in public spaces</p>
        </div>

        <div style={styles.grid}>
          {features.map((feature, index) => (
            <div key={index} style={styles.card}>
              <div style={styles.icon}>
                <i className={feature.icon}></i>
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

const styles = {
  features: {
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
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "30px",
  },
  card: {
    background: "white",
    borderRadius: "10px",
    padding: "30px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.05)",
    transition: "all 0.3s",
    textAlign: "center",
    cursor: "pointer",
  },
  icon: {
    width: "80px",
    height: "80px",
    background: "rgba(52,152,219,0.1)",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 20px",
    fontSize: "2rem",
    color: "#3498db",
  },
}

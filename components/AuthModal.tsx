"use client"

import { useState } from "react"

export default function AuthModal({ isOpen, onClose, onSuccess }) {
  const [isLogin, setIsLogin] = useState(true)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [loginData, setLoginData] = useState({ email: "", password: "" })
  const [registerData, setRegisterData] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    vehicle: "",
    favoriteRoute: "",
  })

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      localStorage.setItem("token", data.token)
      onSuccess({ username: loginData.email, ...data.user })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    if (registerData.password !== registerData.confirmPassword) {
      setError("Passwords do not match")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      })

      const data = await response.json()
      if (!response.ok) throw new Error(data.message)

      localStorage.setItem("token", data.token)
      onSuccess({ username: registerData.username, ...data.user })
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div style={styles.modal}>
      <div style={styles.backdrop} onClick={onClose}></div>
      <div style={styles.container}>
        <button onClick={onClose} style={styles.closeBtn}>
          ✕
        </button>

        {isLogin ? (
          <form onSubmit={handleLogin} style={styles.form}>
            <h3>Login to ParkEase</h3>
            {error && <div style={styles.error}>{error}</div>}

            <div style={styles.formGroup}>
              <label>Email or Username</label>
              <input
                type="text"
                placeholder="Enter email or username"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter password"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <button type="submit" disabled={loading} style={{ ...styles.btn, opacity: loading ? 0.6 : 1 }}>
              {loading ? "Logging in..." : "Login"}
            </button>

            <p style={styles.toggle}>
              Don't have an account?{" "}
              <a
                href="#"
                onClick={() => {
                  setIsLogin(false)
                  setError("")
                }}
              >
                Register
              </a>
            </p>
          </form>
        ) : (
          <form onSubmit={handleRegister} style={styles.form}>
            <h3>Create Account</h3>
            {error && <div style={styles.error}>{error}</div>}

            <div style={styles.formGroup}>
              <label>Username</label>
              <input
                type="text"
                placeholder="Enter username"
                value={registerData.username}
                onChange={(e) => setRegisterData({ ...registerData, username: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label>Password</label>
              <input
                type="password"
                placeholder="Min 6 characters"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label>Confirm Password</label>
              <input
                type="password"
                placeholder="Confirm password"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                style={styles.input}
                required
              />
            </div>

            <div style={styles.formGroup}>
              <label>Vehicle Preference</label>
              <select
                value={registerData.vehicle}
                onChange={(e) => setRegisterData({ ...registerData, vehicle: e.target.value })}
                style={styles.input}
              >
                <option value="">Select vehicle type</option>
                <option value="2-wheeler">2 wheeler</option>
                <option value="3-wheeler">3 wheeler</option>
                <option value="4-wheeler">4 wheeler</option>
              </select>
            </div>

            <div style={styles.formGroup}>
              <label>Favorite Route</label>
              <input
                type="text"
                placeholder="e.g., Home → Office"
                value={registerData.favoriteRoute}
                onChange={(e) => setRegisterData({ ...registerData, favoriteRoute: e.target.value })}
                style={styles.input}
              />
            </div>

            <button type="submit" disabled={loading} style={{ ...styles.btn, opacity: loading ? 0.6 : 1 }}>
              {loading ? "Creating account..." : "Create Account"}
            </button>

            <p style={styles.toggle}>
              Already have an account?{" "}
              <a
                href="#"
                onClick={() => {
                  setIsLogin(true)
                  setError("")
                }}
              >
                Login
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  )
}

const styles = {
  modal: {
    position: "fixed",
    inset: 0,
    zIndex: 9999,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  backdrop: {
    position: "absolute",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    cursor: "pointer",
  },
  container: {
    position: "relative",
    background: "white",
    padding: "30px",
    borderRadius: "10px",
    minWidth: "360px",
    maxWidth: "450px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
    zIndex: 10000,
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
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "5px",
  },
  input: {
    padding: "12px 15px",
    border: "1px solid #ddd",
    borderRadius: "6px",
    fontSize: "1rem",
    fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
  },
  btn: {
    padding: "12px 20px",
    background: "#2ecc71",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontWeight: 600,
    cursor: "pointer",
    transition: "all 0.3s",
    marginTop: "10px",
  },
  error: {
    background: "#fee",
    color: "#c33",
    padding: "10px 15px",
    borderRadius: "6px",
    fontSize: "0.9rem",
    marginBottom: "10px",
  },
  toggle: {
    textAlign: "center",
    fontSize: "0.9rem",
    color: "#666",
  },
}

"use client"

import { useEffect, useState } from "react"
import Header from "@/components/Header"
import Hero from "@/components/Hero"
import Features from "@/components/Features"
import ParkingMap from "@/components/ParkingMap"
import SavedLocations from "@/components/SavedLocations"
import Footer from "@/components/Footer"
import AuthModal from "@/components/AuthModal"
import VehicleModal from "@/components/VehicleModal"

export default function Home() {
  const [isAuthOpen, setIsAuthOpen] = useState(false)
  const [isVehicleOpen, setIsVehicleOpen] = useState(false)
  const [user, setUser] = useState(null)
  const [selectedVehicle, setSelectedVehicle] = useState(null)

  useEffect(() => {
    const checkAuth = () => {
      const storedUser = localStorage.getItem("user")
      if (storedUser) {
        setUser(JSON.parse(storedUser))
        const storedVehicle = localStorage.getItem("selectedVehicle")
        if (!storedVehicle) {
          setIsVehicleOpen(true)
        } else {
          setSelectedVehicle(storedVehicle)
        }
      }
    }

    checkAuth()
  }, [])

  const handleAuthSuccess = (userData) => {
    setUser(userData)
    localStorage.setItem("user", JSON.stringify(userData))
    setIsAuthOpen(false)
    setIsVehicleOpen(true)
  }

  const handleVehicleSelect = (vehicleType) => {
    setSelectedVehicle(vehicleType)
    localStorage.setItem("selectedVehicle", vehicleType)
    setIsVehicleOpen(false)
  }

  const handleLogout = () => {
    setUser(null)
    setSelectedVehicle(null)
    localStorage.removeItem("user")
    localStorage.removeItem("selectedVehicle")
  }

  return (
    <div>
      <Header user={user} onLogout={handleLogout} onAuthClick={() => setIsAuthOpen(true)} />
      <Hero onAuthClick={() => setIsAuthOpen(true)} />
      <Features />
      <ParkingMap />
      <SavedLocations />
      <Footer />

      <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} onSuccess={handleAuthSuccess} />

      <VehicleModal isOpen={isVehicleOpen} onVehicleSelect={handleVehicleSelect} />
    </div>
  )
}

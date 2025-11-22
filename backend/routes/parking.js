const express = require("express")
const ParkingLot = require("../models/ParkingLot")
const auth = require("../middleware/auth")

const router = express.Router()

// Get all parking lots
router.get("/", async (req, res) => {
  try {
    const { location, lat, lng } = req.query
    const query = {}

    if (location) {
      query.$or = [{ name: { $regex: location, $options: "i" } }, { area: { $regex: location, $options: "i" } }]
    }

    const parkingLots = await ParkingLot.find(query)
    res.json(parkingLots)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get single parking lot
router.get("/:id", async (req, res) => {
  try {
    const parkingLot = await ParkingLot.findById(req.params.id)
    if (!parkingLot) return res.status(404).json({ message: "Parking lot not found" })
    res.json(parkingLot)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Book a spot (authenticated)
router.post("/:id/book", auth, async (req, res) => {
  try {
    const { spotId, duration } = req.body
    const parkingLot = await ParkingLot.findById(req.params.id)

    if (!parkingLot) return res.status(404).json({ message: "Parking lot not found" })

    const spot = parkingLot.spots.find((s) => s._id.toString() === spotId)
    if (!spot) return res.status(404).json({ message: "Spot not found" })

    if (spot.status !== "available") {
      return res.status(400).json({ message: "Spot not available" })
    }

    spot.status = "reserved"
    spot.bookedBy = req.user.userId
    spot.bookedUntil = new Date(Date.now() + duration * 60 * 60 * 1000)

    await parkingLot.save()
    res.json({ message: "Spot booked successfully", spot })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router

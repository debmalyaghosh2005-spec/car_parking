const express = require("express")
const SavedLocation = require("../models/SavedLocation")
const auth = require("../middleware/auth")

const router = express.Router()

// Get user's saved locations
router.get("/", auth, async (req, res) => {
  try {
    const locations = await SavedLocation.find({ userId: req.user.userId })
    res.json(locations)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Add saved location
router.post("/", auth, async (req, res) => {
  try {
    const { name, address, vehicle, notes, latitude, longitude } = req.body

    const location = new SavedLocation({
      userId: req.user.userId,
      name,
      address,
      vehicle,
      notes,
      latitude,
      longitude,
    })

    await location.save()
    res.json(location)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Delete saved location
router.delete("/:id", auth, async (req, res) => {
  try {
    await SavedLocation.findByIdAndDelete(req.params.id)
    res.json({ message: "Location deleted" })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router

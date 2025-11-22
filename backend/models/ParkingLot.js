const mongoose = require("mongoose")

const spotSchema = new mongoose.Schema({
  spotNumber: String,
  status: { type: String, enum: ["available", "occupied", "reserved"], default: "available" },
  vehicleType: String,
  bookedBy: mongoose.Schema.Types.ObjectId,
  bookedUntil: Date,
})

const parkingLotSchema = new mongoose.Schema({
  name: String,
  area: String,
  address: String,
  latitude: Number,
  longitude: Number,
  totalSpots: Number,
  spots: [spotSchema],
  pricePerHour: Number,
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("ParkingLot", parkingLotSchema)

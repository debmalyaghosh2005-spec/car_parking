const mongoose = require("mongoose")

const savedLocationSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  name: String,
  address: String,
  vehicle: String,
  notes: String,
  latitude: Number,
  longitude: Number,
  createdAt: { type: Date, default: Date.now },
})

module.exports = mongoose.model("SavedLocation", savedLocationSchema)

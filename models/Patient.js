const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  patientId: { type: String, required: true, unique: true },
  name: String,
  NIC: String,
  dob: Date,
  age: Number,
  address: String,
  previousCaseHistory: String,
});

module.exports = mongoose.model("Patient", patientSchema);

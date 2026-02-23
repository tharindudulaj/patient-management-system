const mongoose = require("mongoose");

const appointmentSchema = new mongoose.Schema({
  patientId: String,
  doctorName: String,
  date: String,
  time: String,
  status: {
    type: String,
    default: "Scheduled",
  },
});

module.exports = mongoose.model("Appointment", appointmentSchema);

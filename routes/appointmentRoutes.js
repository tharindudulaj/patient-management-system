const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// Create Appointment
router.post("/create", async (req, res) => {
  try {
    const appointment = new Appointment(req.body);
    await appointment.save();
    res.json(appointment);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Check Doctor Availability
router.post("/check-availability", async (req, res) => {
  const { doctorName, date, time } = req.body;

  const existing = await Appointment.findOne({
    doctorName,
    date,
    time,
    status: "Scheduled",
  });

  if (existing) {
    return res.json({ available: false });
  }

  res.json({ available: true });
});

// Cancel Appointment
router.put("/cancel/:id", async (req, res) => {
  const appointment = await Appointment.findById(req.params.id);

  if (!appointment) {
    return res.status(404).json({ message: "Not found" });
  }

  appointment.status = "Cancelled";
  await appointment.save();

  res.json({ message: "Appointment cancelled" });
});

module.exports = router;

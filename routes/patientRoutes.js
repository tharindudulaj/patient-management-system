const express = require("express");
const router = express.Router();
const Patient = require("../models/patient");

// Create Patient
router.post("/create", async (req, res) => {
  try {
    const patient = new Patient(req.body);
    await patient.save();
    res.json(patient);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const updateAge = async () => {
  const patients = await Patient.find();

  patients.forEach(async (patient) => {
    const birthYear = new Date(patient.dob).getFullYear();
    const currentYear = new Date().getFullYear();
    patient.age = currentYear - birthYear;
    await patient.save();
  });

  console.log("Age updated successfully");
};

// Update Address
router.put("/update-address/:id", async (req, res) => {
  const patient = await Patient.findById(req.params.id);

  if (!patient) {
    return res.status(404).json({ message: "Patient not found" });
  }

  patient.address = req.body.address;
  await patient.save();

  res.json({ message: "Address updated successfully" });
});

module.exports = { router, updateAge };

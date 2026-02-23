const express = require("express");
const mongoose = require("mongoose");
const cron = require("node-cron");

const { router: patientRoutes, updateAge } = require("./routes/patientRoutes");
const appointmentRoutes = require("./routes/appointmentRoutes");

const app = express();
app.use(express.json());

mongoose.connect(
  "mongodb+srv://tdulaj86_db_user:RHLIC3xmbcHwUdbX@cluster0.dq6wtz9.mongodb.net/?appName=Cluster0",
);

app.use("/patients", patientRoutes);
app.use("/appointments", appointmentRoutes);

cron.schedule("0 0 1 1 *", () => {
  updateAge();
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});

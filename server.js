const express = require("express");
const { v4: uuidv4 } = require("uuid");
const app = express();

app.use(express.json());

// Sample grooming & spa services
const services = [
  { id: 1, name: "Full Grooming", price: 50 },
  { id: 2, name: "Nail Trimming", price: 15 },
  { id: 3, name: "Spa Bath", price: 40 },
  { id: 4, name: "Ear Cleaning", price: 20 },
  { id: 5, name: "Teeth Brushing", price: 25 }
];

// In-memory appointments list
const appointments = [];

// Health check
app.get("/", (req, res) => {
  res.send("🐾 Pet Grooming & Spa API is running!");
});

// List available services
app.get("/services", (req, res) => {
  res.json(services);
});

// Create appointment
app.post("/appointments", (req, res) => {
  const { petName, serviceId, date } = req.body;

  const service = services.find(s => s.id === serviceId);
  if (!service) {
    return res.status(400).json({ message: "Invalid service ID" });
  }

  const newAppointment = {
    id: uuidv4(),
    petName,
    service,
    date
  };

  appointments.push(newAppointment);

  res.json({
    message: "Appointment created successfully",
    appointment: newAppointment
  });
});

// View all appointments
app.get("/appointments", (req, res) => {
  res.json(appointments);
});

// Server start
app.listen(3000, () => {
  console.log("Pet Grooming & Spa API running on port 3000");
});

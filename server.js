const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

const dataDir = path.join(__dirname, "data");

function readJSON(filename) {
  const filePath = path.join(dataDir, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw);
}

app.get("/api/alerts", (req, res) => {
  const data = readJSON("alerts.json");
  res.json(data);
});

app.get("/api/disasters", (req, res) => {
  const data = readJSON("disasters.json");
  res.json(data);
});

app.get("/api/shelters", (req, res) => {
  const data = readJSON("shelters.json");
  res.json(data);
});

app.get("/api/weather", (req, res) => {
  const weatherData = [
    { id: 1, city: "Hyderabad", temperature: 34, humidity: 68, wind: 18, rainfall: 40, condition: "Cloudy", warning: "Moderate Rain Expected", icon: "fa-cloud" },
    { id: 2, city: "Visakhapatnam", temperature: 31, humidity: 82, wind: 25, rainfall: 70, condition: "Rain", warning: "Heavy Rain Alert", icon: "fa-cloud-rain" },
    { id: 3, city: "Vijayawada", temperature: 37, humidity: 55, wind: 12, rainfall: 10, condition: "Sunny", warning: "Heat Wave Advisory", icon: "fa-sun" },
    { id: 4, city: "Warangal", temperature: 29, humidity: 90, wind: 20, rainfall: 85, condition: "Thunderstorm", warning: "Severe Storm Warning", icon: "fa-bolt" }
  ];
  res.json({ data: weatherData });
});

app.get("/api/emergency-contacts", (req, res) => {
  const contacts = [
    { id: 1, name: "National Emergency", number: "112", icon: "fa-phone-volume", color: "danger", description: "Police, Fire & Ambulance" },
    { id: 2, name: "Fire Service", number: "101", icon: "fa-fire", color: "warning", description: "Fire & Rescue" },
    { id: 3, name: "Ambulance", number: "108", icon: "fa-truck-medical", color: "primary", description: "Medical Emergency" },
    { id: 4, name: "Police", number: "100", icon: "fa-shield-halved", color: "info", description: "Law Enforcement" }
  ];
  res.json({ data: contacts });
});

app.post("/api/contact", (req, res) => {
  const { name, email, phone, subject, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }
  console.log("Contact form submission:", { name, email, phone, subject, message });
  res.json({ success: true, message: "Message received successfully" });
});

app.post("/api/newsletter", (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ success: false, message: "Email is required" });
  }
  console.log("Newsletter subscription:", { email });
  res.json({ success: true, message: "Subscribed successfully" });
});

app.post("/api/volunteer", (req, res) => {
  const { fullname, email, phone, city, role, experience } = req.body;
  if (!fullname || !email || !phone || !city || !role) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }
  console.log("Volunteer registration:", { fullname, email, phone, city, role, experience });
  res.json({ success: true, message: "Registration successful" });
});

app.post("/api/donate", (req, res) => {
  const { fullname, email, phone, amount, purpose, message } = req.body;
  if (!fullname || !email || !amount || !purpose) {
    return res.status(400).json({ success: false, message: "Missing required fields" });
  }
  console.log("Donation received:", { fullname, email, phone, amount, purpose, message });
  res.json({ success: true, message: "Thank you for your donation" });
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, () => {
  console.log(`Disaster Management System server running at http://localhost:${PORT}`);
});
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Connexion MongoDB Docker
mongoose.connect('mongodb://localhost:27017/smarthouse')
  .then(() => console.log('MongoDB connecté !'))
  .catch(err => console.log(err));

// Schéma MongoDB
const SensorSchema = new mongoose.Schema({
  room: String,
  temperature: Number,
  humidity: Number,
  gas: Number,
  light: Number,
  timestamp: { type: Date, default: Date.now }
});
const Sensor = mongoose.model("Sensor", SensorSchema);

// POST depuis ESP32
app.post('/api/sensor', async (req, res) => {
  const data = new Sensor(req.body);
  await data.save();
  res.json({ message: "Données reçues !" });
});

// GET pour le frontend
app.get('/api/sensor', async (req, res) => {
  const data = await Sensor.find().sort({ timestamp: -1 }).limit(20);
  res.json(data);
});

app.listen(3000, () => console.log("API lancée sur http://localhost:3000"));

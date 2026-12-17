const express = require("express")
const cors = require("cors")
const path = require("path")

const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.static("public"))

// Mock Database
const cars = [
  {
    id: 1,
    name: "Renault Clio",
    category: "Économique",
    price: 35,
    image: "/white-renault-clio-car.jpg",
    passengers: 5,
    luggage: 2,
    transmission: "Manuelle",
  },
  {
    id: 2,
    name: "Peugeot 3008",
    category: "SUV",
    price: 65,
    image: "/blue-peugeot-3008-suv.jpg",
    passengers: 5,
    luggage: 4,
    transmission: "Automatique",
  },
  {
    id: 3,
    name: "Mercedes Classe A",
    category: "Premium",
    price: 85,
    image: "/black-mercedes-a-class.jpg",
    passengers: 5,
    luggage: 3,
    transmission: "Automatique",
  },
  {
    id: 4,
    name: "Citroën C3",
    category: "Économique",
    price: 32,
    image: "/red-citroen-c3-car.jpg",
    passengers: 5,
    luggage: 2,
    transmission: "Manuelle",
  },
  {
    id: 5,
    name: "Volkswagen Tiguan",
    category: "SUV",
    price: 70,
    image: "/grey-volkswagen-tiguan-suv.jpg",
    passengers: 5,
    luggage: 5,
    transmission: "Automatique",
  },
  {
    id: 6,
    name: "BMW Série 3",
    category: "Premium",
    price: 95,
    image: "/silver-bmw-3-series.jpg",
    passengers: 5,
    luggage: 3,
    transmission: "Automatique",
  },
  {
    id: 7,
    name: "Ford Fiesta",
    category: "Économique",
    price: 30,
    image: "/blue-ford-fiesta-car.jpg",
    passengers: 5,
    luggage: 2,
    transmission: "Manuelle",
  },
  {
    id: 8,
    name: "Audi Q5",
    category: "SUV",
    price: 90,
    image: "/black-audi-q5-suv.jpg",
    passengers: 5,
    luggage: 5,
    transmission: "Automatique",
  },
  {
    id: 9,
    name: "Peugeot 508",
    category: "Berline",
    price: 75,
    image: "/grey-peugeot-508-sedan.jpg",
    passengers: 5,
    luggage: 4,
    transmission: "Automatique",
  },
]

const reservations = []

// API Routes

// Get all cars or filtered cars
app.get("/api/cars", (req, res) => {
  const { category, transmission, maxPrice, limit } = req.query

  let filteredCars = [...cars]

  if (category) {
    filteredCars = filteredCars.filter((car) => car.category === category)
  }

  if (transmission) {
    filteredCars = filteredCars.filter((car) => car.transmission === transmission)
  }

  if (maxPrice) {
    filteredCars = filteredCars.filter((car) => car.price <= Number.parseInt(maxPrice))
  }

  if (limit) {
    filteredCars = filteredCars.slice(0, Number.parseInt(limit))
  }

  res.json(filteredCars)
})

// Get single car
app.get("/api/cars/:id", (req, res) => {
  const car = cars.find((c) => c.id === Number.parseInt(req.params.id))

  if (!car) {
    return res.status(404).json({ error: "Véhicule non trouvé" })
  }

  res.json(car)
})

// Create reservation
app.post("/api/reservations", (req, res) => {
  const { carId, customerName, customerEmail, startDate, endDate } = req.body

  // Validate request
  if (!carId || !customerName || !customerEmail || !startDate || !endDate) {
    return res.status(400).json({ error: "Données manquantes" })
  }

  // Check if car exists
  const car = cars.find((c) => c.id === Number.parseInt(carId))
  if (!car) {
    return res.status(404).json({ error: "Véhicule non trouvé" })
  }

  // Create reservation
  const reservation = {
    id: reservations.length + 1,
    carId: Number.parseInt(carId),
    carName: car.name,
    customerName,
    customerEmail,
    startDate,
    endDate,
    totalPrice: car.price * Math.ceil((new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)),
    status: "confirmed",
    createdAt: new Date().toISOString(),
  }

  reservations.push(reservation)

  res.status(201).json(reservation)
})

// Get all reservations
app.get("/api/reservations", (req, res) => {
  res.json(reservations)
})

// Get single reservation
app.get("/api/reservations/:id", (req, res) => {
  const reservation = reservations.find((r) => r.id === Number.parseInt(req.params.id))

  if (!reservation) {
    return res.status(404).json({ error: "Réservation non trouvée" })
  }

  res.json(reservation)
})

// Serve HTML pages
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"))
})

app.get("/cars.html", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "cars.html"))
})

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

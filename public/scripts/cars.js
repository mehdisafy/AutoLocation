// API Configuration
const API_URL = "http://localhost:3000/api"

let allCars = []

// Load all cars
async function loadCars() {
  const carsContainer = document.getElementById("carsList")
  if (!carsContainer) return

  try {
    const response = await fetch(`${API_URL}/cars`)
    allCars = await response.json()

    displayCars(allCars)
  } catch (error) {
    console.error("Error loading cars:", error)
    carsContainer.innerHTML = "<p>Impossible de charger les véhicules</p>"
  }
}

// Display cars
function displayCars(cars) {
  const carsContainer = document.getElementById("carsList")

  if (cars.length === 0) {
    carsContainer.innerHTML = "<p>Aucun véhicule trouvé</p>"
    return
  }

  carsContainer.innerHTML = cars.map((car) => createCarCard(car)).join("")
}

// Create car card HTML
function createCarCard(car) {
  return `
        <div class="car-card">
            <img src="${car.image}" alt="${car.name}" class="car-image">
            <div class="car-content">
                <div class="car-header">
                    <span class="car-category">${car.category}</span>
                    <h3 class="car-name">${car.name}</h3>
                </div>
                <div class="car-specs">
                    <div class="car-spec">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                            <circle cx="9" cy="7" r="4"/>
                            <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                            <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                        </svg>
                        ${car.passengers}
                    </div>
                    <div class="car-spec">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                            <circle cx="12" cy="7" r="4"/>
                        </svg>
                        ${car.luggage}
                    </div>
                    <div class="car-spec">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="12" cy="12" r="10"/>
                            <line x1="12" y1="8" x2="12" y2="12"/>
                            <line x1="12" y1="16" x2="12.01" y2="16"/>
                        </svg>
                        ${car.transmission}
                    </div>
                </div>
                <div class="car-footer">
                    <div>
                        <span class="car-price">${car.price}€</span>
                        <span class="car-price-unit">/jour</span>
                    </div>
                    <button class="btn btn-primary btn-reserve" onclick="reserveCar(${car.id})">Réserver</button>
                </div>
            </div>
        </div>
    `
}

// Filter cars
function filterCars() {
  const category = document.getElementById("category").value
  const transmission = document.getElementById("transmission").value
  const maxPrice = Number.parseInt(document.getElementById("priceRange").value)

  const filtered = allCars.filter((car) => {
    if (category && car.category !== category) return false
    if (transmission && car.transmission !== transmission) return false
    if (car.price > maxPrice) return false
    return true
  })

  displayCars(filtered)
}

// Initialize filters
function initFilters() {
  document.getElementById("category")?.addEventListener("change", filterCars)
  document.getElementById("transmission")?.addEventListener("change", filterCars)

  const priceRange = document.getElementById("priceRange")
  const priceValue = document.getElementById("priceValue")

  priceRange?.addEventListener("input", (e) => {
    priceValue.textContent = `${e.target.value}€/jour`
    filterCars()
  })
}

// Reserve car function
async function reserveCar(carId) {
  const reservationData = {
    carId,
    customerName: "Client Test",
    customerEmail: "client@test.fr",
    startDate: new Date().toISOString(),
    endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  }

  try {
    const response = await fetch(`${API_URL}/reservations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(reservationData),
    })

    const result = await response.json()

    if (response.ok) {
      alert("Réservation confirmée! Numéro de réservation: " + result.id)
    } else {
      alert("Erreur lors de la réservation")
    }
  } catch (error) {
    console.error("Error making reservation:", error)
    alert("Erreur lors de la réservation")
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  loadCars()
  initFilters()
})

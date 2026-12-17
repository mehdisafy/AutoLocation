// API Configuration
const API_URL = "http://localhost:3000/api"

// Fetch and display popular cars on homepage
async function loadPopularCars() {
  const carsContainer = document.getElementById("popularCars")
  if (!carsContainer) return

  try {
    const response = await fetch(`${API_URL}/cars?limit=3`)
    const cars = await response.json()

    carsContainer.innerHTML = cars.map((car) => createCarCard(car)).join("")
  } catch (error) {
    console.error("Error loading cars:", error)
    carsContainer.innerHTML = "<p>Impossible de charger les véhicules</p>"
  }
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

// Handle search form submission
function initSearchForm() {
  const searchForm = document.getElementById("searchForm")
  if (!searchForm) return

  searchForm.addEventListener("submit", async (e) => {
    e.preventDefault()

    const formData = new FormData(searchForm)
    const searchData = {
      location: formData.get("location"),
      pickupDate: formData.get("pickupDate"),
      returnDate: formData.get("returnDate"),
    }

    // Store search data and redirect to cars page
    sessionStorage.setItem("searchData", JSON.stringify(searchData))
    window.location.href = "/cars.html"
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
  loadPopularCars()
  initSearchForm()
})

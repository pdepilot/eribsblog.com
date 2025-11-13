// Weather data for major cities
const weatherData = [
  { city: "New York", temp: "72°F", condition: "Sunny", icon: "fa-sun" },
  { city: "London", temp: "58°F", condition: "Cloudy", icon: "fa-cloud" },
  {
    city: "Tokyo",
    temp: "65°F",
    condition: "Partly Cloudy",
    icon: "fa-cloud-sun",
  },
  { city: "Lagos", temp: "85°F", condition: "Sunny", icon: "fa-sun" },
  { city: "Paris", temp: "62°F", condition: "Rainy", icon: "fa-cloud-rain" },
  { city: "Dubai", temp: "95°F", condition: "Sunny", icon: "fa-sun" },
  { city: "Sydney", temp: "70°F", condition: "Clear", icon: "fa-sun" },
  { city: "Moscow", temp: "45°F", condition: "Snow", icon: "fa-snowflake" },
];

function updateWeatherTicker() {
  const weatherTicker = document.getElementById("weatherTicker");
  if (!weatherTicker) return;

  // Clear existing content
  weatherTicker.innerHTML = "";

  // Add weather items to ticker
  weatherData.forEach((weather) => {
    const weatherItem = document.createElement("div");
    weatherItem.className = "weather-ticker-item";
    weatherItem.innerHTML = `
                      <i class="fas ${weather.icon}"></i>
                      <span>${weather.city}: ${weather.temp} | ${weather.condition}</span>
                  `;
    weatherTicker.appendChild(weatherItem);
  });

  // Duplicate content for seamless loop
  weatherTicker.innerHTML += weatherTicker.innerHTML;
}

// Time and Weather Functionality
function updateDateTime() {
  const now = new Date();

  // Format date
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const dateString = now.toLocaleDateString("en-US", options);
  document.getElementById("currentDate").textContent = dateString;

  // Format time
  const timeString = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  document.getElementById("currentTime").textContent = timeString;
}

// Country coordinates data for the world map
const countries = [
  { name: "Nigeria", top: "48%", left: "52%", color: "#008450" },
  { name: "United States", top: "40%", left: "25%", color: "#0066cc" },
  { name: "United Kingdom", top: "33%", left: "48%", color: "#1a237e" },
  { name: "China", top: "40%", left: "72%", color: "#ffcc00" },
  { name: "Australia", top: "68%", left: "80%", color: "#e60000" },
  { name: "Brazil", top: "62%", left: "32%", color: "#008450" },
  { name: "Canada", top: "30%", left: "22%", color: "#0066cc" },
  { name: "Russia", top: "30%", left: "65%", color: "#1a237e" },
  { name: "India", top: "45%", left: "67%", color: "#ffcc00" },
  { name: "South Africa", top: "68%", left: "52%", color: "#008450" },
  { name: "Germany", top: "35%", left: "49%", color: "#1a237e" },
  { name: "France", top: "35%", left: "48%", color: "#0066cc" },
  { name: "Japan", top: "40%", left: "78%", color: "#e60000" },
  { name: "Mexico", top: "45%", left: "22%", color: "#008450" },
  { name: "Argentina", top: "70%", left: "30%", color: "#0066cc" },
  { name: "Egypt", top: "42%", left: "53%", color: "#ffcc00" },
  { name: "Kenya", top: "50%", left: "55%", color: "#008450" },
  { name: "Saudi Arabia", top: "42%", left: "58%", color: "#1a237e" },
  { name: "Turkey", top: "38%", left: "55%", color: "#e60000" },
  { name: "Indonesia", top: "55%", left: "75%", color: "#ffcc00" },
  { name: "Pakistan", top: "42%", left: "64%", color: "#008450" },
  { name: "Bangladesh", top: "45%", left: "68%", color: "#0066cc" },
  { name: "Vietnam", top: "48%", left: "72%", color: "#e60000" },
  { name: "Thailand", top: "50%", left: "70%", color: "#1a237e" },
  { name: "South Korea", top: "40%", left: "76%", color: "#0066cc" },
  { name: "Italy", top: "37%", left: "49%", color: "#008450" },
  { name: "Spain", top: "38%", left: "46%", color: "#e60000" },
  { name: "Ukraine", top: "34%", left: "53%", color: "#ffcc00" },
  { name: "Poland", top: "34%", left: "51%", color: "#1a237e" },
  { name: "Netherlands", top: "34%", left: "48%", color: "#0066cc" },
  { name: "Belgium", top: "34%", left: "48%", color: "#008450" },
  { name: "Sweden", top: "30%", left: "50%", color: "#0066cc" },
  { name: "Norway", top: "28%", left: "50%", color: "#1a237e" },
  { name: "Finland", top: "28%", left: "53%", color: "#008450" },
  { name: "Greece", top: "38%", left: "52%", color: "#e60000" },
  { name: "Portugal", top: "38%", left: "45%", color: "#ffcc00" },
  { name: "Ireland", top: "33%", left: "46%", color: "#008450" },
  { name: "Switzerland", top: "36%", left: "49%", color: "#e60000" },
  { name: "Austria", top: "36%", left: "50%", color: "#1a237e" },
  { name: "Czech Republic", top: "35%", left: "50%", color: "#0066cc" },
  { name: "Hungary", top: "36%", left: "51%", color: "#008450" },
  { name: "Romania", top: "36%", left: "52%", color: "#e60000" },
  { name: "Bulgaria", top: "37%", left: "52%", color: "#ffcc00" },
  { name: "Serbia", top: "37%", left: "51%", color: "#1a237e" },
  { name: "Croatia", top: "37%", left: "50%", color: "#0066cc" },
  { name: "Slovakia", top: "35%", left: "51%", color: "#008450" },
  { name: "Slovenia", top: "36%", left: "50%", color: "#e60000" },
  { name: "Lithuania", top: "32%", left: "52%", color: "#ffcc00" },
  { name: "Latvia", top: "31%", left: "52%", color: "#1a237e" },
  { name: "Estonia", top: "30%", left: "53%", color: "#0066cc" },
  { name: "Denmark", top: "32%", left: "49%", color: "#008450" },
  { name: "Iceland", top: "26%", left: "43%", color: "#e60000" },
  { name: "Malta", top: "40%", left: "50%", color: "#ffcc00" },
  { name: "Cyprus", top: "39%", left: "54%", color: "#1a237e" },
  { name: "Luxembourg", top: "35%", left: "48%", color: "#0066cc" },
  { name: "Monaco", top: "37%", left: "48%", color: "#008450" },
  { name: "Liechtenstein", top: "36%", left: "49%", color: "#e60000" },
  { name: "San Marino", top: "37%", left: "49%", color: "#ffcc00" },
  { name: "Andorra", top: "37%", left: "47%", color: "#1a237e" },
  { name: "Vatican City", top: "38%", left: "49%", color: "#0066cc" },
];

// Hamburger Menu Functionality
function initializeHamburgerMenu() {
  const hamburger = document.getElementById("hamburger");
  const navBar = document.getElementById("navBar");
  const navOverlay = document.getElementById("navOverlay");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

  if (!hamburger || !navBar || !navOverlay) {
    console.log("Hamburger menu elements not found");
    return;
  }

  function toggleMenu() {
    hamburger.classList.toggle("active");
    navBar.classList.toggle("active");
    navOverlay.classList.toggle("active");
    document.body.style.overflow = navBar.classList.contains("active")
      ? "hidden"
      : "";
  }

  hamburger.addEventListener("click", toggleMenu);
  navOverlay.addEventListener("click", toggleMenu);

  if (mobileMenuClose) {
    mobileMenuClose.addEventListener("click", toggleMenu);
  }

  // Close menu when clicking on nav links (mobile only)
  const navLinks = document.querySelectorAll(
    ".nav-bar a:not(.mobile-menu-close)"
  );
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        toggleMenu();
      }
    });
  });
}

// Interactive Map Functionality
function initializeInteractiveMap() {
  const exploreBtn = document.getElementById("exploreMap");
  const mapOverlay = document.getElementById("mapOverlay");
  const worldMap = document.getElementById("worldMap");
  const zoomInBtn = document.getElementById("zoomIn");
  const zoomOutBtn = document.getElementById("zoomOut");
  const resetMapBtn = document.getElementById("resetMap");

  // Add all countries to the map
  countries.forEach((country) => {
    const point = document.createElement("div");
    point.className = "map-point";
    point.style.top = country.top;
    point.style.left = country.left;
    point.style.backgroundColor = country.color;
    point.setAttribute("data-location", country.name);
    worldMap.appendChild(point);
  });

  if (exploreBtn && mapOverlay) {
    exploreBtn.addEventListener("click", function () {
      // Hide the overlay
      mapOverlay.classList.add("hidden");

      // Zoom in the map after a short delay
      setTimeout(() => {
        worldMap.classList.add("zoomed");
      }, 500);
    });
  }

  // Add click functionality to map points
  worldMap.addEventListener("click", function (e) {
    if (e.target.classList.contains("map-point")) {
      const location = e.target.getAttribute("data-location");
      alert(
        `Loading political analysis for ${location}...\n\nThis would display detailed information about the political climate, recent elections, and policy changes in ${location}.`
      );
    }
  });

  // Map zoom controls
  let currentScale = 1;

  zoomInBtn.addEventListener("click", function () {
    currentScale += 0.2;
    worldMap.style.transform = `scale(${currentScale})`;
  });

  zoomOutBtn.addEventListener("click", function () {
    currentScale = Math.max(0.5, currentScale - 0.2);
    worldMap.style.transform = `scale(${currentScale})`;
  });

  resetMapBtn.addEventListener("click", function () {
    currentScale = 1;
    worldMap.style.transform = `scale(${currentScale})`;
    worldMap.classList.remove("zoomed");
    mapOverlay.classList.remove("hidden");
  });

  // Draggable map functionality
  let isDragging = false;
  let startX, startY, scrollLeft, scrollTop;

  worldMap.addEventListener("mousedown", (e) => {
    if (worldMap.classList.contains("zoomed")) {
      isDragging = true;
      worldMap.style.cursor = "grabbing";
      startX = e.pageX - worldMap.offsetLeft;
      startY = e.pageY - worldMap.offsetTop;
      scrollLeft = worldMap.scrollLeft;
      scrollTop = worldMap.scrollTop;
    }
  });

  worldMap.addEventListener("mouseleave", () => {
    isDragging = false;
    worldMap.style.cursor = "grab";
  });

  worldMap.addEventListener("mouseup", () => {
    isDragging = false;
    worldMap.style.cursor = "grab";
  });

  worldMap.addEventListener("mousemove", (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - worldMap.offsetLeft;
    const y = e.pageY - worldMap.offsetTop;
    const walkX = (x - startX) * 2;
    const walkY = (y - startY) * 2;
    worldMap.scrollLeft = scrollLeft - walkX;
    worldMap.scrollTop = scrollTop - walkY;
  });
}

// Countdown Timer
function updateCountdown() {
  const electionDate = new Date("November 5, 2024 00:00:00").getTime();
  const now = new Date().getTime();
  const timeLeft = electionDate - now;

  const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
  );
  const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize hamburger menu
  initializeHamburgerMenu();

  // Initialize date and time
  updateDateTime();
  setInterval(updateDateTime, 60000);

  // Initialize weather ticker
  updateWeatherTicker();

  // Initialize search modal
  initializeSearchModal();

  // Initialize interactive map
  initializeInteractiveMap();

  // Initialize countdown
  setInterval(updateCountdown, 1000);
  updateCountdown();

  // Card hover effects
  const cards = document.querySelectorAll(".featured-card, .party-card");
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-10px)";
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });
  });

  // Back to Top Button
  const backToTopButton = document.getElementById("backToTop");
  if (backToTopButton) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTopButton.classList.add("show");
      } else {
        backToTopButton.classList.remove("show");
      }
    });

    backToTopButton.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  }
});

function initializeSearchModal() {
  const searchBtn = document.getElementById("searchBtn");
  const searchModal = document.getElementById("searchModal");
  const closeSearch = document.getElementById("closeSearch");
  const searchInput = document.getElementById("searchInput");
  const searchSubmit = document.getElementById("searchSubmit");
  const suggestionTags = document.querySelectorAll(".suggestion-tags span");

  if (!searchBtn) return;

  searchBtn.addEventListener("click", () => {
    searchModal.classList.add("active");
    searchInput.focus();
  });

  closeSearch.addEventListener("click", () => {
    searchModal.classList.remove("active");
  });

  searchModal.addEventListener("click", (e) => {
    if (e.target === searchModal) {
      searchModal.classList.remove("active");
    }
  });

  searchSubmit.addEventListener("click", performSearch);
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") performSearch();
  });

  suggestionTags.forEach((tag) => {
    tag.addEventListener("click", () => {
      searchInput.value = tag.textContent;
      performSearch();
    });
  });

  function performSearch() {
    const query = searchInput.value.trim();
    if (query) {
      alert(`Searching for: ${query}`);
      searchModal.classList.remove("active");
    }
  }
}

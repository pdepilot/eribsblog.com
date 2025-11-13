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
  {
    city: "Paris",
    temp: "62°F",
    condition: "Rainy",
    icon: "fa-cloud-rain",
  },
  { city: "Dubai", temp: "95°F", condition: "Sunny", icon: "fa-sun" },
  { city: "Sydney", temp: "70°F", condition: "Clear", icon: "fa-sun" },
  {
    city: "Moscow",
    temp: "45°F",
    condition: "Snow",
    icon: "fa-snowflake",
  },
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

// Hamburger Menu Functionality
function initializeHamburgerMenu() {
  const hamburger = document.getElementById("hamburger");
  const navBar = document.getElementById("navBar");
  const navOverlay = document.getElementById("navOverlay");
  const mobileMenuClose = document.getElementById("mobileMenuClose");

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
  mobileMenuClose.addEventListener("click", toggleMenu);

  // Close menu when clicking on a nav link
  const navLinks = document.querySelectorAll(".nav-bar a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        toggleMenu();
      }
    });
  });
}

// Live Updates Data with Nigeria & Africa Focus
const liveUpdatesData = [
  {
    time: "15:45",
    date: "Today",
    content:
      "Breaking: Nigerian Senate passes landmark education reform bill after third reading.",
    category: "Nigeria",
    image:
      "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    breaking: true,
    region: "nigeria",
  },
  {
    time: "15:32",
    date: "Today",
    content:
      "African Union announces new continental security initiative to combat terrorism.",
    category: "Africa",
    image:
      "https://images.unsplash.com/photo-1484318571209-661cf29a69c3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    breaking: false,
    region: "africa",
  },
  {
    time: "15:18",
    date: "Today",
    content:
      "Lagos State launches ambitious new infrastructure project to ease traffic congestion.",
    category: "Nigeria",
    image:
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    breaking: false,
    region: "nigeria",
  },
  {
    time: "14:55",
    date: "Today",
    content:
      "Kenyan tech startup raises $50 million in Series B funding round.",
    category: "Africa",
    image:
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    breaking: false,
    region: "africa",
  },
  {
    time: "14:40",
    date: "Today",
    content:
      "Breaking: ECOWAS emergency summit called over regional security concerns.",
    category: "Africa",
    image:
      "https://images.unsplash.com/photo-1551135049-8a33b5883817?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    breaking: true,
    region: "africa",
  },
  {
    time: "14:25",
    date: "Today",
    content:
      "Nigerian Super Eagles qualify for AFCON quarter-finals with stunning victory.",
    category: "Nigeria",
    image:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    breaking: false,
    region: "nigeria",
  },
  {
    time: "14:10",
    date: "Today",
    content:
      "South African scientists make breakthrough in renewable energy technology.",
    category: "Africa",
    image:
      "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    breaking: false,
    region: "africa",
  },
];

// Live Updates Functionality
let isPaused = false;
let updateInterval;

function initializeLiveUpdates() {
  const liveFeed = document.getElementById("liveFeed");
  const updateCount = document.getElementById("updateCount");
  const pauseBtn = document.getElementById("pauseUpdates");
  const refreshBtn = document.getElementById("refreshUpdates");

  // Initial population of live updates
  populateLiveUpdates();

  // Set up auto-update interval
  updateInterval = setInterval(() => {
    if (!isPaused) {
      addNewUpdate();
    }
  }, 15000);

  // Pause/Resume functionality
  pauseBtn.addEventListener("click", function () {
    isPaused = !isPaused;
    if (isPaused) {
      this.innerHTML = '<i class="fas fa-play"></i> Resume';
      clearInterval(updateInterval);
    } else {
      this.innerHTML = '<i class="fas fa-pause"></i> Pause';
      updateInterval = setInterval(() => {
        if (!isPaused) {
          addNewUpdate();
        }
      }, 15000);
    }
  });

  // Refresh functionality
  refreshBtn.addEventListener("click", function () {
    clearInterval(updateInterval);
    populateLiveUpdates();
    updateInterval = setInterval(() => {
      if (!isPaused) {
        addNewUpdate();
      }
    }, 15000);
  });

  // Map point interactions
  const mapPoints = document.querySelectorAll(".map-point");
  mapPoints.forEach((point) => {
    point.addEventListener("click", function () {
      const location = this.getAttribute("data-location");
      alert(`Loading news from ${location}...`);
    });
  });
}

function populateLiveUpdates() {
  const liveFeed = document.getElementById("liveFeed");
  const updateCount = document.getElementById("updateCount");

  // Clear existing content
  liveFeed.innerHTML = "";

  // Add all updates
  liveUpdatesData.forEach((update) => {
    addUpdateToFeed(update);
  });

  // Update count
  updateCount.textContent = `${liveUpdatesData.length} Updates`;
}

function addNewUpdate() {
  const africanCountries = [
    "Nigeria",
    "Ghana",
    "Kenya",
    "South Africa",
    "Egypt",
    "Ethiopia",
    "Tanzania",
  ];
  const categories = [
    "Politics",
    "Economy",
    "Sports",
    "Technology",
    "Health",
    "Education",
  ];
  const country =
    africanCountries[Math.floor(Math.random() * africanCountries.length)];
  const category = categories[Math.floor(Math.random() * categories.length)];

  const newUpdate = {
    time: new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    }),
    date: "Just Now",
    content: `New development in ${country}: ${category} update with breaking details emerging.`,
    category: country === "Nigeria" ? "Nigeria" : "Africa",
    image:
      "https://images.unsplash.com/photo-1588681664899-f142ff2dc9b1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
    breaking: Math.random() > 0.7,
    region: country === "Nigeria" ? "nigeria" : "africa",
  };

  addUpdateToFeed(newUpdate, true);

  // Update count
  const updateCount = document.getElementById("updateCount");
  const currentCount = parseInt(updateCount.textContent);
  updateCount.textContent = `${currentCount + 1} Updates`;
}

function addUpdateToFeed(update, isNew = false) {
  const liveFeed = document.getElementById("liveFeed");

  const liveItem = document.createElement("div");
  liveItem.className = `live-item ${update.breaking ? "breaking" : ""} ${
    update.region
  } ${isNew ? "new" : ""}`;

  liveItem.innerHTML = `
                <div class="live-item-image">
                    <img src="${update.image}" alt="${update.category}">
                </div>
                <div class="live-item-content">
                    <div class="live-time">
                        ${update.time}
                        <span class="live-date">${update.date}</span>
                    </div>
                    <div class="live-content">${update.content}</div>
                    <span class="live-category ${update.region}">${update.category}</span>
                </div>
            `;

  // Add to top of feed
  if (liveFeed.firstChild) {
    liveFeed.insertBefore(liveItem, liveFeed.firstChild);
  } else {
    liveFeed.appendChild(liveItem);
  }

  // Limit to 10 items
  if (liveFeed.children.length > 10) {
    liveFeed.removeChild(liveFeed.lastChild);
  }
}

// Particle Background for Hero Section
function createParticles() {
  const particlesContainer = document.getElementById("particlesContainer");
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    // Random size between 2px and 6px
    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;

    // Random position
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    // Random animation duration and delay
    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    particlesContainer.appendChild(particle);
  }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  // Initialize weather ticker
  updateWeatherTicker();

  // Initialize hamburger menu
  initializeHamburgerMenu();

  // Initialize date and time
  updateDateTime();
  setInterval(updateDateTime, 60000);

  // Initialize search modal
  initializeSearchModal();

  // Initialize live updates
  initializeLiveUpdates();

  // Initialize particle background
  createParticles();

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

function updateDateTime() {
  const now = new Date();
  const options = {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  };
  const dateString = now.toLocaleDateString("en-US", options);
  document.getElementById("currentDate").textContent = dateString;

  const timeString = now.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  document.getElementById("currentTime").textContent = timeString;
}

function initializeSearchModal() {
  const searchBtn = document.getElementById("searchBtn");
  const searchModal = document.getElementById("searchModal");
  const closeSearch = document.getElementById("closeSearch");
  const searchInput = document.getElementById("searchInput");
  const searchSubmit = document.getElementById("searchSubmit");
  const suggestionTags = document.querySelectorAll(".suggestion-tags span");

  if (!searchBtn) return;

  searchBtn.addEventListener("click", () => {
    alert("Search functionality would open here");
  });
}

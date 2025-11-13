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

// Simple particle effect for hero background
function createParticles(container) {
  const particleCount = 30;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.style.position = "absolute";
    particle.style.width = Math.random() * 5 + 2 + "px";
    particle.style.height = particle.style.width;
    particle.style.background =
      "rgba(255, 255, 255, " + (Math.random() * 0.3 + 0.1) + ")";
    particle.style.borderRadius = "50%";
    particle.style.left = Math.random() * 100 + "%";
    particle.style.top = Math.random() * 100 + "%";
    particle.style.animation = `float ${
      Math.random() * 10 + 10
    }s linear infinite`;
    particle.style.animationDelay = Math.random() * 5 + "s";

    container.appendChild(particle);
  }
}

// Scroll Reveal Animation
function revealOnScroll() {
  const reveals = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-scale"
  );

  reveals.forEach((element) => {
    const windowHeight = window.innerHeight;
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;

    if (elementTop < windowHeight - elementVisible) {
      element.classList.add("active");
    }
  });
}

// Initialize everything when page loads
document.addEventListener("DOMContentLoaded", function () {
  // Update time immediately and every minute
  updateDateTime();
  setInterval(updateDateTime, 60000);

  // Initialize weather ticker
  updateWeatherTicker();

  // Revolutionized Hamburger Menu Functionality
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

  // Back to Top Button
  const backToTopButton = document.getElementById("backToTop");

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

  // Simple search functionality
  const searchButtons = document.querySelectorAll(
    ".search-btn, .search-bar button"
  );
  const searchInputs = document.querySelectorAll(".search-bar input");

  searchButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const searchContainer = button.closest(".search-bar");
      if (searchContainer) {
        const input = searchContainer.querySelector("input");
        if (input.value.trim() !== "") {
          alert(`Searching for: ${input.value}`);
          input.value = "";
        }
      } else {
        const searchBar = document.querySelector(".search-bar");
        if (searchBar) {
          searchBar.scrollIntoView({ behavior: "smooth" });
          searchBar.querySelector("input").focus();
        }
      }
    });
  });

  // Newsletter form submission
  const newsletterForm = document.querySelector(".newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      if (email) {
        alert(`Thank you for subscribing with: ${email}`);
        newsletterForm.reset();
      }
    });
  }

  // Add hover effects to cards
  const cards = document.querySelectorAll(
    ".trending-card, .bus-tent2, .politics-tent, .video-card, .floating-card"
  );

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = card.classList.contains("floating-card")
        ? "scale(1.1) rotate(0deg)"
        : "translateY(-5px)";
      if (card.classList.contains("floating-card")) {
        card.style.zIndex = "10";
      }
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
      if (card.classList.contains("floating-card")) {
        card.style.zIndex = "";
      }
    });
  });

  // Scroll Reveal Animation
  revealOnScroll();
  window.addEventListener("scroll", revealOnScroll);

  // Enhanced Hero Section functionality
  const particlesContainer = document.getElementById("heroParticles");
  if (particlesContainer) {
    createParticles(particlesContainer);
  }

  // Enhanced breaking news ticker
  const tickerContent = document.querySelector(".ticker-content");
  if (tickerContent) {
    tickerContent.innerHTML += tickerContent.innerHTML;
  }
});

// News Fetching Functionality
const apiKey = "8ef96a52935e607246a0ee90f904cd65";

async function fetchNewsForSection(grid) {
  const category = grid.dataset.category || "general";
  grid.innerHTML = "<p>Loading...</p>";

  const url = `http://api.mediastack.com/v1/news?access_key=${apiKey}&categories=${category}&languages=en&limit=4`;
  const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(
    url
  )}`;

  try {
    const response = await fetch(proxyUrl);
    if (!response.ok) throw new Error(`HTTP ${response.status}`);

    const data = await response.json();
    const articles = Array.isArray(data.data) ? data.data : [];

    grid.innerHTML = "";

    if (articles.length === 0) {
      grid.innerHTML = "<p>No articles found.</p>";
      return;
    }

    articles.forEach((article) => {
      const newsCard = document.createElement("div");
      newsCard.className = "trending-card reveal";

      newsCard.innerHTML = `
                    <img src="${article.image || ""}" alt="${
        article.title || ""
      }">
                    <div class="trending-content">
                        <h3>${article.title || ""}</h3>
                        <p>${article.description || ""}</p>
                        <a href="${
                          article.url || "#"
                        }" target="_blank" rel="noopener">Read more</a>
                    </div>
                    `;

      grid.appendChild(newsCard);
    });
  } catch (error) {
    console.error(`Error fetching ${category} news:`, error);
    grid.innerHTML = "<p>Failed to load news.</p>";
  }
}

document
  .querySelectorAll(".trending-grid")
  .forEach((grid) => fetchNewsForSection(grid));

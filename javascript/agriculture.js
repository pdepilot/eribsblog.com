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

// Enhanced Agriculture Hero Section JavaScript
document.addEventListener("DOMContentLoaded", function () {
  // Update time immediately
  updateDateTime();

  // Update time every minute
  setInterval(updateDateTime, 60000);

  // Initialize weather ticker
  updateWeatherTicker();

  // Hamburger Menu Functionality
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

  // Animated counter for statistics
  const statNumbers = document.querySelectorAll(
    ".agro-stat-number[data-count]"
  );

  statNumbers.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-count"));
    const suffix = stat.textContent.includes("+") ? "+" : "";
    const duration = 2000; // Animation duration in ms
    const step = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
      current += step;
      if (current < target) {
        stat.textContent = Math.floor(current) + suffix;
        requestAnimationFrame(updateCounter);
      } else {
        stat.textContent = target + suffix;
      }
    };

    // Start counter when element is in viewport
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateCounter();
          observer.unobserve(entry.target);
        }
      });
    });

    observer.observe(stat);
  });

  // Enhanced floating elements animation
  const floatingElements = document.querySelectorAll(".agro-floating-element");
  floatingElements.forEach((element, index) => {
    element.style.animationDelay = `${index * 2}s`;
  });

  // CTA button interactions
  const ctaButtons = document.querySelectorAll(".agro-cta-btn");
  ctaButtons.forEach((button) => {
    button.addEventListener("click", function () {
      if (this.classList.contains("agro-cta-primary")) {
        // Scroll to agriculture tech section
        document.querySelector(".featured-agriculture").scrollIntoView({
          behavior: "smooth",
        });
      } else if (this.classList.contains("agro-cta-secondary")) {
        // Scroll to sustainable practices
        document.querySelector(".farming-opportunities").scrollIntoView({
          behavior: "smooth",
        });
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
  const newsletterForm = document.querySelector(".agriculture-newsletter-form");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector('input[type="email"]').value;
      if (email) {
        alert(
          `Thank you for subscribing to our agriculture newsletter with: ${email}`
        );
        newsletterForm.reset();
      }
    });
  }

  // Add hover effects to cards
  const cards = document.querySelectorAll(
    ".agriculture-card, .agro-article-card, .innovator-card, .farming-opportunity-card"
  );
  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.style.transform = "translateY(-5px)";
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "translateY(0)";
    });
  });

  // Market data simulation (for demo purposes)
  function updateMarketData() {
    const changes = document.querySelectorAll(".agriculture-change");
    changes.forEach((change) => {
      // Simulate small random changes
      const isPositive = Math.random() > 0.4;
      const changeValue = (Math.random() * 2).toFixed(2);

      if (isPositive) {
        change.textContent = `+${changeValue}%`;
        change.className = "agriculture-change positive";
      } else {
        change.textContent = `-${changeValue}%`;
        change.className = "agriculture-change negative";
      }
    });
  }

  // Update market data every 10 seconds (for demo)
  setInterval(updateMarketData, 10000);

  // Enhanced Scroll Reveal Animation
  function revealOnScroll() {
    const reveals = document.querySelectorAll(
      ".reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate, .reveal-stagger"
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

  // Initial check on page load
  revealOnScroll();

  // Check on scroll
  window.addEventListener("scroll", revealOnScroll);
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

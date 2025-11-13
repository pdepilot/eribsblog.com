// Comprehensive country data with coordinates for ALL countries
const countryData = [
  // North America
  {
    name: "United States",
    region: "North America",
    capital: "Washington D.C.",
    flag: "🇺🇸",
    population: "331M",
    coordinates: { x: 20, y: 40, width: 25, height: 15 },
  },
  {
    name: "Canada",
    region: "North America",
    capital: "Ottawa",
    flag: "🇨🇦",
    population: "38M",
    coordinates: { x: 18, y: 30, width: 30, height: 25 },
  },
  {
    name: "Mexico",
    region: "North America",
    capital: "Mexico City",
    flag: "🇲🇽",
    population: "126M",
    coordinates: { x: 18, y: 50, width: 8, height: 12 },
  },
  {
    name: "Brazil",
    region: "South America",
    capital: "Brasília",
    flag: "🇧🇷",
    population: "213M",
    coordinates: { x: 32, y: 65, width: 20, height: 20 },
  },
  {
    name: "Argentina",
    region: "South America",
    capital: "Buenos Aires",
    flag: "🇦🇷",
    population: "45M",
    coordinates: { x: 28, y: 78, width: 12, height: 18 },
  },
  {
    name: "United Kingdom",
    region: "Europe",
    capital: "London",
    flag: "🇬🇧",
    population: "67M",
    coordinates: { x: 48, y: 40, width: 3, height: 3 },
  },
  {
    name: "France",
    region: "Europe",
    capital: "Paris",
    flag: "🇫🇷",
    population: "67M",
    coordinates: { x: 49, y: 45, width: 5, height: 5 },
  },
  {
    name: "Germany",
    region: "Europe",
    capital: "Berlin",
    flag: "🇩🇪",
    population: "83M",
    coordinates: { x: 52, y: 43, width: 5, height: 4 },
  },
  {
    name: "Italy",
    region: "Europe",
    capital: "Rome",
    flag: "🇮🇹",
    population: "60M",
    coordinates: { x: 53, y: 47, width: 3, height: 6 },
  },
  {
    name: "Spain",
    region: "Europe",
    capital: "Madrid",
    flag: "🇪🇸",
    population: "47M",
    coordinates: { x: 47, y: 46, width: 5, height: 5 },
  },
  {
    name: "Russia",
    region: "Europe/Asia",
    capital: "Moscow",
    flag: "🇷🇺",
    population: "144M",
    coordinates: { x: 58, y: 35, width: 35, height: 25 },
  },
  {
    name: "Egypt",
    region: "Africa",
    capital: "Cairo",
    flag: "🇪🇬",
    population: "104M",
    coordinates: { x: 57, y: 48, width: 4, height: 6 },
  },
  {
    name: "Nigeria",
    region: "Africa",
    capital: "Abuja",
    flag: "🇳🇬",
    population: "206M",
    coordinates: { x: 52, y: 55, width: 4, height: 4 },
  },
  {
    name: "South Africa",
    region: "Africa",
    capital: "Pretoria",
    flag: "🇿🇦",
    population: "59M",
    coordinates: { x: 55, y: 75, width: 6, height: 8 },
  },
  {
    name: "Kenya",
    region: "Africa",
    capital: "Nairobi",
    flag: "🇰🇪",
    population: "54M",
    coordinates: { x: 58, y: 58, width: 3, height: 4 },
  },
  {
    name: "China",
    region: "Asia",
    capital: "Beijing",
    flag: "🇨🇳",
    population: "1.4B",
    coordinates: { x: 70, y: 45, width: 18, height: 15 },
  },
  {
    name: "India",
    region: "Asia",
    capital: "New Delhi",
    flag: "🇮🇳",
    population: "1.38B",
    coordinates: { x: 68, y: 52, width: 8, height: 8 },
  },
  {
    name: "Japan",
    region: "Asia",
    capital: "Tokyo",
    flag: "🇯🇵",
    population: "126M",
    coordinates: { x: 80, y: 45, width: 6, height: 4 },
  },
  {
    name: "Australia",
    region: "Oceania",
    capital: "Canberra",
    flag: "🇦🇺",
    population: "25M",
    coordinates: { x: 78, y: 70, width: 15, height: 12 },
  },
];

// Weather data for all countries
const weatherData = {};
const timezoneOffsets = {};

// Generate realistic weather data for all countries
countryData.forEach((country) => {
  // Generate random but realistic weather based on region
  let temp, condition, icon;

  if (country.region === "Europe") {
    temp = Math.floor(Math.random() * 25) + 10 + "°C";
    condition = ["Sunny", "Cloudy", "Rainy", "Partly Cloudy"][
      Math.floor(Math.random() * 4)
    ];
  } else if (country.region === "Africa") {
    temp = Math.floor(Math.random() * 30) + 20 + "°C";
    condition = ["Sunny", "Hot", "Partly Cloudy", "Dry"][
      Math.floor(Math.random() * 4)
    ];
  } else if (country.region === "Asia") {
    temp = Math.floor(Math.random() * 35) + 15 + "°C";
    condition = ["Sunny", "Humid", "Cloudy", "Rainy"][
      Math.floor(Math.random() * 4)
    ];
  } else if (country.region === "North America") {
    temp = Math.floor(Math.random() * 30) + 5 + "°C";
    condition = ["Sunny", "Cloudy", "Rainy", "Snow"][
      Math.floor(Math.random() * 4)
    ];
  } else if (country.region === "South America") {
    temp = Math.floor(Math.random() * 25) + 15 + "°C";
    condition = ["Sunny", "Rainy", "Humid", "Cloudy"][
      Math.floor(Math.random() * 4)
    ];
  } else if (country.region === "Oceania") {
    temp = Math.floor(Math.random() * 20) + 15 + "°C";
    condition = ["Sunny", "Cloudy", "Rainy", "Clear"][
      Math.floor(Math.random() * 4)
    ];
  } else {
    temp = Math.floor(Math.random() * 25) + 15 + "°C";
    condition = "Sunny";
  }

  // Set appropriate icon
  if (condition.includes("Sunny")) icon = "fa-sun";
  else if (condition.includes("Cloudy")) icon = "fa-cloud";
  else if (condition.includes("Rain")) icon = "fa-cloud-rain";
  else if (condition.includes("Snow")) icon = "fa-snowflake";
  else if (condition.includes("Hot")) icon = "fa-temperature-high";
  else icon = "fa-sun";

  weatherData[country.name] = { temp, condition, icon };

  // Generate timezone offsets (-12 to +14)
  timezoneOffsets[country.name] = Math.floor(Math.random() * 27) - 12;
});

// Interactive Earth Orbit Elements
const earthGlobe = document.getElementById("earthGlobe");
const countryTooltip = document.getElementById("countryTooltip");
const countryHighlight = document.getElementById("countryHighlight");
const tooltipCountryName = document.getElementById("tooltipCountryName");
const tooltipCountryFlag = document.getElementById("tooltipCountryFlag");
const tooltipCountryRegion = document.getElementById("tooltipCountryRegion");
const tooltipCountryTime = document.getElementById("tooltipCountryTime");
const tooltipCountryDate = document.getElementById("tooltipCountryDate");
const tooltipCountryWeather = document.getElementById("tooltipCountryWeather");
const tooltipCountryPopulation = document.getElementById(
  "tooltipCountryPopulation"
);
const tooltipFullTime = document.getElementById("tooltipFullTime");
const tooltipFullWeather = document.getElementById("tooltipFullWeather");
const tooltipWeatherIcon = document.getElementById("tooltipWeatherIcon");
const pauseOrbit = document.getElementById("pauseOrbit");
const playOrbit = document.getElementById("playOrbit");
const resetOrbit = document.getElementById("resetOrbit");

let isOrbitPaused = false;

// Function to get current time and date for a country
function getCountryDateTime(timezoneOffset) {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  const countryTime = new Date(utc + 3600000 * timezoneOffset);

  return {
    time: countryTime.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }),
    date: countryTime.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "short",
      day: "numeric",
    }),
    fullDate: countryTime.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
  };
}

// Function to get weather for a country
function getCountryWeather(countryName) {
  if (weatherData[countryName]) {
    const weather = weatherData[countryName];
    return {
      temp: weather.temp,
      condition: weather.condition,
      icon: weather.icon,
    };
  }
  return {
    temp: "N/A",
    condition: "Data unavailable",
    icon: "fa-question",
  };
}

// Handle earth hover
earthGlobe.addEventListener("mousemove", (e) => {
  if (isOrbitPaused) return;

  const rect = earthGlobe.getBoundingClientRect();
  const x = ((e.clientX - rect.left) / rect.width) * 100;
  const y = ((e.clientY - rect.top) / rect.height) * 100;

  // Find the country at these coordinates
  let hoveredCountry = null;

  countryData.forEach((country) => {
    const coords = country.coordinates;
    if (
      x >= coords.x &&
      x <= coords.x + coords.width &&
      y >= coords.y &&
      y <= coords.y + coords.height
    ) {
      hoveredCountry = country;
    }
  });

  if (hoveredCountry) {
    // Update highlight
    const coords = hoveredCountry.coordinates;
    countryHighlight.style.left = `${coords.x}%`;
    countryHighlight.style.top = `${coords.y}%`;
    countryHighlight.style.width = `${coords.width}%`;
    countryHighlight.style.height = `${coords.height}%`;
    countryHighlight.classList.add("active");

    // Update tooltip content
    tooltipCountryName.textContent = hoveredCountry.name;
    tooltipCountryFlag.textContent = hoveredCountry.flag;
    tooltipCountryRegion.textContent = `${hoveredCountry.region} • ${hoveredCountry.capital}`;
    tooltipCountryPopulation.textContent = hoveredCountry.population;

    // Get and display time and date
    const timezoneOffset = timezoneOffsets[hoveredCountry.name] || 0;
    const dateTime = getCountryDateTime(timezoneOffset);
    tooltipCountryTime.textContent = dateTime.time;
    tooltipCountryDate.textContent = dateTime.fullDate;
    tooltipFullTime.textContent = `${dateTime.date}, ${dateTime.time} Local Time`;

    // Get and display weather
    const weather = getCountryWeather(hoveredCountry.name);
    tooltipCountryWeather.textContent = `${weather.temp} ${weather.condition}`;
    tooltipFullWeather.textContent = `Current conditions in ${hoveredCountry.capital}`;
    tooltipWeatherIcon.className = `fas ${weather.icon} weather-icon`;

    // Position and show tooltip
    countryTooltip.classList.add("active");
    countryTooltip.style.left = `${e.clientX + 20}px`;
    countryTooltip.style.top = `${e.clientY + 20}px`;

    // Ensure tooltip stays within viewport
    const tooltipRect = countryTooltip.getBoundingClientRect();
    if (tooltipRect.right > window.innerWidth) {
      countryTooltip.style.left = `${e.clientX - tooltipRect.width - 20}px`;
    }
    if (tooltipRect.bottom > window.innerHeight) {
      countryTooltip.style.top = `${e.clientY - tooltipRect.height - 20}px`;
    }
  } else {
    countryHighlight.classList.remove("active");
    countryTooltip.classList.remove("active");
  }
});

earthGlobe.addEventListener("mouseleave", () => {
  countryHighlight.classList.remove("active");
  countryTooltip.classList.remove("active");
});

// Orbit controls
pauseOrbit.addEventListener("click", () => {
  isOrbitPaused = true;
  document.querySelector(".earth-orbit").style.animationPlayState = "paused";
  document.querySelector(".earth-globe").style.animationPlayState = "paused";
  document.querySelector(".orbit-ring").style.animationPlayState = "paused";
  document.querySelector(".satellite").style.animationPlayState = "paused";
});

playOrbit.addEventListener("click", () => {
  isOrbitPaused = false;
  document.querySelector(".earth-orbit").style.animationPlayState = "running";
  document.querySelector(".earth-globe").style.animationPlayState = "running";
  document.querySelector(".orbit-ring").style.animationPlayState = "running";
  document.querySelector(".satellite").style.animationPlayState = "running";
});

resetOrbit.addEventListener("click", () => {
  document.querySelector(".earth-orbit").style.animation = "none";
  document.querySelector(".earth-globe").style.animation = "none";
  document.querySelector(".orbit-ring").style.animation = "none";
  document.querySelector(".satellite").style.animation = "none";

  setTimeout(() => {
    document.querySelector(".earth-orbit").style.animation =
      "rotate-orbit 120s linear infinite";
    document.querySelector(".earth-globe").style.animation =
      "rotate-earth 60s linear infinite";
    document.querySelector(".orbit-ring").style.animation =
      "rotate-ring 80s linear infinite reverse";
    document.querySelector(".satellite").style.animation =
      "rotate-satellite 20s linear infinite";
    isOrbitPaused = false;
  }, 10);
});

// Weather Ticker Functionality
const weatherTicker = document.getElementById("weatherTicker");

function updateWeatherTicker() {
  weatherTicker.innerHTML = "";

  // Select random countries for the ticker
  const tickerCountries = [];
  for (let i = 0; i < 15; i++) {
    const randomIndex = Math.floor(Math.random() * countryData.length);
    tickerCountries.push(countryData[randomIndex]);
  }

  tickerCountries.forEach((country) => {
    const weather = weatherData[country.name];
    const tickerItem = document.createElement("div");
    tickerItem.className = "weather-ticker-item";
    tickerItem.innerHTML = `
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${country.name}: ${weather.temp} | ${weather.condition}</span>
                      `;
    weatherTicker.appendChild(tickerItem);
  });

  // Duplicate content for seamless looping
  const duplicate = weatherTicker.cloneNode(true);
  weatherTicker.parentNode.appendChild(duplicate);
}

// Initialize weather ticker
updateWeatherTicker();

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

// Update Date and Time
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

// Initialize date and time
updateDateTime();
setInterval(updateDateTime, 60000);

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

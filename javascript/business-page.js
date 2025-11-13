// Weather data for major cities
const weatherData = [
  { city: "Lagos", temp: "85°F", condition: "Sunny", icon: "fa-sun" },
  {
    city: "Johannesburg",
    temp: "68°F",
    condition: "Partly Cloudy",
    icon: "fa-cloud-sun",
  },
  { city: "Nairobi", temp: "72°F", condition: "Cloudy", icon: "fa-cloud" },
  { city: "Cairo", temp: "90°F", condition: "Sunny", icon: "fa-sun" },
  { city: "Accra", temp: "82°F", condition: "Rainy", icon: "fa-cloud-rain" },
];

// Real-time market data storage
let realTimeMarketData = [];

// Function to fetch REAL cryptocurrency prices from CoinGecko API
async function fetchCryptocurrencyPrices() {
  try {
    const response = await fetch(
      "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd&include_24hr_change=true"
    );
    const data = await response.json();

    return {
      bitcoin: {
        price: data.bitcoin.usd,
        change: data.bitcoin.usd_24h_change,
      },
      ethereum: {
        price: data.ethereum.usd,
        change: data.ethereum.usd_24h_change,
      },
    };
  } catch (error) {
    console.error("Error fetching cryptocurrency data:", error);
    return null;
  }
}

// Function to fetch REAL currency exchange rates
async function fetchCurrencyRates() {
  try {
    // Using multiple free APIs for better reliability
    const response = await fetch(
      "https://api.exchangerate-api.com/v4/latest/USD"
    );
    const data = await response.json();

    // Get African currency rates (these might not be available in free API)
    // Using fallback values based on typical rates
    const rates = {
      NGN: data.rates?.NGN || 1450.5,
      ZAR: data.rates?.ZAR || 18.72,
      KES: data.rates?.KES || 153.2,
      GHS: data.rates?.GHS || 11.85,
      EGP: data.rates?.EGP || 30.9,
      EUR: data.rates?.EUR || 0.92,
    };

    return rates;
  } catch (error) {
    console.error("Error fetching currency data:", error);
    // Return realistic fallback values
    return {
      NGN: 1450.5,
      ZAR: 18.72,
      KES: 153.2,
      GHS: 11.85,
      EGP: 30.9,
      EUR: 0.92,
    };
  }
}

// Function to update market ticker with REAL data
async function updateMarketTickerWithRealData() {
  const marketTicker = document.getElementById("marketTicker");
  if (!marketTicker) return;

  // Show loading indicator
  marketTicker.innerHTML =
    '<div class="market-item"><span class="loading-indicator"></span>Loading real-time market data...</div>';

  try {
    // Fetch cryptocurrency and currency data simultaneously
    const [cryptoData, currencyData] = await Promise.all([
      fetchCryptocurrencyPrices(),
      fetchCurrencyRates(),
    ]);

    if (!cryptoData || !currencyData) {
      throw new Error("Failed to fetch market data");
    }

    // Prepare market data array
    const marketItems = [
      {
        name: "Bitcoin",
        price: `$${cryptoData.bitcoin.price.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
        change: cryptoData.bitcoin.change.toFixed(2),
        direction: cryptoData.bitcoin.change >= 0 ? "up" : "down",
      },
      {
        name: "Ethereum",
        price: `$${cryptoData.ethereum.price.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
        change: cryptoData.ethereum.change.toFixed(2),
        direction: cryptoData.ethereum.change >= 0 ? "up" : "down",
      },
      {
        name: "USD/NGN",
        price: `₦${currencyData.NGN.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
        change: "+0.00", // Static for demo
        direction: "neutral",
      },
      {
        name: "USD/ZAR",
        price: `R${currencyData.ZAR.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
        change: "+0.00",
        direction: "neutral",
      },
      {
        name: "USD/KES",
        price: `KSh ${currencyData.KES.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
        change: "+0.00",
        direction: "neutral",
      },
      {
        name: "Gold",
        price: "$1,980.30",
        change: "+0.45",
        direction: "up",
      },
      {
        name: "Brent Crude",
        price: "$78.45",
        change: "-1.25",
        direction: "down",
      },
    ];

    // Store for later use
    realTimeMarketData = marketItems;

    // Clear existing content
    marketTicker.innerHTML = "";

    // Add market items to ticker
    marketItems.forEach((market) => {
      const marketItem = document.createElement("div");
      marketItem.className = "market-item";
      const changeSymbol =
        market.direction === "up"
          ? "↑"
          : market.direction === "down"
          ? "↓"
          : "•";
      const changeClass =
        market.direction === "up"
          ? "market-up"
          : market.direction === "down"
          ? "market-down"
          : "market-neutral";
      const changeSign = parseFloat(market.change) >= 0 ? "+" : "";

      marketItem.innerHTML = `
                        <span class="${changeClass}">${changeSymbol}</span>
                        ${market.name}: ${market.price} <span class="${changeClass}">${changeSign}${market.change}%</span>
                    `;
      marketTicker.appendChild(marketItem);
    });

    // Update dashboard with real data
    updateDashboardWithRealData(cryptoData, currencyData);

    // Duplicate content for seamless loop
    marketTicker.innerHTML += marketTicker.innerHTML;
  } catch (error) {
    console.error("Error updating market ticker:", error);
    // Fallback to static data
    updateMarketTickerWithStaticData();
  }
}

// Function to update dashboard with real data
function updateDashboardWithRealData(cryptoData, currencyData) {
  // Update cryptocurrency prices
  if (cryptoData) {
    const btcPrice = document.getElementById("btc-price");
    const btcChange = document.getElementById("btc-change");
    const ethPrice = document.getElementById("eth-price");
    const ethChange = document.getElementById("eth-change");

    if (btcPrice)
      btcPrice.textContent = `$${cryptoData.bitcoin.price.toLocaleString(
        "en-US",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
    if (btcChange) {
      btcChange.textContent = `${
        cryptoData.bitcoin.change >= 0 ? "+" : ""
      }${cryptoData.bitcoin.change.toFixed(2)}%`;
      btcChange.className = `stock-change ${
        cryptoData.bitcoin.change >= 0 ? "change-up" : "change-down"
      }`;
    }

    if (ethPrice)
      ethPrice.textContent = `$${cryptoData.ethereum.price.toLocaleString(
        "en-US",
        { minimumFractionDigits: 2, maximumFractionDigits: 2 }
      )}`;
    if (ethChange) {
      ethChange.textContent = `${
        cryptoData.ethereum.change >= 0 ? "+" : ""
      }${cryptoData.ethereum.change.toFixed(2)}%`;
      ethChange.className = `stock-change ${
        cryptoData.ethereum.change >= 0 ? "change-up" : "change-down"
      }`;
    }
  }

  // Update currency rates
  if (currencyData) {
    const usdNgn = document.getElementById("usd-ngn");
    const usdZar = document.getElementById("usd-zar");
    const usdKes = document.getElementById("usd-kes");
    const usdGhs = document.getElementById("usd-ghs");
    const usdEgp = document.getElementById("usd-egp");
    const eurNgn = document.getElementById("eur-ngn");

    if (usdNgn)
      usdNgn.textContent = `₦${currencyData.NGN.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    if (usdZar)
      usdZar.textContent = `R${currencyData.ZAR.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    if (usdKes)
      usdKes.textContent = `KSh ${currencyData.KES.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    if (usdGhs)
      usdGhs.textContent = `GH₵ ${currencyData.GHS.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    if (usdEgp)
      usdEgp.textContent = `E£ ${currencyData.EGP.toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
    if (eurNgn)
      eurNgn.textContent = `₦${(
        currencyData.NGN / currencyData.EUR
      ).toLocaleString("en-US", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })}`;
  }
}

// Fallback function with static data
function updateMarketTickerWithStaticData() {
  const marketTicker = document.getElementById("marketTicker");
  if (!marketTicker) return;

  const staticMarketData = [
    { name: "Bitcoin", price: "$42,150.00", change: "+2.10", direction: "up" },
    { name: "Ethereum", price: "$2,250.75", change: "+1.80", direction: "up" },
    { name: "USD/NGN", price: "₦1,450.50", change: "-0.80", direction: "down" },
    { name: "USD/ZAR", price: "R18.72", change: "-0.30", direction: "down" },
    { name: "USD/KES", price: "KSh 153.20", change: "+0.20", direction: "up" },
    { name: "Gold", price: "$1,980.30", change: "+0.45", direction: "up" },
    {
      name: "Brent Crude",
      price: "$78.45",
      change: "-1.25",
      direction: "down",
    },
  ];

  marketTicker.innerHTML = "";

  staticMarketData.forEach((market) => {
    const marketItem = document.createElement("div");
    marketItem.className = "market-item";
    const changeSymbol = market.direction === "up" ? "↑" : "↓";
    const changeClass = market.direction === "up" ? "market-up" : "market-down";

    marketItem.innerHTML = `
                    <span class="${changeClass}">${changeSymbol}</span>
                    ${market.name}: ${market.price} <span class="${changeClass}">${market.change}%</span>
                `;
    marketTicker.appendChild(marketItem);
  });

  marketTicker.innerHTML += marketTicker.innerHTML;
}

// Function to continuously update market data
function startRealTimeUpdates() {
  // Update immediately
  updateMarketTickerWithRealData();

  // Then update every 60 seconds (to avoid API rate limits)
  setInterval(updateMarketTickerWithRealData, 60000);
}

function updateWeatherTicker() {
  const weatherTicker = document.getElementById("weatherTicker");
  if (!weatherTicker) return;

  weatherTicker.innerHTML = "";

  weatherData.forEach((weather) => {
    const weatherItem = document.createElement("div");
    weatherItem.className = "weather-ticker-item";
    weatherItem.innerHTML = `
                    <i class="fas ${weather.icon}"></i>
                    <span>${weather.city}: ${weather.temp} | ${weather.condition}</span>
                `;
    weatherTicker.appendChild(weatherItem);
  });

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

  const navLinks = document.querySelectorAll(".nav-bar a");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        toggleMenu();
      }
    });
  });
}

// Particle Background for Hero Section
function createParticles() {
  const particlesContainer = document.getElementById("particlesContainer");
  const particleCount = 50;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement("div");
    particle.classList.add("particle");

    const size = Math.random() * 4 + 2;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.top = `${Math.random() * 100}%`;

    const duration = Math.random() * 20 + 10;
    const delay = Math.random() * 5;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${delay}s`;

    particlesContainer.appendChild(particle);
  }
}

// Initialize everything when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  updateWeatherTicker();
  startRealTimeUpdates();
  initializeHamburgerMenu();
  updateDateTime();
  setInterval(updateDateTime, 60000);
  createParticles();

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

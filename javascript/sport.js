// API Configuration
const API_CONFIG = {
  baseUrl: "https://api.football-data.org/v4",
  apiKey: "81a2ea0481354cdba514212cf4662562",

  // League IDs for different competitions
  leagueIds: {
    "premier-league": "PL",
    "la-liga": "PD",
    "serie-a": "SA",
    bundesliga: "BL1",
    "ligue-1": "FL1",
    "champions-league": "CL",
    "europa-league": "ELC",
    african: "CLI",
  },
};

// Data storage
let footballData = {
  matches: {},
  standings: {},
  lastUpdated: {},
};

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

// Football ticker data
const footballTickerData = [
  {
    text: "LIVE: Manchester City 2 - 1 Liverpool - Premier League",
    live: true,
  },
  {
    text: "GOAL: Barcelona scores against Real Madrid in El Clásico",
    live: true,
  },
  { text: "BREAKING: Nigeria qualifies for AFCON quarter-finals", live: false },
  { text: "LIVE: Bayern Munich vs Dortmund - Bundesliga clash", live: true },
  { text: "FT: Chelsea 1 - 0 Arsenal - London derby concludes", live: false },
  { text: "INJURY UPDATE: PSG star out for 3 weeks", live: false },
];

// Make API request with error handling
async function makeApiRequest(url) {
  try {
    const headers = {
      "X-Auth-Token": API_CONFIG.apiKey,
    };

    const response = await fetch(url, { headers });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("API request failed:", error);
    return null;
  }
}

// Fetch matches for a specific league
async function fetchMatches(league) {
  const leagueId = API_CONFIG.leagueIds[league];

  if (!leagueId) {
    console.error(`No league ID found for: ${league}`);
    return null;
  }

  const url = `${API_CONFIG.baseUrl}/competitions/${leagueId}/matches?status=LIVE,SCHEDULED,FINISHED&limit=10`;
  return await makeApiRequest(url);
}

// Fetch standings for a specific league
async function fetchStandings(league) {
  const leagueId = API_CONFIG.leagueIds[league];

  if (!leagueId) {
    console.error(`No league ID found for: ${league}`);
    return null;
  }

  const url = `${API_CONFIG.baseUrl}/competitions/${leagueId}/standings`;
  return await makeApiRequest(url);
}

// Process matches data from API
function processMatchesData(apiData, league) {
  if (!apiData || !apiData.matches) {
    return getDemoMatches(league);
  }

  return apiData.matches.map((match) => {
    // Determine match status
    let status = "upcoming";
    if (match.status === "LIVE") status = "live";
    if (match.status === "IN_PLAY") status = "live";
    if (match.status === "FINISHED") status = "finished";
    if (match.status === "PAUSED") status = "live";

    // Format match time
    let time = "";
    if (status === "live") {
      time = match.minute ? `${match.minute}'` : "LIVE";
    } else if (status === "upcoming") {
      const matchDate = new Date(match.utcDate);
      time = matchDate.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
    } else if (status === "finished") {
      time = "FT";
    }

    // Create events array
    const events = [];
    if (match.goals && match.goals.length > 0) {
      match.goals.forEach((goal) => {
        events.push({
          time: `${goal.minute}'`,
          type: "goal",
          team: goal.team.id === match.homeTeam.id ? "home" : "away",
          player: goal.scorer?.name || "Unknown",
        });
      });
    }

    // Add bookings (yellow/red cards)
    if (match.bookings && match.bookings.length > 0) {
      match.bookings.forEach((booking) => {
        events.push({
          time: `${booking.minute}'`,
          type: booking.card === "YELLOW_CARD" ? "yellow-card" : "red-card",
          team: booking.team.id === match.homeTeam.id ? "home" : "away",
          player: booking.player?.name || "Unknown",
        });
      });
    }

    return {
      id: match.id,
      competition: match.competition?.name || league.toUpperCase(),
      status: status,
      time: time,
      homeTeam: {
        name: match.homeTeam?.name || "Home Team",
        logo: match.homeTeam?.crest || getDefaultTeamLogo(match.homeTeam?.name),
        score: match.score?.fullTime?.home || match.score?.halfTime?.home || 0,
      },
      awayTeam: {
        name: match.awayTeam?.name || "Away Team",
        logo: match.awayTeam?.crest || getDefaultTeamLogo(match.awayTeam?.name),
        score: match.score?.fullTime?.away || match.score?.halfTime?.away || 0,
      },
      events: events,
    };
  });
}

// Process standings data from API
function processStandingsData(apiData, league) {
  if (!apiData || !apiData.standings || apiData.standings.length === 0) {
    return getDemoStandings(league);
  }

  // Find the total standings table (not grouped by stage)
  const table =
    apiData.standings.find((s) => s.type === "TOTAL") || apiData.standings[0];

  if (!table || !table.table) {
    return getDemoStandings(league);
  }

  return table.table.map((team) => ({
    position: team.position,
    team: team.team.name,
    played: team.playedGames,
    won: team.won,
    drawn: team.draw,
    lost: team.lost,
    goalsFor: team.goalsFor,
    goalsAgainst: team.goalsAgainst,
    goalDifference: team.goalDifference,
    points: team.points,
  }));
}

// Get default team logo
function getDefaultTeamLogo(teamName) {
  return "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Football_iu_1996.svg/1200px-Football_iu_1996.svg.png";
}

// Get demo matches data (fallback when API fails)
function getDemoMatches(league) {
  const demoData = {
    "premier-league": [
      {
        id: 1,
        competition: "Premier League",
        status: "live",
        time: "65'",
        homeTeam: {
          name: "Manchester City",
          logo: "https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Manchester_City_FC_badge.svg/1200px-Manchester_City_FC_badge.svg.png",
          score: 2,
        },
        awayTeam: {
          name: "Liverpool",
          logo: "https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Liverpool_FC.svg/1200px-Liverpool_FC.svg.png",
          score: 1,
        },
        events: [
          { time: "23'", type: "goal", team: "home", player: "Haaland" },
          { time: "45+2'", type: "goal", team: "away", player: "Salah" },
          { time: "58'", type: "goal", team: "home", player: "De Bruyne" },
          {
            time: "62'",
            type: "yellow-card",
            team: "away",
            player: "Van Dijk",
          },
        ],
      },
      {
        id: 2,
        competition: "Premier League",
        status: "upcoming",
        time: "Today 15:00",
        homeTeam: {
          name: "Chelsea",
          logo: "https://upload.wikimedia.org/wikipedia/en/thumb/c/cc/Chelsea_FC.svg/1200px-Chelsea_FC.svg.png",
          score: null,
        },
        awayTeam: {
          name: "Arsenal",
          logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/53/Arsenal_FC.svg/1200px-Arsenal_FC.svg.png",
          score: null,
        },
        events: [],
      },
    ],
    "la-liga": [
      {
        id: 3,
        competition: "La Liga",
        status: "live",
        time: "42'",
        homeTeam: {
          name: "Barcelona",
          logo: "https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona_%28crest%29.svg/1200px-FC_Barcelona_%28crest%29.svg.png",
          score: 1,
        },
        awayTeam: {
          name: "Real Madrid",
          logo: "https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/1200px-Real_Madrid_CF.svg.png",
          score: 1,
        },
        events: [
          { time: "12'", type: "goal", team: "home", player: "Lewandowski" },
          { time: "35'", type: "goal", team: "away", player: "Benzema" },
        ],
      },
    ],
    african: [
      {
        id: 4,
        competition: "AFCON 2025",
        status: "live",
        time: "72'",
        homeTeam: {
          name: "Nigeria",
          logo: "https://upload.wikimedia.org/wikipedia/en/thumb/7/79/Nigeria_Football_Federation_logo.svg/1200px-Nigeria_Football_Federation_logo.svg.png",
          score: 2,
        },
        awayTeam: {
          name: "Ghana",
          logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Football_association_of_ghana.svg/1200px-Football_association_of_ghana.svg.png",
          score: 1,
        },
        events: [
          { time: "28'", type: "goal", team: "home", player: "Osimhen" },
          { time: "45'", type: "goal", team: "away", player: "Kudus" },
          { time: "65'", type: "goal", team: "home", player: "Chukwueze" },
        ],
      },
    ],
  };

  return demoData[league] || [];
}

// Get demo standings data (fallback when API fails)
function getDemoStandings(league) {
  const demoData = {
    "premier-league": [
      {
        position: 1,
        team: "Arsenal",
        played: 28,
        won: 22,
        drawn: 3,
        lost: 3,
        goalsFor: 66,
        goalsAgainst: 26,
        goalDifference: 40,
        points: 69,
      },
      {
        position: 2,
        team: "Manchester City",
        played: 27,
        won: 19,
        drawn: 4,
        lost: 4,
        goalsFor: 67,
        goalsAgainst: 28,
        goalDifference: 39,
        points: 61,
      },
      {
        position: 3,
        team: "Manchester United",
        played: 26,
        won: 15,
        drawn: 5,
        lost: 6,
        goalsFor: 41,
        goalsAgainst: 35,
        goalDifference: 6,
        points: 50,
      },
      {
        position: 4,
        team: "Tottenham",
        played: 28,
        won: 15,
        drawn: 4,
        lost: 9,
        goalsFor: 52,
        goalsAgainst: 40,
        goalDifference: 12,
        points: 49,
      },
      {
        position: 5,
        team: "Newcastle",
        played: 26,
        won: 12,
        drawn: 11,
        lost: 3,
        goalsFor: 39,
        goalsAgainst: 19,
        goalDifference: 20,
        points: 47,
      },
    ],
  };

  return demoData[league] || [];
}

// Update weather ticker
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

// Update football ticker
function updateFootballTicker() {
  const footballTicker = document.getElementById("footballTicker");
  if (!footballTicker) return;

  // Clear existing content
  footballTicker.innerHTML = "";

  // Add football items to ticker
  footballTickerData.forEach((football) => {
    const footballItem = document.createElement("div");
    footballItem.className = "football-item";

    if (football.live) {
      footballItem.innerHTML = `
                        <span class="live-badge">LIVE</span>
                        ${football.text}
                    `;
    } else {
      footballItem.innerHTML = football.text;
    }

    footballTicker.appendChild(footballItem);
  });

  // Duplicate content for seamless loop
  footballTicker.innerHTML += footballTicker.innerHTML;
}

// Render matches for a specific league
async function renderMatches(league, forceRefresh = false) {
  const matchesContainer = document.getElementById("matchesContainer");
  if (!matchesContainer) return;

  // Show loading indicator
  matchesContainer.innerHTML = `
                <div class="match-card" style="text-align: center; grid-column: 1 / -1;">
                    <div class="loading-indicator"></div>
                    <p>Loading ${league} matches...</p>
                </div>
            `;

  // Check if we have cached data and don't need to force refresh
  if (
    !forceRefresh &&
    footballData.matches[league] &&
    footballData.matches[league].length > 0
  ) {
    displayMatches(league, footballData.matches[league]);
    return;
  }

  // Fetch new data
  try {
    const apiData = await fetchMatches(league);
    const matches = processMatchesData(apiData, league);

    // Cache the data
    footballData.matches[league] = matches;
    footballData.lastUpdated.matches = new Date().toLocaleString();

    // Update last updated time
    document.getElementById(
      "matchesLastUpdated"
    ).textContent = `Last updated: ${footballData.lastUpdated.matches}`;

    // Display the matches
    displayMatches(league, matches);
  } catch (error) {
    console.error("Error rendering matches:", error);
    matchesContainer.innerHTML = `
                    <div class="api-error" style="grid-column: 1 / -1;">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span>Unable to load match data. Please try again later.</span>
                    </div>
                `;
  }
}

// Display matches in the UI
function displayMatches(league, matches) {
  const matchesContainer = document.getElementById("matchesContainer");
  if (!matchesContainer) return;

  if (matches.length === 0) {
    matchesContainer.innerHTML = `
                    <div class="match-card" style="text-align: center; grid-column: 1 / -1;">
                        <p>No matches available for this league at the moment.</p>
                    </div>
                `;
    return;
  }

  // Clear existing content
  matchesContainer.innerHTML = "";

  // Add match cards
  matches.forEach((match) => {
    const matchCard = document.createElement("div");
    matchCard.className = `match-card ${match.status === "live" ? "live" : ""}`;

    // Generate events HTML
    let eventsHTML = "";
    if (match.events.length > 0) {
      eventsHTML = `
                        <div class="match-events">
                            ${match.events
                              .map((event) => {
                                let icon = "fa-futbol";
                                let color = "var(--sports-green)";
                                if (event.type === "yellow-card") {
                                  icon = "fa-square";
                                  color = "var(--accent)";
                                }
                                if (event.type === "red-card") {
                                  icon = "fa-square";
                                  color = "var(--sports-red)";
                                }

                                return `
                                    <div class="event-item">
                                        <span class="event-time">${
                                          event.time
                                        }</span>
                                        <i class="fas ${icon} event-icon" style="color: ${color};"></i>
                                        <span class="event-team">${
                                          event.team === "home"
                                            ? match.homeTeam.name
                                            : match.awayTeam.name
                                        }</span>
                                        <span>${event.player}</span>
                                    </div>
                                `;
                              })
                              .join("")}
                        </div>
                    `;
    }

    matchCard.innerHTML = `
                    <div class="match-header">
                        <div class="match-competition">${
                          match.competition
                        }</div>
                        <span class="match-status status-${match.status}">${
      match.status === "live"
        ? "LIVE"
        : match.status === "upcoming"
        ? "UPCOMING"
        : "FT"
    }</span>
                    </div>
                    <div class="match-teams">
                        <div class="team">
                            <img src="${match.homeTeam.logo}" alt="${
      match.homeTeam.name
    }" class="team-logo">
                            <span class="team-name">${
                              match.homeTeam.name
                            }</span>
                        </div>
                        <div class="match-score">
                            ${
                              match.homeTeam.score !== null
                                ? match.homeTeam.score
                                : "-"
                            } - ${
      match.awayTeam.score !== null ? match.awayTeam.score : "-"
    }
                        </div>
                        <div class="team">
                            <img src="${match.awayTeam.logo}" alt="${
      match.awayTeam.name
    }" class="team-logo">
                            <span class="team-name">${
                              match.awayTeam.name
                            }</span>
                        </div>
                    </div>
                    <div class="match-time">${match.time}</div>
                    ${eventsHTML}
                `;

    matchesContainer.appendChild(matchCard);
  });
}

// Render standings for a specific league
async function renderStandings(league, forceRefresh = false) {
  const standingsTable = document.getElementById("standingsTable");
  if (!standingsTable) return;

  // Show loading indicator
  standingsTable.innerHTML = `
                <div style="text-align: center; padding: 40px;">
                    <div class="loading-indicator"></div>
                    <p>Loading ${league} standings...</p>
                </div>
            `;

  // Check if we have cached data and don't need to force refresh
  if (
    !forceRefresh &&
    footballData.standings[league] &&
    footballData.standings[league].length > 0
  ) {
    displayStandings(league, footballData.standings[league]);
    return;
  }

  // Fetch new data
  try {
    const apiData = await fetchStandings(league);
    const standings = processStandingsData(apiData, league);

    // Cache the data
    footballData.standings[league] = standings;
    footballData.lastUpdated.standings = new Date().toLocaleString();

    // Update last updated time
    document.getElementById(
      "standingsLastUpdated"
    ).textContent = `Last updated: ${footballData.lastUpdated.standings}`;

    // Display the standings
    displayStandings(league, standings);
  } catch (error) {
    console.error("Error rendering standings:", error);
    standingsTable.innerHTML = `
                    <div class="api-error">
                        <i class="fas fa-exclamation-triangle"></i>
                        <span>Unable to load standings data. Please try again later.</span>
                    </div>
                `;
  }
}

// Display standings in the UI
function displayStandings(league, standings) {
  const standingsTable = document.getElementById("standingsTable");
  if (!standingsTable) return;

  if (standings.length === 0) {
    standingsTable.innerHTML = `
                    <div style="text-align: center; padding: 40px;">
                        <p>Standings data not available for this league.</p>
                    </div>
                `;
    return;
  }

  standingsTable.innerHTML = `
                <thead>
                    <tr>
                        <th>Pos</th>
                        <th>Team</th>
                        <th>P</th>
                        <th>W</th>
                        <th>D</th>
                        <th>L</th>
                        <th>GF</th>
                        <th>GA</th>
                        <th>GD</th>
                        <th>Pts</th>
                    </tr>
                </thead>
                <tbody>
                    ${standings
                      .map(
                        (team) => `
                        <tr>
                            <td>${team.position}</td>
                            <td>
                                <div class="team-row">
                                    <span class="team-position">${
                                      team.position
                                    }</span>
                                    <span class="team-name">${team.team}</span>
                                </div>
                            </td>
                            <td>${team.played}</td>
                            <td>${team.won}</td>
                            <td>${team.drawn}</td>
                            <td>${team.lost}</td>
                            <td>${team.goalsFor}</td>
                            <td>${team.goalsAgainst}</td>
                            <td>${team.goalDifference > 0 ? "+" : ""}${
                          team.goalDifference
                        }</td>
                            <td><strong>${team.points}</strong></td>
                        </tr>
                    `
                      )
                      .join("")}
                </tbody>
            `;
}

// Simulate live match updates
function simulateLiveUpdates() {
  setInterval(() => {
    // Update live matches
    const liveMatches = document.querySelectorAll(".match-card.live");
    liveMatches.forEach((matchCard) => {
      const scoreElement = matchCard.querySelector(".match-score");
      const timeElement = matchCard.querySelector(".match-time");

      if (scoreElement && timeElement) {
        // Randomly update score (10% chance)
        if (Math.random() < 0.1) {
          const scores = scoreElement.textContent.split(" - ");
          const teamIndex = Math.floor(Math.random() * 2);
          scores[teamIndex] = parseInt(scores[teamIndex]) + 1;
          scoreElement.textContent = `${scores[0]} - ${scores[1]}`;

          // Add animation effect
          scoreElement.style.transform = "scale(1.2)";
          setTimeout(() => {
            scoreElement.style.transform = "scale(1)";
          }, 300);
        }

        // Update match time for live games
        if (timeElement.textContent.includes("'")) {
          const currentTime = parseInt(timeElement.textContent);
          if (currentTime < 90) {
            timeElement.textContent = `${currentTime + 1}'`;
          }
        }
      }
    });
  }, 10000); // Update every 10 seconds
}

// Refresh all data
function refreshAllData() {
  const activeLeague = document
    .querySelector(".league-tab.active")
    .getAttribute("data-league");

  // Disable refresh buttons
  const refreshButtons = document.querySelectorAll(".refresh-btn");
  refreshButtons.forEach((btn) => {
    btn.classList.add("loading");
    btn.disabled = true;
  });

  // Refresh matches and standings
  Promise.all([
    renderMatches(activeLeague, true),
    renderStandings(activeLeague, true),
  ]).finally(() => {
    // Re-enable refresh buttons
    refreshButtons.forEach((btn) => {
      btn.classList.remove("loading");
      btn.disabled = false;
    });
  });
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

  // Initialize football ticker
  updateFootballTicker();

  // Initialize matches for default league
  renderMatches("premier-league");
  renderStandings("premier-league");

  // Start live updates simulation
  simulateLiveUpdates();

  // Initialize hamburger menu
  initializeHamburgerMenu();

  // Initialize date and time
  updateDateTime();
  setInterval(updateDateTime, 60000);

  // Initialize particle background
  createParticles();

  // League tabs functionality
  const leagueTabs = document.querySelectorAll(".league-tab");
  leagueTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // Remove active class from all tabs
      leagueTabs.forEach((t) => t.classList.remove("active"));
      // Add active class to clicked tab
      tab.classList.add("active");
      // Render matches for selected league
      const league = tab.getAttribute("data-league");
      renderMatches(league);
      renderStandings(league);
    });
  });

  // Refresh buttons functionality
  document
    .getElementById("refreshAllData")
    .addEventListener("click", refreshAllData);
  document.getElementById("refreshMatches").addEventListener("click", () => {
    const btn = document.getElementById("refreshMatches");
    btn.classList.add("loading");
    btn.disabled = true;

    const activeLeague = document
      .querySelector(".league-tab.active")
      .getAttribute("data-league");
    renderMatches(activeLeague, true).finally(() => {
      btn.classList.remove("loading");
      btn.disabled = false;
    });
  });
  document.getElementById("refreshStandings").addEventListener("click", () => {
    const btn = document.getElementById("refreshStandings");
    btn.classList.add("loading");
    btn.disabled = true;

    const activeLeague = document
      .querySelector(".league-tab.active")
      .getAttribute("data-league");
    renderStandings(activeLeague, true).finally(() => {
      btn.classList.remove("loading");
      btn.disabled = false;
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

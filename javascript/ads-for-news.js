// Close Ad
document.getElementById("closeAd").addEventListener("click", () => {
  document.getElementById("adBox").style.display = "none";
});

// ---- ROTATE ADS (IMAGE & VIDEO) ----
let adIndex = 0;
const ads = document.querySelectorAll(".ad-slide");
if (ads.length > 0) {
  ads[adIndex].classList.add("active");

  setInterval(() => {
    ads[adIndex].classList.remove("active");
    adIndex = (adIndex + 1) % ads.length;
    ads[adIndex].classList.add("active");
  }, 10000); // switch every 10s
}

// Fetch Latest News from Punch RSS Feed
async function fetchLatestNews() {
  const rssUrl =
    "https://api.rss2json.com/v1/api.json?rss_url=https://punchng.com/feed/";
  const list = document.getElementById("latestNewsList");

  try {
    const response = await fetch(rssUrl);
    const data = await response.json();
    const items = data.items.slice(0, 5);

    list.innerHTML = "";
    items.forEach((item) => {
      const li = document.createElement("li");
      const time = new Date(item.pubDate).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      });
      li.innerHTML = `<strong>${item.title}</strong><br><small>${time}</small>`;
      list.appendChild(li);
    });
  } catch (err) {
    list.innerHTML = "<li>Unable to load news at the moment.</li>";
  }
}

fetchLatestNews();
setInterval(fetchLatestNews, 180000); // Refresh every 3 mins

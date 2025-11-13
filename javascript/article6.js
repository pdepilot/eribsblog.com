// --- CLOSE BUTTON FUNCTIONALITY ---
document.querySelectorAll(".close-ad").forEach(btn => {
  btn.addEventListener("click", e => {
    const adSection = e.target.closest(".ad-box, .video-ad");
    adSection.style.display = "none";
  });
});

// --- IMAGE SLIDERS FOR ADS ---
document.querySelectorAll(".ad-slider").forEach(slider => {
  let index = 0;
  const images = slider.querySelectorAll("img");
  setInterval(() => {
    images[index].classList.remove("active");
    index = (index + 1) % images.length;
    images[index].classList.add("active");
  }, 4000);
});

// --- FETCH LATEST NEWS FROM PUNCH RSS ---
async function fetchLatestNews() {
  const rssUrl = "https://api.rss2json.com/v1/api.json?rss_url=https://punchng.com/feed/";
  const newsList = document.getElementById("latest-news-list");

  try {
    const response = await fetch(rssUrl);
    const data = await response.json();
    const items = data.items.slice(0, 6);

    newsList.innerHTML = "";
    items.forEach(item => {
      const li = document.createElement("li");
      const time = new Date(item.pubDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      li.innerHTML = `<a href="${item.link}" target="_blank">${item.title}</a><br><small>${time}</small>`;
      newsList.appendChild(li);
    });
  } catch (err) {
    newsList.innerHTML = "<li>Unable to load headlines.</li>";
  }
}
fetchLatestNews();
setInterval(fetchLatestNews, 180000); // every 3 mins


// Sleek YouTube-style video control system
document.querySelectorAll(".ad-video").forEach(video => {
  const parent = video.closest(".ad-section");

  // Create play overlay button
  let overlayBtn = parent.querySelector(".center-play-btn");
  if (!overlayBtn) {
    overlayBtn = document.createElement("button");
    overlayBtn.classList.add("center-play-btn");
    overlayBtn.innerHTML = "▶";
    parent.appendChild(overlayBtn);
  }

  // Create control bar
  let controls = parent.querySelector(".video-controls");
  if (!controls) {
    controls = document.createElement("div");
    controls.classList.add("video-controls");
    controls.innerHTML = `
      <button class="play-pause">⏸</button>
      <button class="mute-unmute">🔊</button>
      <input type="range" class="volume-slider" min="0" max="1" step="0.1" value="0.6">
      <button class="fullscreen">⛶</button>
    `;
    parent.appendChild(controls);
  }

  const playPause = controls.querySelector(".play-pause");
  const muteUnmute = controls.querySelector(".mute-unmute");
  const volumeSlider = controls.querySelector(".volume-slider");
  const fullscreenBtn = controls.querySelector(".fullscreen");

  // Play / Pause logic
  const togglePlay = () => {
    if (video.paused) {
      video.play();
      overlayBtn.style.opacity = "0";
      playPause.textContent = "⏸";
    } else {
      video.pause();
      overlayBtn.style.opacity = "1";
      playPause.textContent = "▶";
    }
  };

  overlayBtn.addEventListener("click", togglePlay);
  playPause.addEventListener("click", togglePlay);

  // Mute / Unmute
  muteUnmute.addEventListener("click", () => {
    video.muted = !video.muted;
    muteUnmute.textContent = video.muted ? "🔇" : "🔊";
  });

  // Volume
  volumeSlider.addEventListener("input", e => {
    video.volume = e.target.value;
    if (video.volume === 0) {
      video.muted = true;
      muteUnmute.textContent = "🔇";
    } else {
      video.muted = false;
      muteUnmute.textContent = "🔊";
    }
  });

  // Fullscreen
  fullscreenBtn.addEventListener("click", () => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      video.requestFullscreen();
    }
  });

  // Auto-hide controls when idle
  let hideTimeout;
  const showControls = () => {
    controls.style.opacity = "1";
    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      if (!video.paused) controls.style.opacity = "0";
    }, 2000);
  };

  parent.addEventListener("mousemove", showControls);
  video.addEventListener("play", () => {
    overlayBtn.style.opacity = "0";
    playPause.textContent = "⏸";
  });
  video.addEventListener("pause", () => {
    overlayBtn.style.opacity = "1";
    playPause.textContent = "▶";
  });

  showControls();
});


// ============================================================
// script.js — page logic
// ============================================================


document.addEventListener("DOMContentLoaded", () => {

  // -- Entry screen symbol --
  document.getElementById("entry-symbol").textContent = CONFIG.entrySymbol;

  // -- Name + interference effect --
  initNameEffect();

  // -- Badges --
  document.documentElement.style.setProperty("--badge-size", CONFIG.badgeSize);
  document.documentElement.style.setProperty("--badge-container-bg", CONFIG.badgeContainerBackground);
  document.documentElement.style.setProperty("--badge-container-border", CONFIG.badgeContainerBorder);

  const badgesContainer = document.getElementById("badges");
  (CONFIG.badges || []).forEach((badge) => {
    const item = document.createElement("div");
    item.className = "badge-item";

    const tooltip = document.createElement("span");
    tooltip.className = "badge-tooltip";
    tooltip.textContent = badge.label || "";

    const img = document.createElement("img");
    img.src = badge.icon;
    img.alt = badge.label || "";

    item.appendChild(tooltip);
    item.appendChild(img);
    badgesContainer.appendChild(item);
  });

  // -- Avatar --
  document.getElementById("avatar").src = CONFIG.avatar;
  document.documentElement.style.setProperty("--avatar-size", CONFIG.avatarSize);

  const decorationEl = document.getElementById("avatar-decoration");
  if (CONFIG.avatarDecoration) {
    decorationEl.src = CONFIG.avatarDecoration;
  } else {
    decorationEl.style.display = "none";
  }

  // -- Background video --
  const bgVideo = document.getElementById("bg-video");
  document.getElementById("bg-video-source").src = CONFIG.backgroundVideo;
  bgVideo.load();

  // -- Background music --
  const bgMusic = document.getElementById("bg-music");
  const hasMusic = !!CONFIG.backgroundMusic;
  if (hasMusic) {
    document.getElementById("bg-music-source").src = CONFIG.backgroundMusic;
    bgMusic.volume = CONFIG.backgroundMusicVolume ?? 1;
    bgMusic.load();
  }

  // -- Card appearance --
  document.documentElement.style.setProperty("--card-max-width", CONFIG.cardMaxWidth);
  document.documentElement.style.setProperty("--card-border-radius", CONFIG.cardBorderRadius);
  document.documentElement.style.setProperty("--card-background", CONFIG.cardBackground);
  document.documentElement.style.setProperty("--card-border", CONFIG.cardBorder);
  document.documentElement.style.setProperty("--card-tilt-perspective", CONFIG.cardTiltPerspective);
  document.documentElement.style.setProperty("--username-glow", CONFIG.usernameGlow);

  // -- Discord box --
  document.documentElement.style.setProperty("--discord-box-background", CONFIG.discordBoxBackground);
  document.documentElement.style.setProperty("--discord-box-radius", CONFIG.discordBoxRadius);
  document.documentElement.style.setProperty("--discord-box-border", CONFIG.discordBoxBorder);
  document.documentElement.style.setProperty("--discord-avatar-size", CONFIG.discordAvatarSize);
  document.documentElement.style.setProperty("--discord-avatar-border", CONFIG.discordAvatarBorder);

  // -- Social icons --
  document.documentElement.style.setProperty("--icon-size", CONFIG.iconSize);
  document.documentElement.style.setProperty("--icon-border-radius", CONFIG.iconBorderRadius);
  document.documentElement.style.setProperty("--icon-glow-color", CONFIG.iconGlowColor);

  const socialContainer = document.getElementById("social-links");
  CONFIG.socialLinks.forEach((link) => {
    const a = document.createElement("a");
    a.href = link.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.title = link.name;

    const icon = document.createElement("img");
    icon.className = "social-icon";
    icon.src = link.icon;
    icon.alt = link.name;

    a.appendChild(icon);
    socialContainer.appendChild(a);
  });

  // -- Discord presence (Lanyard API) --
  const statusIconMap = {
    online: "assets/icons/status/online.png",
    idle: "assets/icons/status/inactive.png",
    dnd: "assets/icons/status/busy.png",
    offline: "assets/icons/status/offline.png",
  };

  const discordUsernameEl = document.getElementById("discord-username");
  const discordActivityEl = document.getElementById("discord-activity");
  const discordAvatarEl = document.getElementById("discord-avatar");
  const discordStatusIconEl = document.getElementById("discord-status-icon");

  // Valeurs par défaut (fallback avant chargement de l'API)
  discordUsernameEl.textContent = CONFIG.discordUsername;
  discordActivityEl.textContent = CONFIG.discordStatus;
  discordAvatarEl.src = CONFIG.discordAvatar;
  discordStatusIconEl.src = statusIconMap.offline;

  async function fetchLanyardPresence() {
    if (!CONFIG.lanyardUserId) return;

    try {
      const res = await fetch(`https://api.lanyard.rest/v1/users/${CONFIG.lanyardUserId}`);
      if (!res.ok) throw new Error("Lanyard HTTP " + res.status);

      const json = await res.json();
      if (!json.success || !json.data) throw new Error("Lanyard: no data");

      const data = json.data;

      // --- Avatar + username ---
      if (data.discord_user) {
        const user = data.discord_user;
        const displayName = user.global_name || user.username;
        if (displayName) discordUsernameEl.textContent = displayName;

        if (user.avatar) {
          const ext = user.avatar.startsWith("a_") ? "gif" : "png";
          discordAvatarEl.src = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=128`;
        }
      }

      // --- Icône de statut ---
      const status = data.discord_status || "offline";
      discordStatusIconEl.src = statusIconMap[status] || statusIconMap.offline;

      // --- Activité ---
      let activityText = "";

      if (data.listening_to_spotify && data.spotify) {
        // Spotify
        activityText = `Ecoute ${data.spotify.song} — ${data.spotify.artist}`;
      } else if (data.activities && data.activities.length > 0) {
        // Priorité : activité non-Custom
        const act = data.activities.find(a => a.type !== 4) || data.activities[0];

        if (act.type === 0) { // Playing
          activityText = `Joue à ${act.name}`;
          if (act.details) activityText += ` — ${act.details}`;
        } else if (act.type === 1) { // Streaming
          activityText = `Stream ${act.name}`;
        } else if (act.type === 2) { // Listening
          activityText = `Écoute ${act.name}`;
        } else if (act.type === 3) { // Watching
          activityText = `Regarde ${act.name}`;
        } else if (act.type === 4) { // Custom status
          activityText = act.state || act.name || "";
        }
      }

      // Si aucune activité → garde le status de config.js
      if (!activityText) activityText = CONFIG.discordStatus || "";

      discordActivityEl.textContent = activityText;

    } catch (err) {
      console.warn("Lanyard fetch échoué :", err);
      // fallback : on garde les valeurs de config.js
    }
  }

  // Premier fetch + refresh toutes les 15 secondes
  fetchLanyardPresence();
  if (CONFIG.lanyardUserId) {
    setInterval(fetchLanyardPresence, 15000);
  }

  // -- Custom cursor --
  if (CONFIG.customCursor) {
    const style = document.createElement("style");
    style.textContent = `* { cursor: url("${CONFIG.customCursor}") ${CONFIG.customCursorHotspot}, auto !important; }`;
    document.head.appendChild(style);
  }

  // -- Tab title typewriter --
  initTabTitle(CONFIG.tabTitle);

  // -- Cursor sparkle trail --
  initCursorTrail();

  // ============================================================
  // BOUTON VOLUME UNIQUE
  // Logique :
  //  - backgroundVideoVolume: 1 → son de la vidéo MP4 (musique off)
  //  - backgroundVideoVolume: 0 → vidéo muette + music.mp3 joue
  //  - Par défaut à l'entrée : son ACTIVÉ (non mute)
  // ============================================================
  const volumeBtn = document.getElementById("volume-btn");
  const iconUnmuted = document.getElementById("icon-unmuted");
  const iconMuted = document.getElementById("icon-muted");

  // Source audio active selon la config
  const useVideoSound = (CONFIG.backgroundVideoVolume ?? 1) > 0;

  // État : son activé ou non (par défaut ACTIVÉ)
  let isMuted = false;

  // Applique l'état audio aux deux médias
  function applyAudioState() {
    if (useVideoSound) {
      // Mode vidéo : la vidéo porte le son, la musique est muette
      bgVideo.muted = isMuted;
      bgVideo.volume = isMuted ? 0 : 1;
      if (hasMusic) bgMusic.muted = true;
    } else {
      // Mode musique : la vidéo est muette, la musique porte le son
      bgVideo.muted = true;
      bgVideo.volume = 0;
      if (hasMusic) bgMusic.muted = isMuted;
    }

    // Icônes
    iconUnmuted.style.display = isMuted ? "none" : "block";
    iconMuted.style.display = isMuted ? "block" : "none";
    volumeBtn.setAttribute("aria-label",
      isMuted ? "Activer le son" : "Couper le son");
  }

  // État initial AVANT le clic : muet (autoplay navigateur)
  // L'état "activé" sera appliqué au clic sur l'entry screen
  iconUnmuted.style.display = "none";
  iconMuted.style.display = "block";

  volumeBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    applyAudioState();

    // Si on réactive le son et que la source active est en pause, on relance
    if (!isMuted) {
      if (useVideoSound && bgVideo.paused) bgVideo.play().catch(() => { });
      if (!useVideoSound && hasMusic && bgMusic.paused) bgMusic.play().catch(() => { });
    }
  });

  // --------------------------------------------------------
  // Entry screen click — démarre TOUT avec le son ACTIVÉ
  // --------------------------------------------------------
  const profileCard = document.getElementById("profile-card");

  document.getElementById("entry-screen").addEventListener("click", (e) => {
    e.currentTarget.classList.add("hidden");

    // Son ACTIVÉ par défaut à l'entrée
    isMuted = false;

    // Lance la vidéo (toujours, en arrière-plan)
    bgVideo.play().catch(() => { });

    // Lance la musique (toujours aussi, elle sera mutée si mode vidéo)
    if (hasMusic) {
      bgMusic.play().catch((err) => console.warn("Autoplay musique bloqué :", err));
    }

    // Applique l'état (qui mute la bonne piste selon la config)
    applyAudioState();

    initParticles();

    setTimeout(() => {
      profileCard.classList.add("revealed");
      initTypewriter(document.getElementById("profile-status"), CONFIG.statusText, 60);
    }, CONFIG.cardRevealDelay);
  });

  // --------------------------------------------------------
  // 3D card tilt
  // --------------------------------------------------------
  if (CONFIG.cardTiltIntensity > 0) {
    const tiltTransform = (x, y) =>
      `translate(-50%, -50%) perspective(${CONFIG.cardTiltPerspective}) rotateX(${x}deg) rotateY(${y}deg)`;

    const resetTransform = () => {
      profileCard.style.transform = tiltTransform(0, 0);
    };

    const applyTilt = (clientX, clientY) => {
      const rect = profileCard.getBoundingClientRect();
      const offsetX = (clientX - rect.left) / rect.width - 0.5;
      const offsetY = (clientY - rect.top) / rect.height - 0.5;
      profileCard.style.transform = tiltTransform(
        -offsetY * 2 * CONFIG.cardTiltIntensity,
        offsetX * 2 * CONFIG.cardTiltIntensity
      );
    };

    profileCard.addEventListener("mousemove", (e) => applyTilt(e.clientX, e.clientY));
    profileCard.addEventListener("mouseleave", resetTransform);
    profileCard.addEventListener("touchmove", (e) => applyTilt(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
    profileCard.addEventListener("touchend", resetTransform);
  }

});


// ============================================================
// NAME INTERFERENCE EFFECT
// ============================================================
function initNameEffect() {
  const nameEl = document.getElementById("name-text");
  const tooltip = document.getElementById("name-tooltip");

  nameEl.textContent = CONFIG.profileName;
  tooltip.textContent = CONFIG.nameTooltip || "";

  if (CONFIG.nameEffect !== "noise") {
    nameEl.style.filter = "none";
    return;
  }

  const turb = document.getElementById("name-turb");
  const disp = document.getElementById("name-disp");

  setInterval(() => {
    turb.setAttribute("seed", Math.floor(Math.random() * 9999));
    const scale = Math.random() < 0.8
      ? 4 + Math.random() * 8
      : 0.5 + Math.random() * 2;
    disp.setAttribute("scale", scale.toFixed(1));
  }, 40);
}


// ============================================================
// TAB TITLE TYPEWRITER
// ============================================================
function initTabTitle(text) {
  let index = 0;
  let isTyping = true;

  function tick() {
    if (isTyping) {
      document.title = text.substring(0, index + 1);
      index++;
      if (index === text.length) {
        isTyping = false;
        setTimeout(tick, 1500);
        return;
      }
    } else {
      document.title = text.substring(0, index - 1);
      index--;
      if (index === 0) isTyping = true;
    }
    setTimeout(tick, 100);
  }

  tick();
}


// ============================================================
// STATUS TYPEWRITER
// ============================================================
function initTypewriter(el, text, speed = 80) {
  let i = 0;
  let isDeleting = false;

  function tick() {
    if (!isDeleting) {
      el.textContent = text.substring(0, i);
      i++;
      if (i > text.length) {
        setTimeout(() => { isDeleting = true; tick(); }, 1800);
        return;
      }
    } else {
      el.textContent = text.substring(0, i);
      i--;
      if (i < 0) {
        i = 0;
        isDeleting = false;
        setTimeout(tick, 500);
        return;
      }
    }
    setTimeout(tick, isDeleting ? speed * 0.5 : speed);
  }

  tick();
}


// ============================================================
// BACKGROUND PARTICLES
// ============================================================
function initParticles() {
  const canvas = document.getElementById("bg-canvas");
  const ctx = canvas.getContext("2d");

  const { particleColor, particleCount, particleFallDuration,
    particleSwayDuration, particleSwayAmount, particleParallaxStrength } = CONFIG;

  let particles = [];
  let mouseX = window.innerWidth / 2;

  document.addEventListener("mousemove", (e) => { mouseX = e.clientX; });

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticles() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        baseX: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 1.5 - canvas.height * 0.5,
        r: 1 + Math.random() * 1.8,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: (Math.random() * 0.6 + 0.7) / particleSwayDuration,
        fallSpeed: (canvas.height * 1.1) / (particleFallDuration * 60) * (0.7 + Math.random() * 0.6),
        opacity: 0.4 + Math.random() * 0.6,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = particleColor;

    const parallaxOffset = -(mouseX - canvas.width / 2) * particleParallaxStrength;

    particles.forEach((p) => {
      p.y += p.fallSpeed;
      if (p.y > canvas.height + 10) {
        p.y = -10;
        p.baseX = Math.random() * canvas.width;
      }

      const sway = Math.sin(performance.now() * 0.001 * p.swaySpeed + p.swayPhase) * particleSwayAmount;
      let x = p.baseX + sway + parallaxOffset;
      x = ((x % canvas.width) + canvas.width) % canvas.width;

      ctx.globalAlpha = p.opacity;
      ctx.beginPath();
      ctx.arc(x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  resize();
  createParticles();
  window.addEventListener("resize", () => { resize(); createParticles(); });
  requestAnimationFrame(draw);
}


// ============================================================
// CURSOR SPARKLE TRAIL
// ============================================================
function initCursorTrail() {
  const canvas = document.getElementById("cursor-canvas");
  const ctx = canvas.getContext("2d");

  const { shootingStarColors, shootingStarSize,
    shootingStarMaxParticles, shootingStarFadeFrames,
    shootingStarGlow } = CONFIG;

  let particles = [];
  let mouseX = -999, mouseY = -999;
  let lastX = -999, lastY = -999;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function drawStar(x, y, size, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.2, -size * 0.2, size, 0);
    ctx.quadraticCurveTo(size * 0.2, size * 0.2, 0, size);
    ctx.quadraticCurveTo(-size * 0.2, size * 0.2, -size, 0);
    ctx.quadraticCurveTo(-size * 0.2, -size * 0.2, 0, -size);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (mouseX !== lastX || mouseY !== lastY) {
      for (let i = 0; i < shootingStarMaxParticles; i++) {
        particles.push({
          x: mouseX,
          y: mouseY,
          vx: (Math.random() - 0.5) * 1.2,
          vy: (Math.random() - 0.5) * 1.2,
          life: 1,
          size: shootingStarSize * (0.5 + Math.random() * 0.7),
          rotation: Math.random() * Math.PI * 2,
          rotationSpeed: (Math.random() - 0.5) * 0.12,
          twinklePhase: Math.random() * Math.PI * 2,
          color: shootingStarColors[Math.floor(Math.random() * shootingStarColors.length)],
        });
      }
      lastX = mouseX;
      lastY = mouseY;
    }

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.97;
      p.vy *= 0.97;
      p.rotation += p.rotationSpeed;
      p.life -= 1 / shootingStarFadeFrames;

      const life = Math.max(p.life, 0);
      const twinkle = 0.75 + 0.25 * Math.sin(performance.now() * 0.015 + p.twinklePhase);

      ctx.globalAlpha = life;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = shootingStarGlow;
      drawStar(p.x, p.y, p.size * life * twinkle, p.rotation);
    });

    particles = particles.filter((p) => p.life > 0);
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  requestAnimationFrame(draw);
}
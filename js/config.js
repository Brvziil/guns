// ============================================================
// config.js — the only file you need to edit
// ============================================================

const CONFIG = {

  // ----------------------------------------------------------
  // PROFILE
  // ----------------------------------------------------------
  profileName: "?",
  nameTooltip: "dc : brvzil",
  nameEffect: "none",
  statusText: "GEEK ",
  tabTitle: "@𝘽𝙧𝙫𝙯𝙞𝙞𝙡",
  entrySymbol: "click to enter...",
  // Lanyard API — laisser "" pour désactiver le live
  lanyardUserId: "742341212253585428",

  // ----------------------------------------------------------
  // FILES
  // ----------------------------------------------------------
  avatar: "assets/avatar.jpg",
  backgroundVideo: "assets/background.mp4",
  customCursor: "assets/cursor.png",
  customCursorHotspot: "0 0",

  // ----------------------------------------------------------
  // AUDIO
  // ----------------------------------------------------------
  // 1 = son de la vidéo MP4 | 0 = vidéo muette + music.mp3
  backgroundVideoVolume: 0,
  backgroundMusic: "assets/music.mp3",
  backgroundMusicVolume: 1,

  // ----------------------------------------------------------
  // AVATAR
  // ----------------------------------------------------------
  avatarSize: "110px",
  avatarDecoration: "https://cdn.discordapp.com/media/v1/collectibles-shop/1516559294819074088/animated",

  // ----------------------------------------------------------
  // BADGES / ROLES
  // ----------------------------------------------------------
  badges: [
    { icon: "assets/badges/owner.png", label: "Owner" },
    { icon: "assets/badges/verified.png", label: "Verified" },
    { icon: "assets/badges/partner.png", label: "Partner" },
    { icon: "assets/badges/hate.gif", label: "Developper" },
  ],
  badgeSize: "22px",
  badgeContainerBackground: "rgba(172, 200, 255, 0.08)",
  badgeContainerBorder: "2px solid rgba(172, 200, 255, 0.04)",

  // ----------------------------------------------------------
  // DISCORD
  // ----------------------------------------------------------
  discordUsername: "brvzil",
  discordStatus: "WEB DESIGNER | Dev FiveM",
  discordAvatar: "assets/discord-avatar.jpg",
  discordAvatarSize: "74px",
  discordAvatarBorder: "2px solid rgba(255, 255, 255, 0.15)",
  discordPresenceStatus: "online",

  // ----------------------------------------------------------
  // SOCIAL LINKS
  // ----------------------------------------------------------
  socialLinks: [
    { name: "Discord", url: "https://discord.gg/CbAzDj46Rb", icon: "assets/icons/discord.png" },
    { name: "Discord", url: "https://discord.gg/58yk9wqUeP", icon: "assets/icons/discord.png" },
    { name: "TikTok", url: "https://www.tiktok.com/@brvzil_tiktok", icon: "assets/icons/tiktok.png" },
    { name: "Github", url: "https://github.com/brvzil", icon: "assets/icons/github.png" },
  ],
  iconSize: "36px",
  iconBorderRadius: "8px",
  iconGlowColor: "#ffffff",

  // ----------------------------------------------------------
  // CARD
  // ----------------------------------------------------------
  cardMaxWidth: "44rem",
  cardBorderRadius: "50px",
  cardBackground: "linear-gradient(135deg, rgba(255,255,255,0.10), rgba(0,0,0,0.55), rgba(255,255,255,0.06), rgba(0,0,0,0.65))",
  cardBorder: "1px solid rgba(255,255,255,0.18)",
  cardRevealDelay: 300,
  cardTiltIntensity: 15,
  cardTiltPerspective: "1000px",

  // ----------------------------------------------------------
  // DISCORD BOX
  // ----------------------------------------------------------
  discordBoxBackground: "linear-gradient(135deg, rgba(255,255,255,0.09), rgba(0,0,0,0.45), rgba(255,255,255,0.05))",
  discordBoxRadius: "14px",
  discordBoxBorder: "1px solid rgba(255,255,255,0.16)",

  // ----------------------------------------------------------
  // COLORS / STYLE
  // ----------------------------------------------------------
  usernameGlow: "0 0 12px rgba(255,255,255,0.55), 0 0 28px rgba(255,255,255,0.25)",

  // ----------------------------------------------------------
  // BACKGROUND PARTICLES
  // ----------------------------------------------------------
  particleColor: "#ffffffff",
  particleCount: 70,
  particleFallDuration: 10,
  particleSwayDuration: 3,
  particleSwayAmount: 80,
  particleParallaxStrength: 0.08,

  // ----------------------------------------------------------
  // CURSOR TRAIL
  // ----------------------------------------------------------
  shootingStarColors: ["#ffffffff", "#e0e0ffff", "#bfbfbfff"],
  shootingStarSize: 3,
  shootingStarMaxParticles: 4,
  shootingStarFadeFrames: 30,
  shootingStarGlow: 8,

};

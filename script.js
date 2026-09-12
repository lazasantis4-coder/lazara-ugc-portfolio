// ========================================
// LÁZARA RUEDA — TECH UGC PORTFOLIO
// ========================================

// Select all portfolio videos
const videos = document.querySelectorAll("[data-video]");

// ----------------------------------------
// Only one video can play at a time
// ----------------------------------------
videos.forEach((video) => {
  video.addEventListener("play", () => {
    videos.forEach((otherVideo) => {
      if (otherVideo !== video && !otherVideo.paused) {
        otherVideo.pause();
      }
    });
  });
});

// ----------------------------------------
// Pause videos when the user leaves the tab
// This helps reduce unnecessary resource usage
// ----------------------------------------
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    videos.forEach((video) => {
      video.pause();
    });
  }
});

// ----------------------------------------
// Prevent accidental simultaneous playback
// ----------------------------------------
videos.forEach((video) => {
  video.addEventListener("playing", () => {
    videos.forEach((otherVideo) => {
      if (otherVideo !== video) {
        otherVideo.pause();
      }
    });
  });
});

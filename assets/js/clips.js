(() => {
  "use strict";

  const videos = [];

  for (const clip of document.querySelectorAll("[data-clip]")) {
    const video = clip.querySelector("video");
    const button = clip.querySelector("[data-clip-play]");
    if (!video || !button) continue;

    videos.push(video);
    video.controls = false;
    button.hidden = false;

    button.addEventListener("click", () => {
      video.controls = true;
      clip.classList.add("has-played");
      video.focus({ preventScroll: true });
      button.hidden = true;
      video.play().catch(() => {
        // The native controls remain available if the browser declines playback.
      });
    });

    video.addEventListener("play", () => {
      for (const other of videos) {
        if (other !== video && !other.paused) other.pause();
      }
    });
  }
})();

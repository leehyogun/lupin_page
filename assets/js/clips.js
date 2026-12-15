(() => {
  "use strict";

  const spin = document.querySelector("#spin-preview");
  const control = document.querySelector(".spin-control");
  const desktop = matchMedia("(min-width: 741px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const playlist = document.querySelector(".playlist");
  const videos = document.querySelectorAll("main video");

  function play(video) {
    video.play().catch(() => {
      // Keep a manual play control available when autoplay is blocked.
      if (video !== spin) video.controls = true;
    });
  }

  for (const video of videos) {
    video.addEventListener("play", () => {
      for (const other of videos) {
        if (other !== video) other.pause();
      }
    });
  }

  if (spin && control) {
    let userControlled = false;
    spin.controls = false;
    control.hidden = false;
    spin.muted = true;
    spin.addEventListener("play", () => control.classList.add("playing"));
    spin.addEventListener("pause", () => control.classList.remove("playing"));
    control.addEventListener("click", () => {
      userControlled = true;
      if (spin.paused) play(spin);
      else spin.pause();
    });

    function updatePlayback() {
      spin.loop = desktop.matches;
      if (userControlled) return;
      if (!desktop.matches) spin.pause();
      else if (![...videos].some(video => !video.paused)) play(spin);
    }
    desktop.addEventListener("change", updatePlayback);
    updatePlayback();
  }

  if (!playlist) return;
  const entries = [];
  for (const button of playlist.querySelectorAll("button")) {
    const panel = document.getElementById(button.getAttribute("aria-controls"));
    const video = panel?.querySelector("video");
    const start = panel?.querySelector(".play-scene");
    if (!panel || !video || !start) continue;
    entries.push({ button, panel, video });
    panel.hidden = entries.length !== 1;
    button.setAttribute("aria-pressed", String(!panel.hidden));
    video.controls = false;
    start.hidden = false;

    function showScene() {
      for (const entry of entries) {
        const selected = entry.panel === panel;
        entry.panel.hidden = !selected;
        entry.button.setAttribute("aria-pressed", String(selected));
        if (!selected) entry.video.pause();
      }
      start.hidden = true;
      video.controls = true;
      video.currentTime = 0;
      play(video);
    }

    button.addEventListener("click", showScene);
    start.addEventListener("click", () => {
      showScene();
      video.focus({ preventScroll: true });
    });
    video.addEventListener("ended", () => {
      video.controls = false;
      start.hidden = false;
    });
  }
  playlist.hidden = entries.length === 0;
})();

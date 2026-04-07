import { initVideoPlayer } from "./components/video-player.js";
import { initSlider } from "./components/slider.js";
import { initAudioPlayer } from "./components/audio-player.js";
import { initExpandableCards } from "./components/expandable-cards.js";
import { initActivityDiscursive } from "./components/activity-discursive.js";
import { initActivityObjective } from "./components/activity-objective.js";

function boot() {
  initVideoPlayer(document.querySelector("[data-video-player]"));
  initSlider(document.querySelector("[data-slider]"));
  initAudioPlayer(document.querySelector("[data-audio-player]"));
  initExpandableCards();
  initActivityDiscursive(document.querySelector("[data-activity-discursive]"));
  initActivityObjective(document.querySelector("[data-activity-objective]"));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}

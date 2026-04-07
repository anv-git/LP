function formatTime(sec) {
  if (!isFinite(sec) || sec < 0) return "0:00";
  var m = Math.floor(sec / 60);
  var s = Math.floor(sec % 60);
  return m + ":" + (s < 10 ? "0" : "") + s;
}

function setSeekPercent(seekEl, pct) {
  if (!seekEl) return;
  seekEl.style.setProperty("--seek-pct", Math.min(100, Math.max(0, pct)) + "%");
}

function setVolumePercent(volEl, fraction) {
  if (!volEl) return;
  volEl.style.setProperty("--vol-pct", Math.min(100, Math.max(0, fraction * 100)) + "%");
}

export function initAudioPlayer(wrapper) {
  if (!wrapper) return;
  var audio = document.getElementById("audio-element");
  var playBtn = wrapper.querySelector("[data-audio-play]");
  var seek = wrapper.querySelector("[data-audio-seek]");
  var timeEl = wrapper.querySelector("[data-audio-time]");
  var volInput = wrapper.querySelector("[data-audio-volume]");
  if (!audio || !playBtn || !seek || !timeEl) return;

  var showElapsedOnly = false;

  function syncPlayButtonState() {
    playBtn.classList.toggle("is-playing", !audio.paused);
  }

  if (volInput) {
    audio.volume = parseFloat(volInput.value) || 1;
    setVolumePercent(volInput, audio.volume);
    volInput.addEventListener("input", function () {
      audio.volume = parseFloat(volInput.value);
      if (isNaN(audio.volume)) audio.volume = 0;
      setVolumePercent(volInput, audio.volume);
    });
  }

  function syncSeek() {
    var d = audio.duration;
    if (!isFinite(d) || d <= 0) {
      seek.value = 0;
      seek.setAttribute("aria-valuenow", "0");
      setSeekPercent(seek, 0);
      return;
    }
    var pct = (audio.currentTime / d) * 100;
    seek.value = String(pct);
    seek.setAttribute("aria-valuenow", String(Math.round(pct)));
    setSeekPercent(seek, pct);
  }

  function updateTimeLabel() {
    var d = audio.duration;
    if (!showElapsedOnly) {
      timeEl.textContent = isFinite(d) && d > 0 ? formatTime(d) : "0:00";
    } else {
      timeEl.textContent = formatTime(audio.currentTime);
    }
  }

  playBtn.addEventListener("click", function () {
    if (audio.paused) {
      audio.play().catch(function () {});
    } else {
      audio.pause();
    }
  });

  audio.addEventListener("play", function () {
    showElapsedOnly = true;
    syncPlayButtonState();
    playBtn.setAttribute("aria-label", "Pausar áudio");
    playBtn.setAttribute("aria-pressed", "true");
    updateTimeLabel();
  });
  audio.addEventListener("pause", function () {
    syncPlayButtonState();
    playBtn.setAttribute("aria-label", "Reproduzir áudio");
    playBtn.setAttribute("aria-pressed", "false");
    updateTimeLabel();
  });
  audio.addEventListener("timeupdate", function () {
    syncSeek();
    updateTimeLabel();
  });
  audio.addEventListener("loadedmetadata", function () {
    syncSeek();
    updateTimeLabel();
  });

  audio.addEventListener("ended", function () {
    showElapsedOnly = false;
    syncPlayButtonState();
    playBtn.setAttribute("aria-label", "Reproduzir áudio");
    playBtn.setAttribute("aria-pressed", "false");
    updateTimeLabel();
  });

  seek.addEventListener("input", function () {
    var d = audio.duration;
    var v = parseFloat(seek.value);
    setSeekPercent(seek, v);
    if (!isFinite(d) || d <= 0) {
      updateTimeLabel();
      return;
    }
    audio.currentTime = (v / 100) * d;
    updateTimeLabel();
  });

  syncPlayButtonState();
  syncSeek();
  updateTimeLabel();
}

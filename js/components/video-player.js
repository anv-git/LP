const SELECTOR_EMBED = "[data-video-embed]";
const SELECTOR_LOAD = "[data-video-load]";

export function initVideoPlayer(root) {
  if (!root) return;

  var embed = root.querySelector(SELECTOR_EMBED);
  var loadBtn = root.querySelector(SELECTOR_LOAD);
  var videoSrc = embed && embed.getAttribute("data-video-src");
  if (!embed || !loadBtn || !videoSrc) return;

  loadBtn.addEventListener("click", function () {
    loadBtn.remove();
    var iframe = document.createElement("iframe");
    iframe.className = "video-embed__frame";
    iframe.src = videoSrc;
    iframe.title = "YouTube video player";
    iframe.setAttribute(
      "allow",
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    );
    iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    iframe.setAttribute("allowfullscreen", "");
    embed.appendChild(iframe);
  });
}

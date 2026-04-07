var SLIDER_ITEMS = [
  {
    src: "assets/d602401d43fb8bb258bc87f2e9368311b33e0360.png",
    alt: "Estrada de asfalto entre uma floresta de pinheiros",
    width: 1200,
    height: 600,
    loading: "eager",
  },
  {
    src: "https://picsum.photos/seed/slide-b/1200/600",
    alt: "Paisagem em destaque 2",
    width: 1200,
    height: 600,
    loading: "lazy",
  },
  {
    src: "https://picsum.photos/seed/slide-c/1200/600",
    alt: "Paisagem em destaque 3",
    width: 1200,
    height: 600,
    loading: "lazy",
  },
];

export function initSlider(root) {
  if (!root) return;
  var track = root.querySelector("[data-slider-track]");
  var prevBtn = root.querySelector("[data-slider-prev]");
  var nextBtn = root.querySelector("[data-slider-next]");
  var dotsWrap = root.querySelector("[data-slider-dots]");
  if (!track || !prevBtn || !nextBtn || !dotsWrap || !SLIDER_ITEMS.length) return;

  track.innerHTML = "";
  dotsWrap.innerHTML = "";

  SLIDER_ITEMS.map(function (item) {
    var li = document.createElement("li");
    li.className = "slider__slide";
    li.setAttribute("data-slider-slide", "");
    li.setAttribute("aria-hidden", "true");
    var img = document.createElement("img");
    img.src = item.src;
    img.alt = item.alt;
    img.width = item.width;
    img.height = item.height;
    img.loading = item.loading;
    if (item.loading === "eager") {
      img.fetchPriority = "high";
    }
    li.appendChild(img);
    track.appendChild(li);
    return li;
  });

  var slides = root.querySelectorAll("[data-slider-slide]");
  if (!slides.length) return;

  var index = 0;
  var dots = SLIDER_ITEMS.map(function (_, slideIndex) {
    var dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider__dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", "Ir para o slide " + (slideIndex + 1));
    dot.addEventListener("click", function () {
      goTo(slideIndex);
    });
    dotsWrap.appendChild(dot);
    return dot;
  });

  function setSlideAria(i) {
    for (var s = 0; s < slides.length; s++) {
      slides[s].setAttribute("aria-hidden", s === i ? "false" : "true");
    }
  }

  function updateDots() {
    for (var d = 0; d < dots.length; d++) {
      var active = d === index;
      dots[d].classList.toggle("is-active", active);
      dots[d].setAttribute("aria-selected", active ? "true" : "false");
      dots[d].setAttribute("tabindex", active ? "0" : "-1");
    }
  }

  function updateNavButtons() {
    prevBtn.disabled = index <= 0;
    nextBtn.disabled = index >= slides.length - 1;
  }

  function goTo(i) {
    var clamped = Math.max(0, Math.min(slides.length - 1, i));
    index = clamped;
    track.style.transform = "translateX(-" + index * 100 + "%)";
    setSlideAria(index);
    updateDots();
    updateNavButtons();
  }

  prevBtn.addEventListener("click", function () {
    goTo(index - 1);
  });
  nextBtn.addEventListener("click", function () {
    goTo(index + 1);
  });

  goTo(0);
}

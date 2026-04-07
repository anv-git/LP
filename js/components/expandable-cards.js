export function initExpandableCards() {
  var cards = document.querySelectorAll("[data-card]");
  cards.forEach(function (card) {
    var btn = card.querySelector("[data-card-toggle]");
    var panel = card.querySelector("[data-card-panel]");
    if (!btn || !panel) return;

    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      var next = !open;
      btn.setAttribute("aria-expanded", next ? "true" : "false");
      panel.hidden = !next;
      btn.textContent = next ? "Fechar" : "Abrir";
    });
  });
}

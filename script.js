document.querySelectorAll(".card").forEach(card => {
  card.addEventListener("click", () => {
    window.open(card.dataset.link, "_blank");
  });
});
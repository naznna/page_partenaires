document.addEventListener("DOMContentLoaded", function () {
  // Menu burger
  const burgerBtn = document.getElementById("burgerBtn");
  const menu = document.getElementById("menu");
  const menuButtons = menu.querySelectorAll("button");

  // Toggle du menu
  burgerBtn.addEventListener("click", () => {
    menu.classList.toggle("active");
  });

  // Fermer le menu quand on clique sur un bouton
  menuButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      menu.classList.remove("active");
    });
  });

  // Fermer le menu si on clique en dehors
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !burgerBtn.contains(e.target)) {
      menu.classList.remove("active");
    }
  });
});

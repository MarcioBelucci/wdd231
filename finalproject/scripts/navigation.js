const menu = document.querySelector(".menu");
const navigation = document.querySelector("#navigation");
const desktop = window.matchMedia("(min-width: 704px)");

function updateMenu() {
  menu.hidden = desktop.matches;
  navigation.hidden = !desktop.matches;
  menu.setAttribute("aria-expanded", "false");
}

menu.addEventListener("click", () => {
  navigation.hidden = !navigation.hidden;
  menu.setAttribute("aria-expanded", String(!navigation.hidden));
});

navigation.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !desktop.matches) {
    updateMenu();
    menu.focus();
  }
});

desktop.addEventListener("change", updateMenu);
updateMenu();
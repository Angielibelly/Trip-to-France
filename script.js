const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => nav.classList.remove("open"));
});

const stripItems = document.querySelectorAll(".strip-item");
const destinationCards = document.querySelectorAll(".destination-card");

stripItems.forEach((item) => {
  item.addEventListener("click", () => {
    const selectedFilter = item.dataset.filter;
    const alreadyActive = item.classList.contains("active");

    stripItems.forEach((button) => button.classList.remove("active"));

    if (alreadyActive) {
      destinationCards.forEach((card) => card.classList.remove("hidden"));
      return;
    }

    item.classList.add("active");
    destinationCards.forEach((card) => {
      card.classList.toggle("hidden", card.dataset.category !== selectedFilter);
    });

    document.querySelector("#inspiration").scrollIntoView({ behavior: "smooth" });
  });
});

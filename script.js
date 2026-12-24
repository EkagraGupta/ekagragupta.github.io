function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

// Make each section's small subtitle ("Get To Know More", "Explore My", ...)
// clickable: it scrolls its section into view.
document
  .querySelectorAll("section:not(#profile) > .section__text__p1")
  .forEach((label) => {
    const section = label.closest("section");
    const go = () => section.scrollIntoView({ behavior: "smooth", block: "start" });
    label.setAttribute("role", "button");
    label.setAttribute("tabindex", "0");
    label.addEventListener("click", go);
    label.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        go();
      }
    });
  });

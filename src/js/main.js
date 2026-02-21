import { getParkData, getInfoLinks } from "./parkService.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";
import { mediaCardTemplate } from "./templates.mjs";

async function init() {
  const parkData = await getParkData();

  // Set intro section
  const introEl = document.querySelector(".intro");
  introEl.innerHTML = `
    <h1>${parkData.fullName}</h1>
    <p>${parkData.description}</p>
  `;

  // Set info cards
  const parkInfoLinks = getInfoLinks(parkData.images);
  const infoEl = document.querySelector(".info");
  infoEl.insertAdjacentHTML(
    "afterbegin",
    parkInfoLinks.map(mediaCardTemplate).join("")
  );

  // Set header and footer
  setHeaderFooter(parkData);

  // Mobile menu toggle
  const navToggle = document.getElementById("global-nav-toggle");
  const globalNav = document.querySelector(".global-nav");

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", !expanded);
    globalNav.classList.toggle("show");
  });
}

init();
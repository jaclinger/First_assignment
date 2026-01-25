import { getParkData, getInfoLinks } from "./parkService.mjs";
import setHeaderFooter from "./setHeaderFooter.mjs";
import { mediaCardTemplate } from "./templates.mjs";

async function init() {
  const parkData = await getParkData();

  function setParkIntro(data) {
    const introEl = document.querySelector(".intro");
    introEl.innerHTML = `<h1>${data.fullName}</h1>
    <p>${data.description}</p>`;
  }

  function setParkInfoLinks(data) {
    const infoEl = document.querySelector(".info");
    const html = data.map(mediaCardTemplate);
    infoEl.insertAdjacentHTML("afterbegin", html.join(""));
  }

  setHeaderFooter(parkData);
  setParkIntro(parkData);

  const parkInfoLinks = getInfoLinks(parkData.images);
  setParkInfoLinks(parkInfoLinks);
}

init();

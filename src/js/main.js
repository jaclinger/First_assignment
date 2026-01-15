import { getParkData } from "./parkService.mjs";
const parkData = getParkData();

document.addEventListener('DOMContentLoaded', () => {
  // Step 1: Disclaimer
  const disclaimer = document.querySelector(".disclaimer > a");
  if (disclaimer) {
    disclaimer.href = parkData.url;
    disclaimer.textContent = parkData.fullName;
  }

  // Step 2: Page title
  document.title = parkData.fullName;

  // Step 3: Hero image
  const heroBanner = document.querySelector('.hero-banner');
  if (heroBanner && parkData.images && parkData.images.length > 0) {
    heroBanner.style.backgroundImage = `url(${parkData.images[0].url})`;
    heroBanner.style.backgroundSize = 'cover';
    heroBanner.style.backgroundPosition = 'center';
    heroBanner.style.height = '350px';
  }

  // Step 4: Hero text
  const heroName = document.querySelector('.hero-banner__title');
  const heroDesignation = document.querySelector('.hero-banner__designation');
  const heroStates = document.querySelector('.hero-banner__states');

  if (heroName) heroName.textContent = parkData.fullName;
  if (heroDesignation) heroDesignation.textContent = parkData.designation;
  if (heroStates) heroStates.textContent = parkData.states;
});

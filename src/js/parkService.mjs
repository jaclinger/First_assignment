const baseUrl = "https://developer.nps.gov/api/v1/";
const apiKey = import.meta.env.VITE_NPS_API_KEY;

async function getJson(url) {
  const options = {
    method: "GET",
    headers: {
      "X-Api-Key": apiKey
    }
  };

  const response = await fetch(baseUrl + url, options);

  if (!response.ok) {
    throw new Error("response not ok");
  }

  return await response.json();
}

export async function getParkData(parkCode = "glac") {
  const parkData = await getJson(`parks?parkCode=${parkCode}`);
  return parkData.data[0];
}

export function getInfoLinks(images) {
  if (!images || images.length === 0) return [];

  // Use the first 3 images that exist
  const firstThree = images.slice(0, 3);

  return firstThree.map((img, index) => ({
    name:
      index === 0
        ? "Current Conditions ›"
        : index === 1
        ? "Fees and Passes ›"
        : "Visitor Centers ›",
    link:
      index === 0
        ? "conditions.html"
        : index === 1
        ? "fees.html"
        : "visitor_centers.html",
    image: img.url,
    description:
      index === 0
        ? "See what conditions to expect in the park before leaving on your trip!"
        : index === 1
        ? "Learn about the fees and passes that are available."
        : "Learn about the visitor centers in the park."
  }));
}


export async function getVisitorCenters(parkCode = "glac") {
  const data = await getJson(`visitorcenters?parkCode=${parkCode}`);
  return data.data;
}

export async function getAlerts(parkCode = "glac") {
  const data = await getJson(`alerts?parkCode=${parkCode}`);
  return data.data;
}

export async function getFees(parkCode = "glac") {
  const data = await getJson(`fees?parkCode=${parkCode}`);
  return data.data;
}

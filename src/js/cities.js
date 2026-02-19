import { Todays } from "./fetch";

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export default async function fetchfortheCountres() {
  const cities = [
    "New York",
    "London",
    "Tokyo",
    "Paris",
    "Sydney",
    "Dubai",
    "Singapore",
  ];

  const TenCountres = [];
  // {}

  //  map -> is going to create an instant
  for (const city of cities) {
    await delay(100);
    // instant -> the server is going -> BOT
    const data = await Todays(city);
    const mydata = data.currentConditions;
    TenCountres.push({
      name: city,
      status: {
        temp: mydata.temp,
        condition: mydata.conditions,
        icon: mydata.icon,
      },
    });
  }

  return TenCountres;
}

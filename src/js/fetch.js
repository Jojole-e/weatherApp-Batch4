// write a function that fetchs the data

// fetchthetodaysTemp

// import.meta.env.VITE_BASE_URL
const BaseUrl = import.meta.env.VITE_BASE_URL;
const apiKey = import.meta.env.VITE_API_KEY;
const delay = (ms) => new Promise((r) => setTimeout(r, ms));

// this is an asynchronous function and system -> backend -> promise
export async function Todays(location) {
  try {
    const url = `${BaseUrl}${location}/today?unitGroup=metric&key=${apiKey}`;
    // fetch
    const response = await fetch(url);
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("error:", error.message);
  }
}

export async function Next10Days(location) {
  try {
    const url = `${BaseUrl}${location}/next15days?unitGroup=metric&key=${apiKey}`;

    // fetch
    const response = await fetch(url);
    const data = await response.json();

    return data;
  } catch (error) {
    console.error("error:", error.message);
  }
}

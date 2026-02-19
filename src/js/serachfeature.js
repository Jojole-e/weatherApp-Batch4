import { Todays } from "./fetch";
const form = document.querySelector("form");
const input = document.querySelector("input");

export default function search() {
  console.log("search is running");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const search = input.value;
      console.log("search:", search);
      const data = await Todays(search);
      console.log("data:", data);
      return data;
    } catch (error) {
      console.log("error:", error);
    }
  });
}

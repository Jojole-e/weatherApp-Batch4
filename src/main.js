import "./style.css";
import { Todays, Next10Days } from "./js/fetch";
import fetchfortheCountres from "./js/cities";
import asideApply from "./js/leftdiv";
import forcastDiv from "./js/forcastApp";
import createChart from "./js/chartJs";
const form = document.querySelector("form");
const input = document.querySelector("input");

async function Search() {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    try {
      const search = input.value;
      console.log("search:", search);
      const data = await Next10Days(search);
      console.log("data:", data);
      forcastDiv(data);
      createChart(data);
      return data;
    } catch (error) {
      console.log("error:", error);
    }
  });
}

async function show() {
  const data = await Next10Days("Addis Ababa");
  forcastDiv(data);
  createChart(data);
  asideApply();
  Search();
}

show();

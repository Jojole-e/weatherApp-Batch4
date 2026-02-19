const ul = document.getElementById("myleft");
import fetchfortheCountres from "./cities";

export default async function asideApply() {
  const mycities = await fetchfortheCountres();

  mycities.map((city) => {
    const li = document.createElement("li");
    li.innerHTML = `
    <div class="aside-li-left">
        <!-- svg -->
        <img src="/clear_day.svg" alt="clear day svg" />
        <!-- city -->
        ${city.name}
    </div>
    <p>
        <!-- temp -->
        ${city.status.temp}&deg;C
    </p>
  `;
    ul.appendChild(li);
  });
}

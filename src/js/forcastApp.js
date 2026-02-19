const cityDiv = document.getElementById("city");
const theForecastdiv = document.getElementById("theForecast");
const theForecastPropdiv = document.getElementById("forecastProperties");

export default async function forcastDiv(data) {
  const { resolvedAddress, days } = data;
  const today = days[0];
  const { humidity, windspeed, feelslike, tempmax, tempmin, precip, temp } =
    today;
  console.log("resolvedAddress:", resolvedAddress);
  console.log("humidity:", humidity);

  cityDiv.innerText = resolvedAddress;
  theForecastdiv.innerHTML = `
  <img src="/clear_day.svg" alt="clear_day" />
  <div class="forecastTemp">${temp}&deg;c</div>
  `;

  const ulleft = document.createElement("ul");
  ulleft.classList.add("forcastUl");
  const ulRight = document.createElement("ul");
  ulRight.classList.add("forcastUl");

  const li1 = document.createElement("li");
  const li2 = document.createElement("li");
  const li3 = document.createElement("li");
  const li4 = document.createElement("li");
  const li5 = document.createElement("li");
  const li6 = document.createElement("li");

  li1.innerHTML = `
 <div class="li-left">
    <!-- svg -->
    <img src="/humidity.svg" alt="Humidity" />
    <!-- city -->
    Humidity
</div>
<p>
    <!-- temp -->
    ${humidity} %
</p>
 `;
  li2.innerHTML = `
 <div class="li-left">
    <!-- svg -->
    <img src="/windy.svg" alt="Humidity" />
    <!-- city -->
    Windspeed
</div>
<p>
    <!-- temp -->
    ${windspeed} Km/h
</p>
 `;
  li3.innerHTML = `
 <div class="li-left">
    <!-- svg -->
    <img src="/humidity.svg" alt="Humidity" />
    <!-- city -->
    Feels Like
</div>
<p>
    <!-- temp -->
    ${feelslike} &deg;
</p>
 `;
  li4.innerHTML = `
 <div class="li-left">
    <!-- svg -->
    <img src="/humidity.svg" alt="Humidity" />
    <!-- city -->
    Temp Max
</div>
<p>
    <!-- temp -->
    ${tempmax} &deg;
</p>
 `;
  li5.innerHTML = `
 <div class="li-left">
    <!-- svg -->
    <img src="/humidity.svg" alt="Humidity" />
    <!-- city -->
    Temp Min
</div>
<p>
    <!-- temp -->
    ${tempmin} &deg;
</p>
 `;
  li6.innerHTML = `
 <div class="li-left">
    <!-- svg -->
    <img src="/humidity.svg" alt="Humidity" />
    <!-- city -->
    Precipitation
</div>
<p>
    <!-- temp -->
    ${precip} %
</p>
 `;

  ulleft.appendChild(li1);
  ulleft.appendChild(li2);
  ulleft.appendChild(li3);
  ulRight.appendChild(li4);
  ulRight.appendChild(li5);
  ulRight.appendChild(li6);

  theForecastPropdiv.appendChild(ulleft);
  theForecastPropdiv.appendChild(ulRight);
}

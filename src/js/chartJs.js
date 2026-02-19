import { Chart } from "chart.js/auto";

const myChart = document.getElementById("myChart");

export default async function createChart(data) {
  const { days } = data;

  const theTenDates = [];
  const theTenDatesTempMax = [];
  const theTenDatesTempMin = [];

  days.map((day) => {
    // TenDaysInfo.push({
    //   date: day.datetime,
    //   max: day.tempmax,
    //   min: day.tempmin,
    // });
    theTenDates.push(day.datetime);
    theTenDatesTempMax.push(day.tempmax);
    theTenDatesTempMin.push(day.tempmin);
  });

  //   new Chart(canvas, {})

  new Chart(myChart, {
    type: "line", //
    data: {
      labels: theTenDates,
      datasets: [
        {
          label: "Min",
          data: theTenDatesTempMax,
          borderWidth: 1,
          tension: 0.1,
        },
        {
          label: "Min",
          data: theTenDatesTempMin,
          borderWidth: 2,
          tension: 0.1,
        },
      ],
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}

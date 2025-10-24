import { series } from './dataSeries.js';
let seriesTbody = document.getElementById('series');
const cardContainer = document.getElementById("card-container");
renderSeriesInTable(series);
showAverageSeasons(series);
function renderSeriesInTable(series) {
    console.log("Desplegando series...");
    series.forEach((serie) => {
        let trElement = document.createElement("tr");
        trElement.innerHTML = `
      <th scope="row">${serie.id}</th>
      <td>${serie.name}</td>
      <td>${serie.channel}</td>
      <td>${serie.seasons}</td>`;
        seriesTbody.appendChild(trElement);
        const cell = trElement.children[1];
        if (cell) {
            cell.addEventListener("click", () => showCardDetail(serie));
        }
    });
}
function getAverageSeasons(series) {
    let totalSeasons = 0;
    series.forEach((serie) => totalSeasons += serie.seasons);
    return totalSeasons / series.length;
}
function showAverageSeasons(series) {
    const averageSeasons = getAverageSeasons(series);
    const averageElement = document.createElement("p");
    averageElement.textContent = `Seasons average: ${averageSeasons.toFixed(0)}`;
    const container = document.getElementById("average-container");
    container.appendChild(averageElement);
}
function showCardDetail(serie) {
    cardContainer.innerHTML = `
    <div class="card" style="width: 18rem;">
      <img src="${serie.image}" class="card-img-top" alt="${serie.name}">
      <div class="card-body">
        <h5 class="card-title">${serie.name}</h5>
        <p class="card-text">${serie.description}</p>
        <a href="${serie.link}" target="_blank" class="card-link">${serie.link}</a>
      </div>
    </div>`;
}
//# sourceMappingURL=main.js.map
document.addEventListener("DOMContentLoaded", async () => {
  //const url = "http://0.0.0.0:8080/public";
  const url = "https://cba85.github.io/bilan-financier-communes";

  const response = await fetch(`${url}/communes.json`);
  const communes = await response.json();

  const searchElement = document.querySelector("#q");
  const resultsElement = document.querySelector("#results");

  searchElement.addEventListener("input", (e) => {
    e.preventDefault();

    resultsElement.innerHTML = "";

    let q = e.currentTarget.value;

    if (q.length >= 3) {
      if (q.includes(" ")) {
        q = q.replace(" ", "-");
      }

      const key = q.toLowerCase();

      const results = communes.filter((commune) => commune.name.toLowerCase().includes(key));

      const pElement = document.createElement("p");

      if (!results.length) {
        pElement.innerHTML = `<small><em>Aucun résultat.</em></small>`;
        resultsElement.appendChild(pElement);
        return;
      }

      if (results.length > 90) {
        pElement.innerHTML = `<small><em>${results.length} résultats. Veuillez affiner votre recherche.</em></small>`;
        resultsElement.appendChild(pElement);
        return;
      }

      let text;

      if (results.length == 1) {
        text = "résultat";
      } else {
        text = "résultats";
      }

      pElement.innerHTML = `<small>${results.length} ${text}</small>`;
      resultsElement.appendChild(pElement);

      const listElement = document.createElement("div");
      listElement.classList.add("departments");

      resultsElement.appendChild(listElement);

      for (const result of results) {
        const cityElement = document.createElement("div");
        cityElement.innerHTML = `<a href="${url}/${result.department}/${result.slug}">${result.name} (${result.department})</a>`;
        listElement.appendChild(cityElement);
      }

      resultsElement.style.display = "block";
    }
  });
});

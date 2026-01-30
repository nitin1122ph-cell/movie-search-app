const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const moviesDiv = document.getElementById("movies");

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim();
  if (!query) return;

  fetch(`https://www.omdbapi.com/?apikey=e0c73b27&s=${query}`)
    .then(response => response.json())
    .then(data => {
      moviesDiv.innerHTML = "";

      if (data.Search) {
        data.Search.forEach(movie => {
          const movieEl = document.createElement("div");
          movieEl.classList.add("movie");

          movieEl.innerHTML = `
            <img src="${movie.Poster}" alt="${movie.Title}" />
            <p>${movie.Title}</p>
          `;

          moviesDiv.appendChild(movieEl);
        });
      } else {
        moviesDiv.innerHTML = "<p>No movies found</p>";
      }
    })
    .catch(error => {
      moviesDiv.innerHTML = "<p>Error fetching movies</p>";
      console.error(error);
    });
});

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const moviesDiv = document.getElementById("movies");

searchBtn.addEventListener("click", searchMovies);

function searchMovies(){

const query = searchInput.value.trim();

if(!query) return;
moviesDiv.innerHTML = '<p class="loading">Loading movies...</p>';
fetch(`https://www.omdbapi.com/?apikey=e0c73b27&s=${query}`)
.then(res => res.json())
.then(data => {

moviesDiv.innerHTML = "";

if(data.Search){
data.Search.forEach(movie => {
const movieEl = document.createElement("div");
movieEl.classList.add("movie-card");
movieEl.innerHTML = `

<div class="poster">
<img src="${movie.Poster}" alt="${movie.Title}">
</div>

<div class="movie-info">
<h3>${movie.Title}</h3>
<p>${movie.Year}</p>
</div>

`;

moviesDiv.appendChild(movieEl);

});

}else{
moviesDiv.innerHTML = "<p>No movies found</p>";
}
})
.catch(error => {
moviesDiv.innerHTML = "<p>Error fetching movies</p>";
console.error(error);

});

}
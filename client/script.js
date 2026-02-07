const API_URL = "http://localhost:5000/api/movies/popular";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

async function loadMovies() {
  try {
    const response = await fetch(API_URL);
    const movies = await response.json();
    displayMovies(movies);
  } catch (error) {
    console.error("Error loading movies:", error);
  }
}

async function searchMovie() {
  const keyword = document.getElementById("searchInput").value;

  try {
    const response = await fetch(`${API_URL}?search=${keyword}`);
    const movies = await response.json();
    displayMovies(movies);
  } catch (error) {
    console.error("Error searching movies:", error);
  }
}

function displayMovies(movies) {
  const container = document.getElementById("movies");
  container.innerHTML = "";

  if (movies.length === 0) {
    container.innerHTML = "<p>No movies found.</p>";
    return;
  }

  movies.forEach(movie => {
    const movieCard = document.createElement("div");
    movieCard.classList.add("card");

    movieCard.innerHTML = `
      <img src="${IMAGE_BASE_URL + movie.poster_path}" alt="${movie.title}">
      <h3>${movie.title}</h3>
      <p>⭐ ${movie.vote_average}</p>
      <p class="overview">${movie.overview}</p>
    `;

    container.appendChild(movieCard);
  });
}

// auto load saat pertama buka
loadMovies();

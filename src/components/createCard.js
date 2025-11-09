export function createCard(movie) {
  const movieCard = document.createElement("div");
  movieCard.classList.add("movie-card-grid");

  const topContainer = document.createElement("div");
  topContainer.classList.add("movie-card-top");

  const movieImg = document.createElement("img");
  movieImg.classList.add("movie-img");
  movieImg.setAttribute("id-movie", movie.id);
  movieImg.setAttribute(
    "src",
    `https://image.tmdb.org/t/p/w300${movie.poster_path}`
  );

  const bottomContainer = document.createElement("div")
  bottomContainer.classList.add("movie-card-bottom")

  const movieTitle = document.createElement("h3")
  movieTitle.classList.add("movie-title")
  movieTitle.textContent = movie.title;

const movieInfo = document.createElement("p")
movieInfo.classList.add("movie-info")
movieInfo.textContent = `Rating: ${movie.vote_average} | ${movie.release_date}`

const movieDescription = document.createElement("p");
movieDescription.classList.add("movie-description");
movieDescription.textContent = movie.overview;

topContainer.appendChild(movieImg)

bottomContainer.append(movieTitle,movieInfo,movieDescription)

movieCard.append(topContainer,bottomContainer)
return movieCard;
}

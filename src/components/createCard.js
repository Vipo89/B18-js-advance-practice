import { getMovie, getMovies } from "../api/apiFetch";
import { classChanger } from "../functions/classChanger";
import { moviesContainer } from "../functions/renderMovies";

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
  movieImg.addEventListener("click", (e) => {
    console.log(e.target.getAttribute("id-movie"));
    classChanger(".grid-input", false);
    classChanger(".list-input", false);
    classChanger(".select-input", false);
    classChanger(".back-towards", true);
    classChanger(".movies-container", false);
    const detailsContainer = document.querySelector(".details-container");
    getMovie(detailsContainer, movie.id);
  });

  const bottomContainer = document.createElement("div");
  bottomContainer.classList.add("movie-card-bottom");

  const movieTitle = document.createElement("h3");
  movieTitle.classList.add("movie-title");
  movieTitle.textContent = movie.title;

  const movieInfo = document.createElement("p");
  movieInfo.classList.add("movie-info");
  movieInfo.textContent = `Rating: ${movie.vote_average} | ${movie.release_date}`;

  const movieDescription = document.createElement("p");
  movieDescription.classList.add("movie-description");
  movieDescription.textContent = movie.overview;

  topContainer.appendChild(movieImg);

  bottomContainer.append(movieTitle, movieInfo, movieDescription);

  movieCard.append(topContainer, bottomContainer);
  return movieCard;
}

let moviecounter = 0;

export function detailsCard(movie, credits = { cast: [], crew: [] }) {
  const { cast, crew } = credits;

  const detailsCard = document.createElement("div");
  detailsCard.classList.add("detail-card");
  detailsCard.classList.add(`card${++moviecounter}`);

  detailsCard.style.backgroundImage = `url(https://image.tmdb.org/t/p/w500${movie.poster_path})`;

  const movieImg = document.createElement("img");
  movieImg.classList.add("movie-img");
  movieImg.setAttribute("id-movie", movie.id);
  movieImg.src = `https://image.tmdb.org/t/p/w300${movie.poster_path}`;

  const movieTitle = document.createElement("h2");
  movieTitle.classList.add("movie-title");
  movieTitle.textContent = movie.title;

  const movieDescription = document.createElement("p");
  movieDescription.classList.add("detail-description");
  movieDescription.textContent = movie.overview;

  const infoContainer = document.createElement("div");
  infoContainer.classList.add("movie-info-container");
  infoContainer.append(movieTitle, movieDescription);

  const castContainer = document.createElement("div");
  castContainer.classList.add("cast-container");
  const castTitle = document.createElement("h3");
  castTitle.textContent = "Reparto";
  castContainer.appendChild(castTitle);

  const castList = document.createElement("div");
  castList.classList.add("cast-list");

  cast.forEach((actor) => {
    if (actor.profile_path !== null) {
      const castDiv = document.createElement("div");
      castDiv.classList.add("cast-div");

      const castImg = document.createElement("img");
      castImg.classList.add("cast-img");
      castImg.src = `https://image.tmdb.org/t/p/w200${actor.profile_path}`;

      const castName = document.createElement("p");
      castName.classList.add("cast-name");
      castName.textContent = actor.name;

      castDiv.append(castImg, castName);
      castList.appendChild(castDiv);
    }
  });

  castContainer.appendChild(castList);
  infoContainer.appendChild(castContainer);

  const crewContainer = document.createElement("div");
  crewContainer.classList.add("crew-container");
  const crewTitle = document.createElement("h3");
  crewTitle.textContent = "Equipo técnico";
  crewContainer.appendChild(crewTitle);

  const crewList = document.createElement("div");
  crewList.classList.add("crew-list");

  crew.forEach((member) => {
    if (member.profile_path !== null) {
      const crewDiv = document.createElement("div");
      crewDiv.classList.add("crew-div");

      const crewImg = document.createElement("img");
      crewImg.classList.add("crew-img");
      crewImg.src = `https://image.tmdb.org/t/p/w200${member.profile_path}`;

      const crewName = document.createElement("p");
      crewName.classList.add("crew-name");
      crewName.textContent = member.name;

      crewDiv.append(crewImg, crewName);
      crewList.appendChild(crewDiv);
    }
  });

  crewContainer.appendChild(crewList);
  infoContainer.appendChild(crewContainer);

  detailsCard.append(movieImg, infoContainer);

  return detailsCard;
}

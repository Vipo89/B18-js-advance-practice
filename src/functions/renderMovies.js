import { createCard } from "../components/createCard";

export const moviesContainer = document.createElement("div")
moviesContainer.classList.add("movie-grid")
moviesContainer.id = "movies-container"

export function renderMovies(movies,container){

    if (!movies || movies.length === 0) {
        container.textContent = "No hay películas que mostrar"
        return;
    }
    if (Array.isArray(movies)) {
        container.innerHTML = "";
        movies.forEach((movie)=> {
            console.log(movie);
            
             container.appendChild(createCard(movie))
        })
    }
}
import { createCard } from "../components/createCard";

export const moviesContainer = document.createElement("div")
moviesContainer.classList.add("movie-grid")
moviesContainer.classList.add("movies-container")
moviesContainer.id = "movies-container"

export const detailsContainer = document.createElement("div")
detailsContainer.classList.add("details-container")

//Function that if there's no movies show a text and if the movies contains&array it just foreach and calls the createCard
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
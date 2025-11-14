  import { detailsCard } from "../components/createCard";
  import { renderMovies } from "../functions/renderMovies";
  import { apiConfig } from "./apiConfig";

  //Async function for getting the movies of a customURL
  export async function getMovies(container, datalist = "upcoming") {
    try {
      const response = await fetch(
        `${apiConfig.baseUrl}${datalist}?api_key=${apiConfig.apiKey}&${apiConfig.append}`
      );
      if (!response.ok) {
          throw new Error(`No se ha podido acceder a la API: ${apiConfig.baseUrl}${datalist}`);
      }
      const data = await response.json();
      renderMovies(data.results,container)
      console.log(data.results);
 
    } catch (error) {
      console.log("Se ha producido un error:", error.message);
    }
  }

export async function getMovie(container, id) {
  try {
    const response = await fetch(
      `${apiConfig.baseUrl}${id}?api_key=${apiConfig.apiKey}`
    );
    if (!response.ok) throw new Error("Error obteniendo la película");

    const movieData = await response.json();
    const credits = await getCredits(id); 

    const card = detailsCard(movieData, credits);
    container.appendChild(card);
  } catch (error) {
    console.log("Se ha producido un error:", error);
  }
}
//Async function for getting the movies and also the castingCrew of a customURL
export async function getCredits(movieId) {
  try {
    const response = await fetch(
      `${apiConfig.baseUrl}${movieId}/credits?api_key=${apiConfig.apiKey}`
    );
    if (!response.ok) throw new Error("Error obteniendo el reparto");

    const data = await response.json();


    return {
      cast: data.cast,
      crew: data.crew
    };
  } catch (error) {
    console.error("Error en getCredits:", error);
    return { cast: [], crew: [] };
  }
}

//Async function created for the input type text, where you can find a film by just typing
export async function searchMovies(container, query) {
  try {
    if (!query) return;

    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?api_key=${
        apiConfig.apiKey
      }&query=${encodeURIComponent(query)}&language=es-ES`
    );
    if (!response.ok) throw new Error("Error buscando la película");

    const data = await response.json();
    console.log(data.results);

    renderMovies(data.results, container);
  } catch (error) {
    console.log("Se ha producido un error:", error);
  }
}

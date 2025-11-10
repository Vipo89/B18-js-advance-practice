  import { detailsCard } from "../components/createCard";
  import { renderMovies } from "../functions/renderMovies";
  import { apiConfig } from "./apiConfig";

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
      //HAD TO ADD THE CALL TO THE FUNCTION THAT SHOWMOVIES AND ADD THE CONTAINER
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


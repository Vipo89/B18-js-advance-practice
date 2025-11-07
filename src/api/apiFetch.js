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



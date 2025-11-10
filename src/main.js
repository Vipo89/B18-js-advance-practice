import { getMovies } from "./api/apiFetch";
import { createToolBar } from "./components/createInputs";
import { moviesContainer, detailsContainer } from "./functions/renderMovies";
import "./scss/style.scss";

const anchorElement = document.querySelector("#app");

function startWeb() {
  anchorElement.appendChild(createToolBar());
  anchorElement.appendChild(moviesContainer);
  anchorElement.appendChild(detailsContainer); 
  getMovies(moviesContainer);
}
startWeb();
import { getMovies } from "./api/apiFetch";
import { createToolBar } from "./components/createInputs";
import { moviesContainer } from "./functions/renderMovies";
import "./scss/style.scss";

const anchorElement = document.querySelector("#app");

function startWeb() {
  anchorElement.appendChild(createToolBar());
  anchorElement.appendChild(moviesContainer);
  getMovies(moviesContainer);
}
startWeb();

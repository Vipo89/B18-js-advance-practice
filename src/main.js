
import { getMovies } from './api/apiFetch';
import { createToolBar } from './components/createInputs';
import './scss/style.scss'

const anchorElement = document.querySelector("#app");

function startWeb(){

anchorElement.appendChild(createToolBar())

getMovies();
}
startWeb();
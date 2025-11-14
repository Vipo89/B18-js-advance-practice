import { searchMovies } from "../api/apiFetch";
import { classChanger } from "../functions/classChanger";
import { detailsContainer, moviesContainer } from "../functions/renderMovies";
import { createSelect } from "./createSelect";

//Function that creates the toolbar, with the grid/list buttons and also the select
//!!!!Also includes the arrowback button!!!!

export function createToolBar() {
  const toolBar = document.createElement("div");
  toolBar.classList.add("movie-toolbar-wrapper");

  const gridLayout = document.createElement("img");
  gridLayout.setAttribute("src", "../../public/grid-layout.svg");
  gridLayout.classList.add("grid-input");

  gridLayout.addEventListener("click", () => {
    console.log("Hola, me cambio a grid");
    moviesContainer.classList.add("movie-grid");
    moviesContainer.classList.remove("movie-list");
    Array.from(moviesContainer.children).forEach((card) => {
      card.className = "movie-card-grid";
    });
  });

  const listLayout = document.createElement("img");
  listLayout.setAttribute("src", "../../public/list-layout.svg");
  listLayout.classList.add("list-input");

  listLayout.addEventListener("click", () => {
    console.log("Hola, me cambio a List");
    moviesContainer.classList.remove("movie-grid");

    moviesContainer.classList.add("movie-list");

    Array.from(moviesContainer.children).forEach((card) => {
      card.className = "movie-card-list";
    });
  });

const backToCards = document.createElement("img");
backToCards.setAttribute("src", "../../public/left-arrow.svg");
backToCards.classList.add("back-towards");
backToCards.classList.add("hidden");

backToCards.addEventListener("click", () => {

    backToCards.classList.add("hidden");


    classChanger(".movies-container", true);
    classChanger(".grid-input", true);
    classChanger(".list-input", true);
    classChanger(".select-input", true);

    classChanger(".back-towards", false);

    detailsContainer.innerHTML = "";
});


  const leftGroup = document.createElement("div");
  leftGroup.classList.add("toolbar-left");

  const rightGroup = document.createElement("div");
  rightGroup.classList.add("toolbar-right");

  leftGroup.append(gridLayout, listLayout, backToCards);
  rightGroup.appendChild(createSelect());

  toolBar.append(leftGroup, rightGroup);
  return toolBar;
}

const findFilmText = document.querySelector("#search-movie-input");

const findFilButton = document.querySelector("#search-movie-btn");

findFilButton.addEventListener("click", (e) => {
  e.preventDefault();
  const query = findFilmText.value.trim();
  if (query.length >= 3) {
    searchMovies(moviesContainer, query);
  } else {
    findFilmText.value = "";
    findFilmText.placeholder = "Mínimo 3 caracteres";
  }
});

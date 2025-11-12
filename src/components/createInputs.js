import { classChanger } from "../functions/classChanger";
import { detailsContainer, moviesContainer } from "../functions/renderMovies";

export function createToolBar() {
  const toolBar = document.createElement("div");
  toolBar.classList.add("movie-toolbar-wrapper");

  const gridLayout = document.createElement("img");
  gridLayout.setAttribute("src", "../../public/grid-layout.svg");
  gridLayout.classList.add("grid-input");

  gridLayout.addEventListener("click", () => {
    console.log("Hola, me cambio a grid");
    moviesContainer.className = "movie-grid";

    Array.from(moviesContainer.children).forEach((card) => {
      card.className = "movie-card-grid";
    });
  });

  const listLayout = document.createElement("img");
  listLayout.setAttribute("src", "../../public/list-layout.svg");
  listLayout.classList.add("list-input");

  listLayout.addEventListener("click", () => {
    console.log("Hola, me cambio a List");
    moviesContainer.className = "movie-list";
    Array.from(moviesContainer.children).forEach((card) => {
      card.className = "movie-card-list";
    });
  });

  const selectLayout = document.createElement("select");
  selectLayout.classList.add("select-input");

  const selectOption = document.createElement("option");
  selectOption.textContent = "Test";

  const backToCards = document.createElement("img");
  backToCards.setAttribute("src", "../../public/left-arrow.svg");
  backToCards.classList.add("back-towards");

  backToCards.addEventListener("click", () => {
    console.log("Hola, vuelvo para atrás");
    classChanger(".movies-container", true);
    classChanger(".grid-input", true);
    classChanger(".list-input", true);
    classChanger(".select-input", true);
    classChanger(".back-to-cards", false);
    detailsContainer.innerHTML = "";
  });
  selectLayout.appendChild(selectOption);

  const leftGroup = document.createElement("div");
  leftGroup.classList.add("toolbar-left");

  const rightGroup = document.createElement("div");
  rightGroup.classList.add("toolbar-right");

  leftGroup.append(gridLayout, listLayout, backToCards);
  rightGroup.appendChild(selectLayout);

  toolBar.append(leftGroup, rightGroup);
  return toolBar;
}

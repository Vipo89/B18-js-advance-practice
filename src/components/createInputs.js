import { moviesContainer } from "../functions/renderMovies";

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

  selectLayout.appendChild(selectOption);

  const leftGroup = document.createElement("div");
  leftGroup.classList.add("toolbar-left");

  const rightGroup = document.createElement("div");
  rightGroup.classList.add("toolbar-right");

  leftGroup.append(gridLayout, listLayout);
  rightGroup.appendChild(selectLayout);

  toolBar.append(leftGroup, rightGroup);
  return toolBar;
}

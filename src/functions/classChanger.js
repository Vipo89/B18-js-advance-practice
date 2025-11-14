
//Function for change the class, of a hidden one or remove it
//So instead of doing an api request the user can go back
export function classChanger(classToChange, remove) {
    const element = document.querySelector(classToChange);

    if (!element) return; 

    if (!remove) {
        element.classList.add("hidden");   
    } else {
        element.classList.remove("hidden"); 
    }
}
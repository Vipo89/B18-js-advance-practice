export function classChanger(classToChange, remove) {
    const element = document.querySelector(classToChange);

    if (!element) return; 

    if (!remove) {
        element.classList.add("hidden");   
    } else {
        element.classList.remove("hidden"); 
    }
}
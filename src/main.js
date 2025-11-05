import { toolBar } from './components/createInputs';
import './scss/style.scss'

const anchorElement = document.querySelector("#app");

function startWeb(){

anchorElement.appendChild(toolBar)

}
startWeb();
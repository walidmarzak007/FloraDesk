import { loadPlants } from "./plants.js";

async function init() {
    const plants = await loadPlants();

    renderPlants(plants);
}

function renderPlants(plants) {
    const plantsContainer = document.getElementById("plants-container");

    plants.forEach(plant => {
        console.log("PLANT NAME:", plant.name);        
    });
}
init();

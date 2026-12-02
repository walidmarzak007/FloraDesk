import { loadPlants } from "./plants.js";

async function init() {
    const plants = await loadPlants();

    renderPlants(plants);
}

function renderPlants(plants) {
    const plantsContainer = document.getElementById("plants-container");

    plants.forEach(plant => {

        const plantCard = document.createElement("article");

        const plantName = document.createElement("p");

        plantName.textContent = plant.name;  
        
        plantCard.appendChild(plantName);
        plantsContainer.appendChild(plantCard);
        
    });
}
init();

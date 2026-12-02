import { loadPlants } from "./plants.js";

async function init() {
    const data = await loadPlants();

    renderPlants(data.plants);
}

function renderPlants(plants) {
    const plantsContainer = document.getElementById("plants-container");

    plants.forEach(plant => {

        const plantCard = document.createElement("article");

        const plantName = document.createElement("p");

        const scientificName = document.createElement("p")

        const plantPrice = document.createElement("p");

        const image = document.createElement("img");

        image.src = plant.image;
        image.alt = plant.name;
        image.className = "image"

        plantCard.appendChild(image)

        plantName.textContent = plant.name; 

        plantCard.appendChild(plantName);

        scientificName.textContent = plant.scientificName;

        plantCard.appendChild(scientificName);

        plantPrice.textContent = plant.price +" DH";

        plantCard.appendChild(plantPrice);

        const actions = document.createElement('div');
        plantCard.appendChild(actions);
        actions.className = "actions";


        const btnModifier = document.createElement('button');
        btnModifier.textContent = "modifier";
        actions.appendChild(btnModifier);
        btnModifier.className = "btnModifier"

        const btnSupprimer = document.createElement('button');
        btnSupprimer.textContent = "delete";
        actions.appendChild(btnSupprimer);
        btnSupprimer.className = "btnSupprimer"

        plantsContainer.appendChild(plantCard);

    });
}
init();

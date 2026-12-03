import { loadPlants } from "./plants.js";

let plants = [];

async function init() {

const data = await loadPlants();

plants = data.plants;

renderPlants(plants);
}

function renderPlants(plants) {
      const plantsContainer = document.getElementById("plants-container");

      plantsContainer.innerHTML = "";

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

const plantbtn = document.getElementById("add-plant-btn");
const plantdialog = document.getElementById("add-plant-dialog");

plantbtn.addEventListener("click", function(){
    plantdialog.showModal()

});

const cancelbtn = document.getElementById("cancel-plant-btn")

cancelbtn.addEventListener("click", function(){
    plantdialog.close()
});


const plantform = document.getElementById("add-plant-form")

plantform.addEventListener("submit", function(event){
    event.preventDefault();

const formData = new FormData(plantform);

const newPlant = {
    
    id: crypto.randomUUID(),
    name: formData.get("name"),
    scientificName: formData.get("scientificName"),
    category: formData.get("category"),
    exposition: formData.get("exposition"),
    watering: formData.get("watering"), 
    quantity: Number(formData.get("quantity")),
    price: Number(formData.get("price")),
    image: formData.get("image")
};

plants.push(newPlant);
renderPlants(plants);

plantdialog.close();
plantform.reset();

})
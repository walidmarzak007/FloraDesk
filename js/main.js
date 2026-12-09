import { loadPlants } from "./plants.js";
import { getCoordinates, getWeather } from "./weather.js";

let plants = [];

let editingPlantId = null;

async function init() {
try{

const data = await loadPlants();

plants = data.plants;

renderPlants();

}catch(error){

console.error(error);
}
}

function updateDashboard() {

const totalreferences = document.getElementById("total-references");
totalreferences.textContent = plants.length;

const totalQuantity = plants.reduce((total, plant) => {
return total + plant.quantity;
}, 0);

document.getElementById("total-quantity").textContent = totalQuantity;

const totalValue = plants.reduce((total, plant) => {
return total + (plant.quantity * plant.price);
}, 0);

document.getElementById("total-value").textContent = totalValue + " DH";
}

function applyFilters() {

const searchValue = searchInput.value.toLowerCase();

const selectedCategory = categoryFilter.value;

const selectedSort = sortSelect.value;

const filteredPlants = plants.filter(plant => {

const matchesSearch = plant.name.toLowerCase().includes(searchValue) || plant.scientificName.toLowerCase().includes(searchValue);

const matchesCategory = selectedCategory === "all" || plant.category === selectedCategory;

return matchesSearch && matchesCategory;

});

const sortedPlants = [...filteredPlants];

if (selectedSort === "name-asc") {
sortedPlants.sort((a, b) => a.name.localeCompare(b.name));
}

else if (selectedSort === "name-desc") {
sortedPlants.sort((a, b) => b.name.localeCompare(a.name));
}

else if (selectedSort === "price-asc") {
sortedPlants.sort((a, b) => a.price - b.price);
}

else if (selectedSort === "price-desc") {
sortedPlants.sort((a, b) => b.price - a.price);
}

else if (selectedSort === "quantity-asc") {
sortedPlants.sort((a, b) => a.quantity - b.quantity);
}


renderPlants(sortedPlants);
}

function renderPlants(plantList = plants) {

const plantsContainer = document.getElementById("plants-container");

plantsContainer.innerHTML = "";

updateDashboard();

if (plantList.length === 0) {

const message = document.createElement("p");

message.textContent = "Aucune plante trouvée.";

plantsContainer.appendChild(message);

}

plantList.forEach(plant => {

const plantCard = document.createElement("article");

const plantName = document.createElement("p");

const scientificName = document.createElement("p")

const plantPrice = document.createElement("p");

const stockBadge = document.createElement("p");

stockBadge.className = "stock-badge";

if (plant.quantity <= 5){

stockBadge.textContent = "stock critique";

plantCard.appendChild(stockBadge);

}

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

const plantQuantity = document.createElement("p");

plantQuantity.className = "plant-quantity";

plantQuantity.textContent = "Quantité en stock : " + plant.quantity;

plantCard.appendChild(plantQuantity);

const actions = document.createElement('div');
plantCard.appendChild(actions);

actions.className = "actions";


const btnModifier = document.createElement('button');
btnModifier.textContent = "modifier";

btnModifier.addEventListener("click", function() {
editingPlantId = plant.id;
document.getElementById("dialog-title").textContent = "Modifier la plante";

document.querySelector('#add-plant-form button[type="submit"]').textContent = "Enregistrer les modifications";

document.getElementById("plant-name").value = plant.name;

document.getElementById("scientific-name").value = plant.scientificName;

document.getElementById("plant-category").value = plant.category;

document.getElementById("plant-exposition").value = plant.exposition;

document.getElementById("plant-watering").value = plant.watering;

document.getElementById("plant-quantity").value = plant.quantity;

document.getElementById("plant-price").value = plant.price;

document.getElementById("plant-image").value = plant.image;

plantdialog.showModal();

});

actions.appendChild(btnModifier);
btnModifier.className = "btnModifier"

const btnSupprimer = document.createElement('button');
btnSupprimer.textContent = "delete";

btnSupprimer.addEventListener("click", function() {

const confirmation = confirm("Voulez-vous vraiment supprimer cette plante ?");

if (confirmation) {

plants = plants.filter(item => item.id !== plant.id);

renderPlants();
}

});

actions.appendChild(btnSupprimer);
btnSupprimer.className = "btnSupprimer"

plantsContainer.appendChild(plantCard);

});
}
init();

const searchInput = document.getElementById("plant-search");

const categoryFilter = document.getElementById("category-filter");

const sortSelect = document.getElementById("sort-plants");

const cityInput = document.getElementById("city-input");

const weatherButton = document.getElementById("search-weather");

weatherButton.addEventListener("click", async function() {

const city = cityInput.value.trim();

const weatherResults = document.getElementById("weather-results");

const weatherLoading = document.getElementById("weather-loading");

const weatherError = document.getElementById("weather-error");

if (!city) {

weatherError.textContent = "Veuillez saisir une ville";
weatherError.hidden = false;

return;
}

weatherLoading.hidden = false;
weatherError.hidden = true;
weatherResults.innerHTML = "";

try {

const cityData = await getCoordinates(city);

const weatherData = await getWeather(
cityData.latitude,
cityData.longitude
);

weatherLoading.hidden = true;

const temperature = document.createElement("p");
temperature.className = "weather-temperature";

temperature.textContent = `Température à ${cityData.name} :
${weatherData.current.temperature_2m} °C`;

weatherResults.appendChild(temperature);

const wind = document.createElement("p");
wind.className = "weather-detail";

wind.textContent = `Vitesse du vent : 
${weatherData.current.wind_speed_10m} km/h`;

weatherResults.appendChild(wind);

const precipitation = document.createElement("p");
precipitation.className = "weather-detail";

precipitation.textContent = `Précipitations :
${weatherData.current.precipitation} mm`;

weatherResults.appendChild(precipitation);

const advice = document.createElement("p");
advice.className = "weather-advice";

const currentTemp = weatherData.current.temperature_2m;

if (currentTemp >= 25) {
advice.textContent = "Forte chaleur : arrosez les plantes et protégez-les du soleil.";
}

else if (weatherData.current.precipitation > 0) {
advice.textContent = "Précipitations détectées : vérifiez l'humidité du sol avant d'arroser.";
}

else {
advice.textContent = "Conditions modérées : surveillez régulièrement vos plantes.";
}

weatherResults.appendChild(advice);
}

catch (error) {

weatherLoading.hidden = true;

weatherError.textContent = error.message;

weatherError.hidden = false;
}

});

sortSelect.addEventListener("change", function() {

applyFilters();
});

categoryFilter.addEventListener("change", function(){

applyFilters();

});

searchInput.addEventListener("input", function() {
applyFilters();
});

const plantbtn = document.getElementById("add-plant-btn");
const plantdialog = document.getElementById("add-plant-dialog");

plantbtn.addEventListener("click", function(){

editingPlantId = null;

document.getElementById("add-plant-form").reset();

document.getElementById("dialog-title").textContent = "Ajouter une nouvelle plante";

document.querySelector('#add-plant-form button[type="submit"]').textContent = "Ajouter la plante";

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

if (editingPlantId) {

const plantIndex = plants.findIndex(plant => plant.id === editingPlantId);

newPlant.id = editingPlantId;

plants[plantIndex] = newPlant;
} 
else {
plants.push(newPlant);
}

editingPlantId = null;

renderPlants();
plantdialog.close();
plantform.reset();
})


















































































function  countPLantsBycategory (plants, category){
    plants.forEach(plant =>{
if (plant.category === category) 

    }}
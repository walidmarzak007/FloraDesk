import { loadPlants } from "./plants.js";

async function init() {
    const plants = await loadPlants();

    console.log(plants);
}init();
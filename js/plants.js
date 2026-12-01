export async function loadPlants(){
    const response = await fetch("data/plants.json");
    const plants = await response.json();
    
    return plants;
}
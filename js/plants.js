export async function loadPlants(){
    try{
        const response = await fetch("data/plants.json");

    if (!response.ok) {
        throw new Error("Failed to load plants");
    }

    const data = await response.json();

    return data;
    } catch (error) {
        console.error(error)
        throw error;
    }
}
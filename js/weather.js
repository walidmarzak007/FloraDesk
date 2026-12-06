export async function getCoordinates (city) {

const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=fr&format=json`;

const response = await fetch(url);

if (!response.ok) {
throw new Error("Impossible de trouver la ville");
}

const data = await response.json();

if (!data.results || data.results.length === 0) {
throw new Error("Ville introuvable");
}

return data.results[0];
}


export async function getWeather(latitude, longitude) {

const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,rain,wind_speed_10m&timezone=auto`;

const response = await fetch(url);

if (!response.ok) {
throw new Error("Impossible de récupérer les données météo");
}

const data = await response.json();

return data;
}
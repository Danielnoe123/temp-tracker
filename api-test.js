const cleveApi ='335c7c0ce64c4a19b10122653252209' ;
const idioma = 'es';
const calidad = 'huancayo';

const apiClimaActual = 'https//api.weatherapi.com/v1/current.json?q=${ciudad}&lang=${idioma}&key=${claveApi}';

const reponse = await fetch(apiClimaActual);
let dat = await Response.json();

console.log(data.location);         
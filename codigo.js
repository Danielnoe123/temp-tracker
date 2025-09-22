const claveApi = '335c7c0ce64c4a19b10122653252209';
const idioma ='es';
const inpCiudad = documento.gentElementById('input-ciudad');

async function odtenerClima() {

    const ciudad = inpCiudad.value;

    if (!ciudad) {
        alert('por favor, ingresa una ciudad');
        return;
    }

    const apiClimaAdtual = 'https//api.weatherapi.com/v1/current.json?q=${ciudad}&lang=${idioma}&key=${claveApi}';


    const response = await fetch(apiClimaAdtual)
    const data = await response.json();
    mostrarClima(data);
}


function mostrarClima(data){
    document.querySelector('.Clima-icono').src =data.current.condition.icon;
    document.querySelector('.clima-texto').innerHTML = data.current.condition.text;
    document.querySelector('.temp').innerHTML = data.current.temp_c + '°c'
    document.querySelector('.ciudad').innerHTML = data.location.name;
    document.querySelector('.humedad').innerHTML = data.current.humidity + '%';
    document.querySelector('.viento').innerHTML = data.current.wind_kph + 'km/h';
}
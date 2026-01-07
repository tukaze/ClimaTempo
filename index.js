const container = document.querySelector('.container');
const searchButton = document.querySelector('.caixa-busca button');
const weatherBox = document.querySelector('.caixa-tempo');
const weatherDetails = document.querySelector('.detalhe-tempo');
const error404 = document.querySelector('.nao-encontrado');

searchButton.addEventListener('click', () => {
    const APIKey = "c81ebc9b966db1fcdb6233102a7cfaa2";
    const city = document.querySelector('#cidade').value.trim();

    if (!city) return;

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}&units=metric&lang=pt_br`)
        .then(response => response.json())
        .then(json => {

            if (json.cod === "404") {
                container.style.height = '400px';

                weatherBox.style.display = 'none';
                weatherDetails.style.display = 'none';

                error404.style.display = 'block';
                error404.classList.add('fadeIn');
                return;
            }

            error404.style.display = 'none';
            error404.classList.remove('fadeIn');

            const image = document.querySelector('.caixa-tempo img');
            const temperature = document.querySelector('.temperatura');
            const description = document.querySelector('.descricao');
            const humidity = document.querySelector('.umidade span');
            const wind = document.querySelector('.vento span');

            temperature.innerHTML = `${parseInt(json.main.temp)}<span>°C</span>`;
            description.innerHTML = json.weather[0].description;
            humidity.innerHTML = `${json.main.humidity}%`;
            wind.innerHTML = `${parseInt(json.wind.speed)} km/h`;

            image.src = "https://openweathermap.org/img/wn/" + json.weather[0].icon + "@2x.png";

            weatherBox.style.display = 'block';
            weatherDetails.style.display = 'flex';

            weatherBox.classList.add('fadeIn');
            weatherDetails.classList.add('fadeIn');

            container.style.height = '590px';
        });
});

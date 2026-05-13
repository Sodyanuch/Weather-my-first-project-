// Ключ для доступа к API OpenWeatherMap
const APIKey = 'cf476284e14eab5bf3655f9635c62c64';

// Город 
const city = 'Бобруйск';

// Основаня функция для получения данных о погоде
function fetchWeather(city){
    // Формируем URL запрос с параметрами:
    // q=${city} - город
    // appid=${APIKey} - ключ
    // units=metric - единицы измерения (цельсии)
    // lang=ru - язык ответа
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}&units=metric&lang=ru`;

    // Отправляем запрос к API
    fetch(url).then((response) => response.json()) // Преобразуем в JSON формат
    .then((json) => {
        // Выводим полный ответ от API в консоль
        console.log(json);
        console.log(`Описание погоды: ${json.weather[0].description}`)
        // Вывести температуру воздуха, как ощущается, влажность в процентах
        // скорость ветра(в м/с перевести), давление
        console.log(`Температура воздуха: ${json.main.temp} °C, ощущается на ${json.main.feels_like} °C`)
        console.log(`Влажность воздуха: ${json.main.humidity} %`)
        console.log(`Скорость ветра:${Math.round(json.wind.speed / 3.6 * 10) / 10 } м/c `)
        console.log(`Давление: ${Math.round(json.main.pressure / 1.333333 * 10) /10 } мм рт. ст.`)
    })
}

fetchWeather(city);

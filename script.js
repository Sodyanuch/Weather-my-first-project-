// Получаем элементы DOM по классу и сохраняем в константы
const container = document.querySelector('.container');
const search = document.querySelector('.search-box button'); // Кнопка поиска
const searchInput = document.querySelector('.search-box input') //Поле ввода города
const weatherBox = document.querySelector('.weather-box'); // блок с основной информацией о погоде
const weatherDetails = document.querySelector('.weather-details'); // Делати погоды
const error = document.querySelector('.not-found'); // Блок для отображения ошибки
const notFoundText = document.querySelector('.not-found p'); //Текст внутри блока ошибки
const body = document.querySelector('body'); // Элемент body для фона

// API ключ
const APIKey = 'cf476284e14eab5bf3655f9635c62c64';

// Добавляем обработчик события клика на кнопку поиск
search.addEventListener('click', () => {
    // Получаем значение из поля ввода, обрезая пробелы по краям
    const city = searchInput.value.trim();
    // Если поле пустое - выходим из функции
    if(city === '') return;
    // вызываем функцию получения данных о погоде
    fetchWeather(city);
});

// Добаляем обработчик события нажатия клавиши в поле ввода
searchInput.addEventListener('keydown', (event) => {
     // Проверяем , была ли нажата клавиша Enter
     if (event.key === 'Enter'){
        // Получаем значение из поля ввода
        const city = searchInput.value.trim();
        // Убираем фокус с поля ввода(скрываем клавиатуру на мобильных)
        searchInput.blur();
        if(city === '') return;
        // вызываем функцию получения данных о погоде
        fetchWeather(city);

     }
})

// Функция для получения данных о погоде с API
function fetchWeather(city){
    //Формируем URL
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}&units=metric&lang=ru`;
    //Отправляем запрос на сервер
    fetch(url).then((response) => response.json())
    .then((json) => handleWeatherResponse(json, city))
    .catch((error) => console.error('Ошибка при загрузке погоды', error));

}

// Функция обрабоки ответа от API
function handleWeatherResponse(json, city){
    //Проверяем код ответа - если 404 город не найден
    if (json.cod === '404'){
        //Показываем сообщение об ошибке
        showError(city);
    } else {
        //ИНаче отображаем данные о погоде
        showWeather(json);
    }
}

//  ФУнкция отображения ошибки 'город не найден'
function showError(city){
    //Устанавливаем высоту контейнера для блока ошибки
    container.style.height = '450px';
    //Скрываем блок с погодой
    weatherBox.style.display = 'none';
    //Скрываем блок с детялями погоды
    weatherDetails.style.display = 'none';
    // Добавляем класс с анимацией появления
    error.classList.add('fadeIn');
    //Покахываем блок ошибки
    error.style.display = 'block';
    // Устанавливаем полную непрозрачность
    error.style.opacity = '1';
    // Устанавливаем нормальный масштаб
    error.style.scale = '1';
    // Устанвливаем текст ошибки с названием города
    notFoundText.textContent = `❌❌УПС! Город ${city} не найден!❌📛`

}

// Функция отображения данных о погоде
function showWeather(json){
    // Скрываем блок ошибки
    error.style.display = 'none';
    // Убираем класс анимации
    error.classList.remove('fadeIn')

    // Получаем элементы для отображения данных о погоде
    const image = document.querySelector('.weather img'); // Иконка погоды
    const temperature = document.querySelector('.weather-box .temperature'); //Температура
    const description = document.querySelector('.weather-box .description'); //ОПисание
    const humidity = document.querySelector('.weather-details .humidity span'); //Влажность
    const wind = document.querySelector('.weather-details .wind span'); //Скорость ветра

    // Устанавливаем изображение и фон в зависимости от типа погоды
    setWeatherImageAndBackgroud(json.weather[0].main);
    // Устанавливаем температуру(округляем до целого числа) с символом градуса Цельсия
    temperature.innerHTML = `${parseInt(json.main.temp)}<span>℃</span>`;
    // Устанавливаем описание погоды на русском языке
    description.innerHTML = `${json.weather[0].description}`;
    // Устанавливаем влажность в %
    humidity.innerHTML = `${json.main.humidity}%`;
    // Устнаваливаем скорость ветра (округляем до целого)
    wind.innerHTML = `${parseInt(json.wind.speed)} м/с`;

    // ПОказываем блок с погодой
    weatherBox.style.display = '';
    // Показываем блок с деталями погоды
    weatherDetails.style.display = '';
    // Добавляем а6нимацию появления для блоков  с погодой
    weatherBox.classList.add('fadeIn');
    weatherDetails.classList.add('fadeIn');
    // Увеличиваем высоту контейнера для отображения всех информации
    container.style.height = '780px';
}

// ФУнкция установки изображения и фона в зависимости от погоды
function setWeatherImageAndBackgroud(weatherCondition){
    const image = document.querySelector('.weather-box img');

    // Выбираем изображение и градиент фонта в зависимости от типа погоды
    switch (weatherCondition) {
        case 'Clear'://Ясно
            image.src = 'images/clear.png';
            // Добавляем градиент солнечного вайба
            body.style.backgroundImage =  'linear-gradient(to right bottom, #fff300, #ffd900, #ffbf00, #ffa600, #ff8c00, #ff7c00, #ff6b00, #fe5800, #fd4b00, #fc3c00, #fa2900, #f90000)';
            
            break;
            
        case 'Rain': //Дождь
            image.src = 'images/rain.png';
            //Градиент дождливого вайба
            body.style.backgroundImage ='linear-gradient(to right bottom, #0c7af8, #0092ff, #00a7ff, #00baff, #00ccff, #0dcdf2, #2acde4, #42ccd6, #53bcbd, #5eaba6, #649b92, #678b81)';
            break;
        case 'Snow': //Снег
            image.src = 'images/snow.png';
            // Градиент зимнего вайба
            body.style.backgroundImage ='linear-gradient(to right bottom, #ffffff, #f1faff, #d0faff, #a3fcff, #77feff, #77feff, #76ffff, #76ffff, #9dffff, #beffff, #dbffff, #f5feff)';
            break;
        case 'Clouds': // Облачно
            image.src = 'images/clouds.png';
            //серый градиент для облачного вайба
            body.style.backgroundImage ='linear-gradient(to right bottom, #8c8c8c, #9d9d9d, #aeaeae, #c0c0c0, #d2d2d2, #c4c4c4, #b7b7b7, #aaaaaa, #7c7c7c, #525252, #2b2b2b, #000000)';
        default: //Другие погодные условия
            image.src = ''; //Оставляем пустую строку

    }
}

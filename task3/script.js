const snowContainer = document.querySelector('.snow-container');

// самые маленькие снежинки
for (let i = 0; i < 200; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake-tiny';
    flake.style.width = (1 + Math.random() * 1) + 'px';
    flake.style.height = flake.style.width;
    flake.style.left = Math.random() * 100 + '%';
    flake.style.opacity = 0.2 + Math.random() * 0.3;
    flake.style.animationDuration = (6 + Math.random() * 8) + 's';
    flake.style.setProperty('--drift', (Math.random() * 1.5 - 0.75).toFixed(2));
    flake.style.setProperty('--rotation', (Math.random() * 360) + 'deg');
    flake.style.animationDelay = Math.random() * 5 + 's';
    snowContainer.appendChild(flake);
}

// маленькие снежинки
for (let i = 0; i < 150; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake-small';
    flake.style.width = (2 + Math.random() * 2) + 'px';
    flake.style.height = flake.style.width;
    flake.style.left = Math.random() * 100 + '%';
    flake.style.opacity = 0.3 + Math.random() * 0.4;
    flake.style.animationDuration = (8 + Math.random() * 10) + 's';
    flake.style.setProperty('--drift', (Math.random() * 2 - 1).toFixed(2));
    flake.style.setProperty('--rotation', (Math.random() * 360) + 'deg');
    flake.style.animationDelay = Math.random() * 5 + 's';
    snowContainer.appendChild(flake);
}

// средние снежинки
for (let i = 0; i < 100; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake-medium';
    flake.style.left = Math.random() * 100 + '%';
    flake.style.opacity = 0.4 + Math.random() * 0.4;
    flake.style.animationDuration = (10 + Math.random() * 12) + 's';
    flake.style.setProperty('--drift', (Math.random() * 2 - 1).toFixed(2));
    flake.style.setProperty('--rotation', (Math.random() * 360) + 'deg');
    flake.style.animationDelay = Math.random() * 5 + 's';
    snowContainer.appendChild(flake);
}

// большие снежинки
for (let i = 0; i < 70; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake-large';
    flake.style.left = Math.random() * 100 + '%';
    flake.style.opacity = 0.5 + Math.random() * 0.3;
    flake.style.animationDuration = (12 + Math.random() * 15) + 's';
    flake.style.setProperty('--drift', (Math.random() * 2.5 - 1.25).toFixed(2));
    flake.style.setProperty('--rotation', (Math.random() * 360) + 'deg');
    flake.style.animationDelay = Math.random() * 5 + 's';
    snowContainer.appendChild(flake);
}

// огромные снежинки
for (let i = 0; i < 40; i++) {
    const flake = document.createElement('div');
    flake.className = 'snowflake-huge';
    flake.style.left = Math.random() * 100 + '%';
    flake.style.opacity = 0.6 + Math.random() * 0.2;
    flake.style.animationDuration = (15 + Math.random() * 20) + 's';
    flake.style.setProperty('--drift', (Math.random() * 3 - 1.5).toFixed(2));
    flake.style.setProperty('--rotation', (Math.random() * 360) + 'deg');
    flake.style.animationDelay = Math.random() * 10 + 's';
    snowContainer.appendChild(flake);
}

// ледяные кристаллы
for (let i = 0; i < 60; i++) {
    const crystal = document.createElement('div');
    crystal.className = 'ice-crystal';
    crystal.style.left = Math.random() * 100 + '%';
    crystal.style.animationDelay = Math.random() * 2 + 's';
    crystal.style.animationDuration = (1.5 + Math.random() * 1) + 's';
    snowContainer.appendChild(crystal);
}

// мерцание звезд
for (let i = 0; i < 150; i++) {
    const star = document.createElement('div');
    star.className = 'twinkle';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    star.style.animationDelay = Math.random() * 3 + 's';
    star.style.animationDuration = (2 + Math.random() * 4) + 's';
    star.style.width = (1 + Math.random() * 2) + 'px';
    star.style.height = star.style.width;
    snowContainer.appendChild(star);
}

// эффект морозного дыхания
for (let i = 0; i < 80; i++) {
    const breath = document.createElement('div');
    breath.className = 'cold-breath';
    breath.style.left = Math.random() * 100 + '%';
    breath.style.animationDelay = Math.random() * 3 + 's';
    breath.style.animationDuration = (2.5 + Math.random() * 1.5) + 's';
    breath.style.opacity = 0.2 + Math.random() * 0.2;
    snowContainer.appendChild(breath);
}





//ПРОГРАММИРУЕМ ЛОГИКУ СВЕТОФОРА
//создаем констранту и таргетируем её по селектору ай ди светофора трайфиклайт
const traffic_light = document.querySelector('#trafficLight');
const traffic_light2 = document.querySelector('#trafficLight2');
const traffic_light3 = document.querySelector('#trafficLight3');

//переключение с зеленого на строго желтый
function makeGreen() {
    traffic_light.style.background = ('green');
    //traffic_light.removeEventListener('click', makeGreen); // код отключен из-за конфликта обработчика
    traffic_light3.style.background = ('black');
    traffic_light2.style.background = ('black');
    //traffic_light2.addEventListener('click', makeYellow);  // код отключен из-за конфликта обработчика
}

//переключение с желтого на строго красный
function makeYellow() {
    traffic_light2.style.background = ('yellow');
    //traffic_light2.removeEventListener('click', makeYellow);  // код отключен из-за конфликта обработчика
    traffic_light.style.background = ('black');
    traffic_light3.style.background = ('black');
    //traffic_light3.addEventListener('click', makeRed);  // код отключен из-за конфликта обработчика

}


//переключение с красного на зеленый
function makeRed() {
    traffic_light3.style.background = ('red');   
    //traffic_light3.removeEventListener('click', makeRed);  // код отключен из-за конфликта обработчика
    traffic_light.style.background = ('black');
    traffic_light2.style.background = ('black');
    //traffic_light.addEventListener('click', makeGreen);  // код отключен из-за конфликта обработчика
}


//собираем функцию из 3 функций
function makeUp() {

    traffic_light.removeEventListener('click', makeUp);  // эти 3 строчки нужны для того чтобы не копить клики и откатить их
    traffic_light2.removeEventListener('click', makeUp);
    traffic_light3.removeEventListener('click', makeUp);

    const isGreenOn = traffic_light.style.background.includes('green');  // это проверки состояний. Возвращает TRUE если цветной круг, FALSE если черный
    const isYellowOn = traffic_light2.style.background.includes('yellow');
    const isRedOn = traffic_light3.style.background.includes('red');

    if (!isGreenOn && !isYellowOn && !isRedOn) {  // Логическое выражение - ЕСЛИ ВСЕ СВЕТОФОРЫ НЕ ГОРЯТ
        // Начинаем с зеленого
            makeGreen();  // по порядку запускаются функции выше, сперва зеленая, потом желтая, потом красная. Начинается всё с состояния когда все круги черные, а после того как первый круг становится зеленым, проверяем TRUE и выводим желтый
    }   else if (isGreenOn) {
            makeYellow();
    }   else if (isYellowOn) {
            makeRed();
    }   else if (isRedOn) {
            makeGreen();
    }

    traffic_light.addEventListener('click', makeUp);   // здесь мы внутри функции прокликиваем все 3 наши кнопки по таргетам
    traffic_light2.addEventListener('click',makeUp);
    traffic_light3.addEventListener('click',makeUp);
}


window.addEventListener('DOMContentLoaded', makeUp);  // с помощью этого ивента мы запускаем общую функцию и регулируем дорожное движение =)

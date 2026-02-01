const body = document.querySelector('body');

// Цветы на фоне
const flowerColors = [
    'rgba(255, 182, 193, 0.15)', // нежно-розовый
    'rgba(221, 160, 221, 0.15)', // лавандовый
    'rgba(173, 216, 230, 0.15)', // голубой
    'rgba(144, 238, 144, 0.15)'  // светло-зелёный
];

for (let i = 0; i < 30; i++) {
    const flower = document.createElement('div');
    flower.className = 'flower';
    
    // Случайный цветок (круг с градиентом)
    const size = 30 + Math.random() * 40;
    flower.style.width = size + 'px';
    flower.style.height = size + 'px';
    flower.style.borderRadius = '50%';
    flower.style.background = `radial-gradient(circle, ${flowerColors[Math.floor(Math.random() * flowerColors.length)]} 0%, transparent 70%)`;
    
    // Позиция
    flower.style.left = Math.random() * 100 + '%';
    flower.style.top = Math.random() * 100 + '%';
    
    // Анимация
    flower.style.animationDelay = Math.random() * 5 + 's';
    flower.style.animationDuration = (10 + Math.random() * 10) + 's';
    
    body.appendChild(flower);
}

// Создаём лепестки
for (let i = 0; i < 80; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDelay = Math.random() * 5 + 's';
    petal.style.animationDuration = (6 + Math.random() * 6) + 's';
    petal.style.setProperty('--drift', (Math.random() * 2 - 1).toFixed(2));
    petal.style.setProperty('--rotation', (Math.random() * 360) + 'deg');
    body.appendChild(petal);
}

// Создаём бабочек
for (let i = 0; i < 20; i++) {
    const butterfly = document.createElement('div');
    butterfly.className = 'butterfly';
    butterfly.style.left = Math.random() * 100 + '%';
    butterfly.style.top = Math.random() * 100 + '%';
    butterfly.style.animationDelay = Math.random() * 10 + 's';
    butterfly.style.animationDuration = (15 + Math.random() * 15) + 's';
    butterfly.style.width = (10 + Math.random() * 10) + 'px';
    butterfly.style.height = butterfly.style.width;
    body.appendChild(butterfly);
}

// Просто для примера - вывод в консоль
console.log('%c🌸 Весенний киберпанк активирован! 🌸', 'color: #ffb6c1; font-size: 20px; font-weight: bold;');
console.log('%cПоздравляю! Ты нашёл секретное сообщение в консоли!', 'color: #add8e6; font-size: 16px;');
console.log('%c🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸🌸', 'color: #dda0dd;');
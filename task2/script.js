//не хочу плодить переменные =)
//алерт для первой строки про консоль
document.querySelector('#consoleLog').addEventListener('click', (event) => {
    alert('метод для вывода сообщения в веб консоль=)')
});
//консоль для второй строки про консоль
document.querySelector('code').addEventListener('click', (event) => {
    console.log('текст выведенный в в консоль через console.log')
});

//алерт для первой строки про алерт
document.querySelector('#alert').addEventListener('click', (event) => {
    alert('Это метод для отладки и тестирования кода под названием ALERT')
});

//алерт 3 раза - конкретный такой алерт через цикл =)
document.querySelector('#alert2').addEventListener('click', (event) => {
    for(let a = 0; a < 3; a++) {
        alert('Это метод для отладки и тестирования кода под названием ALERT')  
    }
});

//промпт для первой строки
//в этот раз пойдем через константу
const example_prompt = document.querySelector('#prompt');
example_prompt.addEventListener('click', (event) => {
    prompt('Prompt() - метод для получения данных. Нельзя сюда вводить сильно персональные данные')
});


//промпт для второй строки
//выведем его в консоль и сохраним в переменную + проверим тип этой переменной
let example_prompt2 = document.querySelector('#prompt2')
if (example_prompt2) {
example_prompt2.addEventListener('click', (e) => {
    let user_prompt = prompt('Напишите, пожалуйста, сюда что нибудь хорошее');
    alert('Спасибо!');
    console.log(user_prompt);
});
}

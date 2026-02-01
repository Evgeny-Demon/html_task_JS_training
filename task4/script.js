let save_tag_a = document.querySelector('a').textContent; //прячем данные перед заменой


document.querySelector('a').addEventListener('click',(event) => {
   let user_input = prompt('ввод');
   document.querySelector('a').textContent = user_input;
});


document.querySelector('a').addEventListener('contextmenu',function (event) {
    event.preventDefault();  //не даем браузеру мешать нам
    document.querySelector('a').textContent = save_tag_a;  //подстановка старого текста
    console.log('Мы засекли нажатие правой кнопки мыши!')
});

 
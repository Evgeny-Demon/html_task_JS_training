const input = document.querySelector('input');

input.addEventListener('input', (event) => {
    document.querySelector('#duplicateField').textContent = event.target.value;
});


const but = document.querySelector('button');

but.addEventListener('click', function(event) {
    event.preventDefault();
    console.log(input.value);
    input.value = '';
    document.querySelector('#duplicateField').textContent = '';
})

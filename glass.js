var inc = document.querySelector('#inc');
var dec = document.querySelector('#dec');
var h2 = document.querySelector('#value');

var a = 0;

inc.addEventListener('click', () => h2.innerHTML = ++a);
dec.addEventListener('click', () => h2.innerHTML = --a);

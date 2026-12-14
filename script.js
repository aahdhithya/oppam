let splash = document.querySelector('.splash');
let getStarted = document.querySelector('.get-started');
setTimeout(function () {


    splash.classList.remove('active');
    getStarted.classList.add('active');
}, 2000);

let selectLanguage=document.querySelector('.select-language');
let startButton=document.querySelector('.get-started button');

startButton.addEventListener('click',function(){
    getStarted.classList.remove('active');
    selectLanguage.classList.add('active');
});
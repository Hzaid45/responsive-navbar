let menuBtn = document.querySelector('#menubtn');
let navlinks = document.querySelector('#navlinks');

menuBtn.addEventListener('click', ()=>{
    navlinks.classList.toggle('show');
})
const menuToggle = document.querySelector('.menuToggle');
const naviation = document.querySelector('.navigation');
menuToggle.onclick = function (){
    naviation.classList.toggle('open')
}
const list = document.querySelectorAll('.list');
function activarLink(){
    list.forEach((item)=>
    item.classList.remove('active'))
    this.classList.add('active')
}
list.forEach((item)=>
    item.addEventListener('click',activarLink)
)
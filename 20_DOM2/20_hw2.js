const count = document.querySelector('#count');
const add = document.querySelector('#add');
const sub = document.querySelector('#sub');
const reset = document.getElementById('reset');

let changeCount = Number(count.textContent);

add.addEventListener('click',()=>{
    count.textContent=++changeCount
})

sub.addEventListener('click',()=>{
    count.textContent=--changeCount
})

reset.addEventListener('click',()=>{
    count.textContent=0
    changeCount=0;
})
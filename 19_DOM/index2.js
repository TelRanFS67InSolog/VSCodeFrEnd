const div1 = document.getElementById("div1");
const button1 = document.querySelector("#button1");
// id # class . tag
const h1 = document.querySelector("h1");
console.log(h1.textContent);

// const h2 = document.querySelector("h2");
const catalog = document.querySelector("#catalog");
const cat_li = document.querySelector("#catalog li");
console.log(cat_li.textContent);

const cat_li_all = document.querySelectorAll("#catalog li");
for(const item of cat_li_all){
    console.log(item.textContent);
}
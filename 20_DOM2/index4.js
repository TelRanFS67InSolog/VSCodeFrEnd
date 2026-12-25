const list = document.querySelector("#items")
const addBtn = document.querySelector("#add-button")
const removeBtn = document.querySelector("#remove")
function addItem(title) {
    const item = document.createElement("li")
    item.textContent =title
    list.append(item)
}


// addItem("item 1")
// addItem("item 2")
// addItem("no items")
addBtn.addEventListener("click", ()=>addItem("items"))






removeBtn.addEventListener("click", ()=>{
    const first = list.firstElementChild;//firstChild
    if(first!==null)
        first.remove();
})

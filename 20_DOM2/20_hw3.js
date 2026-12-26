const item = document.getElementById('item');
const add_btn = document.getElementById('add_btn');
const remove_btn = document.getElementById('remove_btn');
const clear_btn = document.getElementById('clear_btn');
const count = (document.getElementById('count'));
const message = document.getElementById('message');
const lst = document.getElementById('lst');
let changeCount = Number(count.textContent);

function addItem(){

    message.textContent='';
    let itValue= item.value.trim();
    if(!itValue){
        message.textContent='Enter an item name';
        return false;
    }
    const li = document.createElement('li');
    
    const spanItem = document.createElement('span'); 
    spanItem.textContent=itValue;

    const removeItemBtn = document.createElement('button');
    removeItemBtn.textContent='Remove';
    
    removeItemBtn.addEventListener('click', ()=>{
        removeItemBtn.parentElement?.remove();
        updateCount();
    })
    li.append(spanItem, removeItemBtn);
    lst.appendChild(li);

    item.value='';
    updateCount();

}

function removeFirstelem(){
 
    // message.textContent='';
    if(!lst.firstElementChild){
        message.textContent='The list is empty.';
        return false;
    }
    lst.firstElementChild.remove();
    updateCount();

}

function clearList(){

    message.textContent=''
    lst.replaceChildren();
    updateCount();

}

function updateCount(){
    count.textContent=lst.children.length;
}

add_btn.addEventListener('click', addItem); 
remove_btn.addEventListener('click',removeFirstelem);
clear_btn.addEventListener('click',clearList);

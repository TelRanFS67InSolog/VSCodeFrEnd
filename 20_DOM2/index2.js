const message = document.querySelector('#message');
const button = document.querySelector('#change-button');


function changeMessage() {
    message.textContent = "The button was clicked!";
}


button.addEventListener('click', changeMessage);

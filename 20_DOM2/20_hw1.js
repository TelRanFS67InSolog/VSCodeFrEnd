// --- 1 ---

const namee = document.getElementById('namee');
const btn = document.getElementById('btn-show');
const result = document.querySelector("#result");

function showName(){
        result.textContent=namee.value.trim() || "Enter your name";
    }

btn.addEventListener('click', showName);
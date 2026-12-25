const msg = document.getElementById('message');
const message = document.querySelector('#message');
const div = document.querySelector("div")
const output = document.getElementById('output');


const text_sample = `Same message: ${msg === message}`;
div.textContent = text_sample;
// msg.textContent = "OOOOO";
// const text_sample2 = `Text: ${message.textContent}`;
// div.textContent = text_sample2;
const catalog = document.querySelector('#catalog');
const catalogItems = document
    .querySelectorAll('#catalog .item');
const lines = []
for (const item of catalogItems) {
    lines.push(item.textContent);
}
// output.textContent = lines.join('\n');
// #output {white-space: pre-wrap;}
// catalog.textContent ="ooups";
output.textContent = "<strong>Saved</strong>";
output.innerHTML = "<strong>Saved</strong>";
output.innerHTML ="<div>I1</div><div>I2</div><div>I2</div>"

const field = document
    .querySelector("#field");
const button = document.querySelector("#show");
const message = document.querySelector("#message");
const message2 = document.querySelector("#message2");


field.addEventListener("input", () => {
    message2.textContent = `Current input: ${field.value}`;
})
button.addEventListener("click", () => {
    const temp = field.value.trim();
    message.textContent = temp === "" ? "Enter value" : `Field ${temp}`;
})

// number string boolean undefined null ----bigint symbol

let name = "Sveta"

console.log(name.toUpperCase());

let price = 123.66;
console.log(price.toFixed());
console.log(typeof price.toFixed());

const arr1 = ["12", "5", "abc", 12, "7.5"];
let arr2 = arr1.slice()
console.log(arr2)

let arr3 = [...arr2]
console.log(arr3);
let arr4 = [1, 5, 3, 12, 145]
console.log(Math.max(...arr4))
console.log(Math.max(arr4))

let users = [
    {name: "John", age: 25},
    {name: "Bob", age: 35}
]

let copy = [...users];
console.log(copy)
copy[0].name="Oleg";
console.log(users);

let deepCopy =structuredClone(copy);
copy[0].name='Oleg'
console.log(copy);
console.log(deepCopy);

let copyOld = JSON.parse(JSON.stringify(deepCopy));
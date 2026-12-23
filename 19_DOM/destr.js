let arr = [10, 20, 30, 40, 50]
let a = arr[0]
let b = arr[1]
console.log(a)
console.log(b)

let [a1, b1, c1, d1] = arr
console.log(a1)
console.log(b1)
console.log(c1)
console.log(d1)

let [a2, , c2] = arr
console.log(a2)

console.log(c2)
//rest
let [a3, b3,...rest] = arr
console.log(a3)
console.log(b3)
console.log(rest)

let person ={
    firstName: "John",
    lastName: "Doe",
    age: 30,
}
// let {firstName, lastName} = person
// console.log({firstName: firstName, lastName: lastName})
console.log(...arr)
console.log(arr)
let copy = [...arr]
let [f1, ,...f2] = copy
console.log(f1)
console.log(f2)
/*
spread используется когда данные идут из структуры наружу
rest используется когда данные которые остались собираются в переменную
 */

let {firstName, ...l2}= person
console.log(firstName)
console.log(l2)
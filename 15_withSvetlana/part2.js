//foreach

let arr1 = [1, 5, 6, 3, 1, 5];
arr1.forEach(function (item, index) {
    console.log(item + " " + index);
})

//map
let arr2 = arr1.map(function (item) {
    return item * 2;
})
console.log(arr2);
console.log(arr1);

arr3 = ['masha', 'sasha', 'glasha']
let upperName = arr3.map(function (item) {
    return item.toUpperCase();
})
console.log(upperName);

//reduce
let res = arr1.reduce(function (accumulator, item) {
    return accumulator + item;
}, 0)
console.log(res1)

let words = ["JavaScript", "is", "interesting"]
let sentence = words.reduce(function (accumulator, item) {
    return accumulator + " " + item;
})
console.log(sentence);

let statistic = arr1.reduce(function (res, item) {
    if (item % 2 === 0) {
        res.even++
        res.evenSum += item
    }
    else {
        res.odd++
        res.oddSum += item
    }
    res.sum += item;
    return res;
}, { even: 0, odd: 0, sum: 0, evenSum: 0, oddSum: 0 })
console.log(statistic);

const users = [
    {name: "John", age: 25},
    {name: "Bob", age: 35},
    {name: "Bobby", age: 20},
    {name: "Bob", age: 29},
]

let userByAge = users.reduce(function(res,user){
    let group = user.age>25 ? "older" : "younger";
    if(!res[group]) res[group] = [];
    res[group].push(user);
    return res;
},{})

console.log(userByAge);
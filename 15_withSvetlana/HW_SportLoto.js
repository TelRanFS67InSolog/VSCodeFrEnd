//1

function getRandomNumber(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min }

// 2

function getSportlotoNumbers(count, min, max) {
    let numbers = new Set();
    while (numbers.size < count) {
        numbers.add(getRandomNumber(min, max))
    }
    return [...numbers].sort((a, b) => b - a);
}

// 3
let numberss = getSportlotoNumbers(5,1,36);
let statistic = numberss.reduce(function (res, number) {
    if (number % 2 === 0) res.countEven++;
    if (number % 2 === 1) res.countOdd++;
    res.min = numberss[(numberss.length) - 1]
    res.max = numberss[0];
    res.average += Math.floor((number / numberss.length) * 10) / 10;
    return res;
}, { min: 0, max: 0, average: 0, countEven: 0, countOdd: 0 })

//4

function formatStatistic(statistic) {
    //statistic.entries(statistic).map(([namee,value])=>`${namee} :${value}\n`)  
    return 'Min: ' + statistic.min + '\n'
        + 'Max: ' + statistic.max + '\n'
        + 'Average: ' + statistic.average + '\n'
        + 'Quantity of even numbers: ' + statistic.countEven + '\n'
        + 'Quantity of odd numbers: ' + statistic.countOdd
}
//5
function Sportloto() {
    alert(formatStatistic(statistic));
}

console.log(numberss);
console.log(statistic);
console.log(formatStatistic(statistic));
Sportloto()

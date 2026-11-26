let res = sumDigits(12345);
console.log(`sum digits of 12345 = ${res}`);
res = luckyNumber(123871);
console.log(res ? 'lucky' : 'not lucky');
res = luckyNumber(124871);
console.log(res ? 'lucky' : 'not lucky');

function sumDigits(n) {
    let sumDig = 0;
    while (n > 0) {
        sumDig = sumDig + n % 10;
        n = n / 10 | 0;
    }
    return sumDig;
}

function luckyNumber(num) {
    let sumOdd = 0;
    let sumEven = 0;
    i = 1;
    while (num > 0) {
        let rem = num % 10;
        i % 2 == 1 ? sumOdd+= rem : sumEven+= rem;
        i++;
        num=(num-rem)/10;  //Math.trunc(num/10)  or  num=num/10|0;
    }
    // console.log(sumEven);
    // console.log(sumOdd);
    // console.log(i);
    return sumEven === sumOdd;
}

// Task1. conversion and search of value
let typeConv = a => (!isNaN(a)) ? +a : a;
function findNumberIndex(values, target) {
    let index = -1, i = 0;
    while (i < values.length) {
        values[i] = typeConv(values[i])
        if (values[i] == target) {
            index = i;
            break;
        }
        i++;
    }
    if (index >= 0 && index < values.length - 1) {
        let contConv = index + 1;
        while (contConv <= values.length - 1) {
            values[contConv] = typeConv(values[contConv]);
            contConv++;
        }
    }
    return index;

}
console.log('=============')
let arr1 = ['12', '5', 'abc', 12, '7.5'];
console.log(findNumberIndex(arr1, 12));
console.log(arr1);
console.log('=============');
console.log(findNumberIndex(arr1, 7.5));
console.log(arr1);
console.log('=============');
console.log(findNumberIndex(arr1, 100));
console.log(arr1);
console.log('=============');
console.log(findNumberIndex([], 5));

//task2. max positive element. if array is empty, return null.

function findMax(arr) {
    if (arr == 0) {
        return null;
    }
    let max = -Infinity;
    for (i = 0; i <= arr.length - 1; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

let arr = [4, 15, 2, 99, 8];
console.log(findMax(arr));
arr = [-10, -3, -25]
console.log(findMax(arr));
arr = [7];
console.log(findMax(arr));
arr = [];
console.log(findMax(arr));

//task 3. index of first min positive element. if array is empty or doesn't include positive elements, return -1

function findMin(arr) {
    let indexMin = -1;
    let min = Infinity;
    for (i = 0; i <= arr.length - 1; i++) {
        if ((arr[i] <= min) && (arr[i] > 0)) {
            indexMin = i;
            min = arr[i];
        }
    }
    return indexMin;
}
let arr3 = [4, 3, 2];
console.log(findMin(arr3));
arr3 = [5, 2, 2, 8]
console.log(findMin(arr3));
arr3 = [-5,0,8,3,1];
console.log(findMin(arr3));
arr3 = [-2,0,-4];
console.log(findMin(arr3));
arr3 = [];
console.log(findMin(arr3));


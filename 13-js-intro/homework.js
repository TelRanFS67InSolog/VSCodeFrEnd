const printArray = arr => {
    //TODO task1
    console.log(arr)

}

const reverseArray = arr => {
    // TODO Task 2
    for (i = 0; i < (arr.length - 1) / 2; i++) {
        tmp = arr[arr.length - 1 - i];
        arr[arr.length - 1 - i] = arr[i];
        arr[i] = tmp;
    }

}

const search = (arr, value) => {
    //TODO Task 3. Return index or value, or -1 if not found
    let index = -1;
    for(i=0;i<arr.length-1; i++){        
         if (value==arr[i]){
            index=i;
            break;
         }        
    }
    return index;
}

const primes = [2, 3, 5, 7, 11, 13, 17, 19];
printArray(primes); // 2, 3, 5, 7, 11, 13, 17, 19
reverseArray(primes);
printArray(primes); // 19, 17, 13, 11, 7, 5, 3, 2
let index = search(primes, 13);
console.log(index); // 2
index = search(primes, 10);
console.log(index); // -1

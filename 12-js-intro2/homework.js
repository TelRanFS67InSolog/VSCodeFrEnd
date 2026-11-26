const arr = [9,2,4,1,5,2,9,1,2,0];
printArray(arr);
bubbleSort(arr);
printArray(arr); //0,1,1,2,2,2,4,5,9,9


function bubbleSort(arr){
    //TODO bubble sort of array arr
    for(i=0; i<arr.length; i++){
        for(let j=0; j<arr.length-i; j++){
            if(arr[j]>arr[j+1]){
               b=arr[j];
               arr[j]=arr[j+1];
               arr[j+1]=b; 
            }
        }
    }
}

function printArray(arr) {
    console.log('================')

    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);
    }
    console.log('================')
}
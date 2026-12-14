// 1
console.log('========1========');

const numbers = [12, 7, 18, 5, 10, 3, 20];

const new_nums = numbers.filter((num) => (num % 2 === 0));
console.log(new_nums);

const square_even = new_nums.map((num) => num ** 2);
console.log(square_even);

const sum_even = new_nums.reduce((sum, num) => sum + num, 0);
console.log(sum_even);

console.log(numbers);

// 2
console.log('========2========');

const tasks = ["email", "report", "backup"];
const copy_forCheck = [...tasks];

const copy_tasks = Array.of(...tasks);

function task(tasks) {
    tasks.push("finish");
    tasks.unshift("start");
    return Array.of(tasks.pop(), tasks.shift(), tasks);
}

console.log(task(copy_tasks));
console.log(tasks.every((x, i) => x === copy_forCheck[i]));

// 3
console.log('========3========');

const score = [78, 45, 90, 67, 45, 100, 39];

function filterLargeThan60(arr) {
    return arr.filter(n => n >= 60);
}
console.log("==1==\n",filterLargeThan60(score))

function unique_value_massive_descending_sort(arr){
    return arr.filter((val,index)=>arr.indexOf(val)===index).sort((a,b)=>b-a)
}
let new_score_massive=unique_value_massive_descending_sort(score);

console.log("==2,3==\n",new_score_massive);
console.log("==4==,'\n',Min score: ",new_score_massive[new_score_massive.length-1]);
console.log("==4==,'\n',Max score: ",new_score_massive[0]);

function averageScore(arr){
    let sum=arr.reduce((sum, val)=>sum+val,0)
    return Math.round((sum/arr.length)*10)/10;
}
console.log("==5==\n", averageScore(score))

function check_unsatisfactoryScore(arr,lowest_score){
    return arr.some(num=>num<lowest_score)
}

const LOW_SCORE = 60;
console.log("==6==",'\n',"Are there any students with unsatisfactory grades: ",check_unsatisfactoryScore(score, LOW_SCORE)?"YES":"NO");

function ifValuesInRange(arr,min,max){
    return arr.every(scr => (scr>=min && scr<=max));
}
console.log("==6==",'\n',"All scores in range(0-100):",ifValuesInRange(score,0,100)?"YES":"NO");

//4
console.log('========4========');
const temperatures = [
    [17,20,24,26,19],
    [15,28,31,18,22],
    [21,23,27,30,16]
]

function chekValuesIsNumber(arr){
    if (arr.every(Number.isFinite)){
        return true;}
    if (arr.flat().every(Number.isFinite)){
    return true;}
    return false;
}
console.log("Are all the values numbers: ",chekValuesIsNumber(temperatures)?"YES":"NO");

function combiningIntoArray(arr,flag){
    if (!flag){
        console.log("Incorrect data!!!")
        return null;
    }
    else 
        return arr.flat();
}
const comb = combiningIntoArray(temperatures,chekValuesIsNumber(temperatures));
console.log(comb)

function descendentSort(arr){
    return arr.sort((a,b)=>b-a);
}

const TEMPERATURE =30;
function firstValueIndex(arr,TEMP){
    return arr.find(tmp=>tmp>TEMP);
}

console.log(firstValueIndex(comb,TEMPERATURE));

function minMaxAverage(arr){
    let sum = arr.reduce((sum,num)=>sum+num,0)
    return {
        Min : arr[arr.length-1],
        Max :  arr[0], 
        Average : Math.round((sum/arr.length)*10)/10
    };
}
const minMaxAvrg = minMaxAverage(descendentSort(comb));
console.log("Min,Max,Average:",minMaxAvrg);
//console.log(minMaxAverage(descendentSort(temperatures[0])).Average);

function tempLagefrom (tmp, temp){
    let a = tmp.map((week)=>week.reduce((acc, val, index)=>{
        if (val>=temp){
            acc.push(index+1);
            console.log(acc)
        }
        return acc
    },[])
    
    );   
return a.acc
}
//console.log(temperatures)
const weekDay= tempLagefrom(temperatures,25);
console.log(weekDay)

function averageWeek(arr){
    let total = arr.map((week)=>week.reduce((acc,val)=>{
        acc+=val;
    },[]))
    return total.acc/arr;   
}

console.log(averageWeek(temperatures));
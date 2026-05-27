console.log("numbers:");
let numbers = [1,2,3,4,5];

for (let m=0;m<5;m++){
    console.log(numbers[m])
}

console.log("countdown:");
let counter = 5;

while (counter>=1){
    console.log(counter);
    counter--;
}

console.log("even numbers:");

for (let a=0; a<numbers.length; a++){
    if(numbers[a] % 2 === 0){
        console.log(numbers[a]);
    }
}

console.log("sum of numbers:");
let sum = 0

for (let b=0; b < numbers.length; b++){
    sum += numbers[b];
}

console.log(sum);
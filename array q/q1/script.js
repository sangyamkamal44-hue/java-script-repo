//  Write a code to find and print all even numbers from the array `[1, 2, 3, 4, 5, 6, 7, 8, 9]`. 


// const number = [1,2,3,4,5,6,7,8,9];
// for(let i=1 ; i<number.length; i++){
//     if(number[i]%2===0){
//         console.log(number[i])
//     }
// }

let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let evenNumbers = numbers.filter(number => number % 2 === 0);

console.log(evenNumbers);
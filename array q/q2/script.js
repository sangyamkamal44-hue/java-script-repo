//  Write a code to find and print all odd numbers from the array `[10, 15, 20, 25, 30]`. 

const number = [10,15,20,25,30]
const oddnumber = number.filter(number => number % 2 !== 0)
console.log(oddnumber);

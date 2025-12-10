
// 2. Sum of First 10 Numbers: Use a loop to calculate the sum of the first 10 natural numbers (1, 2, 3, ..., 
// 10).

// let i=1;
// // let sum = i++;
// while(i<=10)
// {

//     console.log(i++);
//     // console.log(sum=(i++));
// }

let sum = 0;

for (let i = 1; i <= 10; i++) {
 sum= sum+i;
}

console.log("Sum of first 10 natural numbers =", sum);
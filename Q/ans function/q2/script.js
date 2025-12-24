// 2. Write a function that uses a `for` loop to calculate and return the sum of the first `n` natural numbers. 

function natural(n)
{

let sum=0;

for(let i=1; i<=n;i++){
    sum=sum+i;

}

return sum
}
// console.log(natural(6))
// 
const result=natural(3)

console.log(result)


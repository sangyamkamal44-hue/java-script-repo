// 5. Write a function that uses a `for` loop to calculate and return the factorial of a given number `n`. 


function factorial(n){
 let multiply=1;
 for(let i=1; i<=n; i++){

multiply= multiply*i

 }

return multiply

}
console.log(factorial(4))

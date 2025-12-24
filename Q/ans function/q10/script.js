// 10. Write a function that uses a `for` loop to calculate and return the sum of all odd numbers between 1 
// and 50

function calculate() {

    let sum = 0;
    for (let i = 1; i <= 50; i++) {
        if (i % 2 !== 0) {
            sum = sum + i

        }

    }
     return sum
}


console.log(calculate());

const result= calculate()
console.log(result)
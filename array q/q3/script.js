// - Write a code to calculate and print the sum of all elements in the array `[5, 10, 15]`. 


let number = [5,10,15];
// let sum = number.reduce(myfun)

// function myfun(total, val, index, array){
//     return total+val;
// }

// console.log(sum);

let sum = number.reduce((val,num)=>{

    return val+num;
})
console.log(sum)

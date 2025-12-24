// Write a code to filter and print numbers greater than `10` from the array `[5, 12, 7, 14, 3]`. 

let arr = [5,12,7,14,3,25];

let newarr = arr.filter((val)=>{
    return val>10
})
console.log(newarr)
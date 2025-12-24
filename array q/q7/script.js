//  Write a code to multiply all elements in the array `[2, 3, 4]` and print the result. 

let arr = [2,3,4];

let newarr =arr.reduce((val,mul)=>{
    return val*mul
})
console.log(newarr)
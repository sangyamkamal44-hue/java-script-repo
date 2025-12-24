// - Write a code to calculate and print the average of the numbers in the array `[10, 20, 30]`. 
let arr = [10,20,30];

let newarr = arr.reduce((val,num)=>{

    return (val+num)
})
console.log(newarr/arr.length)
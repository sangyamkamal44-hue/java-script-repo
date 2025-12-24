// array method

// const items = [`pen`,`book`, 'paper'];

// console.log(items);
// items[1]= "hook";
// console.log(items)
// console.log(items[2])
// console.log(items.at(2))
// console.log(items.toString);
// const result= items.toString();
// console.log(result);
// console.log(items.length);
// console.log(items.pop())
// console.log(items)
// console.log(items.push(6))
// console.log(items)
// console.log(items.shift())
// console.log(items)
// console.log(items.unshift('kera'))
// console.log(items)


// const car =['bus', 'truck']
// console.log(items.concat(car))
// console.log(car.concat('van'))
// console.log(car)
// car.splice(1,0, "potato ",'tomato')
// console.log(car)
// car.splice(2,1);
// console.log(car)
// car.splice(2,1,'tiger' );
// console.log(car)
// car.splice(3,0,'sygar' );
// console.log(car)
// car.slice();
// console.log(car(3))





// console.log(items.at(2))





// const material = ['@','tiger', 25];
// console.log(material);




// const number = [1, 2, 3, 4, 5, 6];
// console.log(number);

// let newarr = number.map(function (val) {

//     return val **2
// })

// console.log(newarr)


// // 2)
// const tap = [10,15,20,25,30]


// let car= tap.forEach(function(val){
// console.log(val%2!==0)

// })

// console.log(car)

const fruit = ["apple", "orange", "mango"]
console.log(fruit.indexOf('apple'))
console.log(fruit.lastIndexOf('mango'))

console.log(fruit.includes('ma'))

const number = [1,2,3,4,5];
console.log(number.find(myfunction))

function myfunction(val,index,array)
{
    return val>2;
}

console.log(number.findIndex(myindex))

function myindex(val, index, array){
    return val>4;
}
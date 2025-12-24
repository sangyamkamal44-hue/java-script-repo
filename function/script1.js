// const x = 1
// const y = 2

// function hi() {

//     console.log(x + y);
// }
// hi()


// const x = 1
// const y = 2

// function hi() {

//     // console.log(x + y);
//     return x+y
// }

// const p = hi();
// console.log(p)


const a = 6;
const b = 2;

// function outer() {
//     function parent() {

//         function hi() {

//             console.log(a + b);
//             return hi;
//         }
//         return parent
//     }
//     return outer

// }
// const add = hi
// add()

// const add2 = parent()
// console.log(add2)

// const add3 = outer
// add3()





function y() {

    function hi() {

        // console.log(a + b);
        return a + b;
    }
    return hi()
}
 
// console.log(y());

const p = y();
console.log(p);
// console.log(result)


// const a = 6;
// const b = 2;

// function outerFunction() {
//     function innerFunction() {
//         return a + b;
//     }

//     return innerFunction();
// }

// console.log(outerFunction());
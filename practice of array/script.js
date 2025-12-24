// loop in arrays 
// 1) for of loop 
// 2) for in looo..], 

const items = ['car', 'bike', 'truck', 'tanker']
console.log(items);

// for loop
for (let i= 0; i<items.length; i++){
    console.log(i)
}

//for of loop
for(let el of items){
    console.log(el.toUpperCase())
}


let marks =[ 24,34,55,23,54];
let sum =0;
for( let val of marks){
    sum= sum+val;
}
console.log(sum);

let avg = sum / marks.length;
console.log(`the avarage value= ${avg}`)


const prize =[250,645,300,900,50]

let i =0;
for (let pri of prize){
    // console.log(pri);
    let offer = pri/10;
    prize[i]= prize[i]-offer;
    console.log(prize[i])
}

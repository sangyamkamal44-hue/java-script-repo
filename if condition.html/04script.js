let num = -1;
if (num % 2 == 0 && num < 0) {
    console.log("Negative even");
}
else if (num % 2 == 0 && num > 0) {
    console.log("Positive Even");
}
else if (num % 2 != 0 && num > 0) {
    console.log("Positive Odd");
}

else if (num % 2 !=  0) {
    console.log("negative Odd")
}

// else{
// console.log("Negative Odd");
// }
const num = -3;

if (num % 2 == 0 && num > 0) {
    console.log("poaitive even number number");
}

else if (num % 2 == 0 && num < 0) {
    console.log("negative even number")
}

// else if (num % 2 == 0 && num < 0) {
//     console.log("Negative even");
// }

else if (num % 2 != 0 && num > 0) {
    console.log("poaitive odd  number");
}

else if (num % 2 != 0 && num < 0) {
    console.log("negative odd  number");
}


else { console.log("wrong") }
// 1. Age Check: Write an `if-else` statement to check if a person is 18 years old or older. Print "Adult" if 
// true, otherwise "Not an adult." 

let age = 20;
if (age >= 18) {
    console.log("ans 1= you are Adult")
}
else {
    console.log(" ans 1 =you are not an adult.")
}

// 2. Number Sign: Write an `if-else` statement to check if a number is positive. Print "Positive" if true, 
// otherwise "Not positive." 
let number = 1;
if (number % 2 == 0 && number >= 0) {
    console.log("ans2= poaitive number")
}
else {
    console.log("ans2=  not positive number")
}

// 3. Even or Odd: Write an `if-else` statement to check if a number is even. Print "Even" if true, otherwise 
// "Odd." 
const num = 1;
if (num % 2 == 0 && num >= 0) {
    console.log("ans3= poaitive number");
}
else {
    console.log("ans3= odd number ");
}

// 4. Vowel or Consonant: Write an `if-else` statement to check if a given character is a vowel. Print "Vowel" 
// if true, otherwise "Consonant."

const vowel = "p";
if (vowel == 'a' || vowel == 'e' || vowel == 'i' || vowel == 'o' || vowel == 'u')
// if (vowel == a, e, i, o, u);
{
    console.log("ans4= vowel");
}
else {
    console.log("ans4= consonant ");
}

//5. Check Zero: Write an `if-else` statement to check if a number is zero. Print "Zero" if true, otherwise 
// "Non-zero."
const zero = 1;
if (zero === 0) {
    console.log("ans5= zero");
}
else {
    console.log("ans5= non -zero");
}

// 6. Multiple of Five: Write an `if-else` statement to check if a number is a multiple of 5. Print "Multiple of 
// 5" if true, otherwise "Not a multiple of 5."

const multiple = 11;
if (multiple % 5 == 0) {
    console.log("ans6= multiple of 5");
}
else {
    console.log("ans5= not a multiple of 5");
}

// 7. Greater Than Ten: Write an `if-else` statement to check if a number is greater than 10. Print "Greater 
// than 10" if true, otherwise "10 or less."
const abc = 10;
if (abc > 10) {
    console.log("ans7= greater then ten");
}
else {
    console.log("ans7= less then 10");
}


// 8. Check Equality: Write an `if-else` statement to check if two numbers are equal. Print "Equal" if true, 
// otherwise "Not equal."

const a = 10;
const b = 5;
const c = (b + 5);
if (a == c) {
    console.log("ans8= equal");
}
else {
    console.log("ans8= not equal");
}

// 9. String Length Check: Write an `if-else` statement to check if the length of a string is greater than 5. 
// Print "Long string" if true, otherwise "Short string."



let dh = "hikjk";
if (dh.length >= 5) {
    console.log("ans9=long string");
}
else {
    console.log("ans9= short string");
}

// 0. Check Uppercase: Write an `if-else` statement to check if a character is uppercase. Print "Uppercase" 
// if true, otherwise "Lowercase."


let ch = "k";
if (ch >= 'A' && ch <= 'Z') {
    console.log("ans10= uppercase");
}
else {
    console.log("ans10= lowercase");
}


// 11. Check Weekend: Write an `if-else` statement to check if a day of the week is Saturday. Print 
// "Weekend" if true, otherwise "Not weekend." 

const weekend = "sunday";
if (weekend == "saturday") {
    console.log("ans11= weekend");
}
else {
    console.log("ans11= not weekend");
}


// 12. Age Category: Write an `if-else` statement to check if a person is a child (under 12). Print "Child" if 
// true, otherwise "Not a child." 

const childage = 14;

if (childage >= 0 && childage <= 12) {
    console.log("ans12 = child");
}
else {
    console.log("ans12= not a child");
}

// 13. Temperature Check: Write an `if-else` statement to check if the temperature is above 30 degrees. Print 
// "Hot" if true, otherwise "Cold."

const temperature = 40;

if (temperature >= 30) {
    console.log("ans13 = hot");
}
else {
    console.log("ans13= cold");
}


// 14. Number Range: Write an `if-else` statement to check if a number is between 1 and 100. Print "In 
// range" if true, otherwise "Out of range." 


const numb = 400;

if (numb >= 1 && numb <= 100) {
    console.log("ans14 = In range");
}
else {
    console.log("ans14= out of range");
}

// 6. Divisibility Check: Write an `if-else` statement to check if a number is divisible by 3. Print "Divisible 
// by 3" if true, otherwise "Not divisible by 3." 

const numbe = 16000;



if (numbe % 3 == 0) {
    console.log("ans16= divisible");
}
else {
    console.log("ans15= not divisible");
}

// 18. Teenager Check: Write an `if-else` statement to check if a person’s age is between 13 and 19. Print 
// "Teenager" if true, otherwise "Not a teenager."



const umer = 15;
if (umer >= 13 && umer <= 16) {


    console.log("teenager")
}

else {

    console("not a teenager")
}



const Number = 200;

// if (Number % 4 == 0 && number % 400 == 0) 
  if  (Number % 4 == 0 || number % 400 == 0  && Number%100!=0) 
    {
    console.log("leap year");

}
else{
    console.log("no leap year")
}
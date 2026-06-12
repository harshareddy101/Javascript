console.log("hello priya");
var a = 10;
var b = "10";
var c = true;
var d = "srihari";
console.log(a);
console.log(b + " " + c);
console.log(a + b);

if (a == b) {
    console.log("vitta");
} else {
    console.log("batta");
}
if (a === b) {
    console.log("vitta");
} else {
    console.log("batta");
}
console.log(2 * 3);
console.log(2 ** 3);
for (let index = 1; index < 10; index++) {
    console.log(index);
}
var userInput = 2004;
if ((userInput % 4 === 0 && userInput % 100 !== 0) || (userInput % 400 === 0)) {
    console.log("leap year ey ra eri..");
} else {
    console.log("ni bonda ra");
}
var prime = 7;
for(let i = 2; i < prime; i++) {
    if (prime % i === 0) {
        console.log("not a prime number");
        break;
    }               
    if(i === prime - 1) {
        console.log("prime number");
    }   
}
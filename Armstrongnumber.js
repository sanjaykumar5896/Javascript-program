let num = 153;
let original = num;
let sum = 0;

let digits = num.toString().length;

while (num > 0) {
    let digit = num % 10;
    sum += Math.pow(digit, digits);
    num = Math.floor(num / 10);
}

if (sum === original) {
    console.log(original + " is an Armstrong Number");
} else {
    console.log(original + " is NOT an Armstrong Number");
}
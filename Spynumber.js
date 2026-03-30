let num = 123;
let temp = num;

let sum = 0;
let product = 1;

while (temp > 0) {
    let digit = temp % 10;
    sum += digit;
    product *= digit;
    temp = Math.floor(temp / 10);
}

if (sum === product) {
    console.log(num + " is a Spy Number");
} else {
    console.log(num + " is NOT a Spy Number");
}
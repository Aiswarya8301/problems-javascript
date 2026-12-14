let num = 12345;
let secondDigit=0;
let output = "2";
while (num > 0) {
  let secondDigit = num % 10;
  output += secondDigit;
  num = Math.floor(num / 10);
}
console.log(output);

let num = 153;
let sum = 0;
for(let j=num;j>0;j=Math.floor(j/10)){
    let rem=j%10;
    sum=sum+rem*rem*rem;
}
if (sum == num) {
  console.log("Armstrong number");
} else {
  console.log("Not a Armstrong number");
}

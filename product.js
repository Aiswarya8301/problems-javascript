let num=123456;
let product=1;
while(num>0){
    let lastDigit=num%10
    product+=lastDigit;
    num=Math.floor(num/10)
}
console.log(product)

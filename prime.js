let num=5;
let digit=0;
if(num<=1){
    console.log("Not a prime number")
}else{
    for(let i=1;i<=num;i++){
        if(num%i==0){
            digit++;
        }
    }
    if(digit==2){
        console.log("prime number")
    }else{
        console.log("not a prime number")
    }
} 
 
// WAP to demonstrate callbacks in JavaScript. 
function sum(a,b,print){
    c=a+b;
    print(c);
}

function printans(c){
    console.log("sum:",c);
}

sum(10,30,printans);
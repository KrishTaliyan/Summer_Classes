let a = 5;
let b = 6;
function sayHello(){
    let c = 10;
    console.log('Hello');
}
console.log(a);
sayHello();

// function scope(){
//     if(true){
//         const num = 10;
//     }
//     // console.log(num);
// }
// scope();


// function scope2(){
//     if(true){
//         var num = 10;
//     }

// }
// console.log(num);
// scope2();



// let =  block, TDZ;
// const =  block, TDZ;
// var = functional, intialized with undefined
// closure = when an inner function remember the  variable from the  outer function even when the execution of outer function has finished.

function outer(){
    let count =0;
    function inner(){
        count++;
        console.log(count);
    }
    return inner;
}
const counter = outer();
counter();
counter();
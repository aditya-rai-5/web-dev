// synchronous and asynchronous programming language

// javascript is synchronous programming language and single threaded
// console.log("script start")

// for(let i=0;i<1000;i++){
//     console.log("inside the for loop");
// }

// console.log("script end");

// setTimeout

// console.log("script start")
// function hello(){
//     console.log("hello world")
// }

// setTimeout(hello,1000);

// console.log("script end");
console.log("script start")
function hello(){
    console.log("hello world")
}

const id=setTimeout(hello,1000);
console.log(id)
console.log("script end");
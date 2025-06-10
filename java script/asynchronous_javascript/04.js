// understanding callback

// function myFunc(callback){
//     console.log("function is doing some task");
//     callback();
// }
// function myFunc2(){
//     console.log("function doing task 2")
// }

// myFunc(myFunc2);

// function getTwoNumbersAndAdd(num1,num2,callback){
//     console.log(num1,num2);
//     callback(num1,num2);
// }

// function addTwoNumbers(num1,num2){
//     console.log(num1+num2)
// }

// getTwoNumbersAndAdd(4,5,addTwoNumbers);


function getTwoNumbersAndAdd(num1,num2,onSuccess,onFailure){
    if(typeof num1==="number" && typeof num2==="number"){
        onSuccess(num1,num2);
    }
    else{
        onFailure()
    }
}

// function addTwoNumbers(num1,num2){
//     console.log(num1+num2)
// }

getTwoNumbersAndAdd(4,5,(num1,num2)=>{
    console.log(num1+num2);
},()=>{
    console.log("wrong data type");
    console.log("please pass numbers only")
});
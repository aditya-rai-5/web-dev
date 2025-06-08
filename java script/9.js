const number=[2,3,4,5,6];

// function func1(number, index){
//     console.log(`index is ${index} and number is ${number}`);
// }

// func1(number[0],0);

// for(let i=0;i<number.length;i++){
//     func1(number[i],i);
// }

// number.forEach(function(number, index){
//     console.log(`index is ${index} and number is ${number}`)
// });
number.forEach(function(number, index){
    console.log(`index is ${index} and ${number}*2 is ${number*2}`)
});
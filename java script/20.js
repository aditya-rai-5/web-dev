// sets (it is iterable)
// store data
// sets have its own methods
// order is not guarenteed
// no index-based access

const numbers=new Set([1,2,3]);
const str=new Set("abcd")
console.log(numbers)
console.log(str)
if(numbers.has(1)){
    console.log("1 is present")
}else{
    console.log("1 is not present")
}
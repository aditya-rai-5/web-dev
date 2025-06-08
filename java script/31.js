const obj1={
    key1:"value1",
    key2:"value2"
}

// const obj2={
//     key3:"value3"
// }

// console.log(obj2.key1)
// ---->undefined dega but mai chahta hoo ki ye value1 de

// __proto__ and [[prototype]] same things hai

// [[prototype]] and prototype different hai.

const obj2=Object.create(obj1);
console.log(obj2)
obj2.key3="value3";

console.log(obj2.key3)
console.log(obj2.key2)
console.log(obj2.__proto__)
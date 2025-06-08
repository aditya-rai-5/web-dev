// object like 
// map is iterable but objects are not
// key ko kisi bhi type ka rakh sakte jo ham objects mein nahi rakh sakte hai
// jis order mein dala hai usi order mein rahega

// const person=new Map();
// person.set('firstName','Harshit');
// person.set('age',7);
// person.set(1,'one');
// console.log(person);
// console.log(person.get('age'));  // set mein elements access karne ke liye get function use karte hai
// console.log(person.keys());

// for(let key of person.keys()){
//     console.log(key, typeof key);
// }

// for(let key of person){
//     // console.log(key)
//     console.log(Array.isArray(key))
// }

const person=new Map([['firstname','Harshit'],['age',7],[1,'one']]);
console.log(person)
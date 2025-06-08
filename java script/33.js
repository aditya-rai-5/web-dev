function hello(){
    console.log("hello world")
}
// console.log(hello.name) ---> gives the name of functions
// javascript function ===> function+object
// console.log(hello.name)

// you can add your own properties

hello.myOwnProperty="very unique value";
console.log(hello.myOwnProperty)

// {} 
console.log(hello.prototype); // {}

// only functions provide prototype property

if(hello.prototype){
    console.log(`prototype is present`);
}
else{
    console.log('prototype us not present')
}

hello.prototype.abc="abc";
hello.prototype.xyz="wfjnf";
hello.prototype.sing= function(){
    return "lalalala"
};

console.log(hello.prototype)
console.log(hello.prototype.sing)


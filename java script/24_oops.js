// methods
// --->function inside object

function personInfo(){
    console.log(`person name is ${this.firstName} and age is ${this.age}`);
}
const person={
    firstName:"harshit",
    age:30,
    about: personInfo
}

person.about();
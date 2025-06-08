// proto, prototype, class

// const user={
//     firstname:"aditya",
//     lastname:"rai",
//     age: 19,
//     email: 'abc@gmail.com',
//     address: "mahroi, umaria",
//     about: function(){
//         return `${this.firstname} is ${this.age} years old`;
//     },
//     is18: function(){
//         return this.age>=18
//     }
// }

// function
// --->create the Object
// --->add key value pair
// object ko return karega

const userMethod={
    about:function(){
        return `${this.firstname} is ${this.age} years old`
    },
    is18: function(){
        return this.age>=18;
    },
    sing: function(){
        return "cheeti chadhi pahad";
    }
}

function createuser(firstname, lastname, email, age, address){
    const user={};
    user.firstname=firstname;
    user.lastname=lastname;
    user.age=age;
    user.email=email;
    user.address=address;
    user.about=userMethod.about;
    user.is18=userMethod.is18;
    user.sing=userMethod.sing;
    return user
}

const user1=createuser("aditya","rai","abc@gmail.com",19,"mahroi, umaria")
console.log(user1)
const is18=user1.is18()
const about=user1.about()
console.log(is18)
console.log(about)
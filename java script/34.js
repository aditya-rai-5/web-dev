// const userMethod={
//     about:function(){
//         return `${this.firstname} is ${this.age} years old`
//     },
//     is18: function(){
//         return this.age>=18;
//     },
//     sing: function(){
//         return "cheeti chadhi pahad";
//     }
// }

function createuser(firstname, lastname, email, age, address){
    const user=Object.create(createuser.prototype);
    user.firstname=firstname;
    user.lastname=lastname;
    user.age=age;
    user.email=email;
    user.address=address;
    return user
}
console.log(createuser.prototype)

createuser.prototype.about=function(){
        return `${this.firstname} is ${this.age} years old`
    };

createuser.prototype.is18=function(){
    return this.age>=18;
}

createuser.prototype.sing=function(){
    return "alalalalal";
}

const user1=createuser("aditya","rai","abc@gmail.com",19,"mahroi, umaria")
console.log(user1)
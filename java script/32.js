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
    const user=Object.create(userMethod);
    user.firstname=firstname;
    user.lastname=lastname;
    user.age=age;
    user.email=email;
    user.address=address;
    return user
}

const user1=createuser("aditya","rai","abc@gmail.com",19,"mahroi, umaria")
console.log(user1)
console.log(user1.about())
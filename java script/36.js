// constructor function
function createUser(firstname, lastname, email, age, address){
    this.firstname=firstname;
    this.lastname=lastname;
    this.age=age;
    this.email=email;
    this.address=address;
}

console.log(createUser.prototype)

createUser.prototype.about=function(){
    return `${this.firstname} is ${this.age} years old`
};

createUser.prototype.is18=function(){
    return this.age>=18;
}

createUser.prototype.sing=function(){
    return "alalalalal";
}

// const user1=createUser("aditya","rai","abc@gmail.com",19,"mahroi, umaria")

const user1= new createUser("aditya","rai","abc@gmail.com",19,"mahroi, umaria")
console.log(user1)
console.log(user1.sing());

for(let key in user1){
    // console.log(key);  // ye prototype bhi de dega 
    if(user1.hasOwnProperty(key)){
        console.log(key);
    }
}
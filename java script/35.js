// new ketwords

function createUser(firstname, age){
    this.firstname=firstname;
    this.age=age;
}

// new keyword:
// ----> empty object this = {}
// return this

createUser.prototype.about=function(){
    console.log(this.firstname,this.age)
}

const user1=new createUser("harshit",15);

console.log(user1);
user1.about();
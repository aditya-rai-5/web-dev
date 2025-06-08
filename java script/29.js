const user1={
    firstname:"harshit",
    age:8,
    about: ()=>{
        console.log(this.firstname,this.age)
    }
}

user1.about();
user1.about.call(user1);
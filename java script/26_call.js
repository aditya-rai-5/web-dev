const user1={
    firstname:"harshit",
    age:8,
    about: function(hobby, favmusician){
        console.log(this.firstname,this.age,hobby,favmusician)
    }
}

const user2={
    firstname:"mohit",
    age:9,
}

user1.about.call(user2,"guitar",'arjit')
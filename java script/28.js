const user1={
    firstname:"harshit",
    age:8,
    about: function(hobby, favmusician){
        console.log(this.firstname,this.age)
    }
}

const myfunc=user1.about.bind(user1);
myfunc();
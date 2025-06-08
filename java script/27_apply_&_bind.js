function about(hobby, favmusician){
    console.log(this.firstname,this.age,hobby,favmusician)
}

const user1={
    firstname:"harshit",
    age:8,
    
}

const user2={
    firstname:"mohit",
    age:9,
}

about.apply(user1,["guitar",'arjit'])
about.apply(user2,["guitar",'arjit'])

const func=about.bind(user1,"guitar","bach");
func()
class CreateUser{
    constructor(firstname, lastname, age, email, address){
        console.log("constructor called");
        this.firstname=firstname;
        this.lastname=lastname;
        this.age=age;
        this.email=email;
        this.address=address;
    }

    about(){
        return `${this.firstname} is ${this.age} years old`;
    }
    is18(){
        return this.age>=18;
    }
    sing(){
        return "lalalaalal"
    }
}

class indian extends CreateUser{
    constructor(firstname, lastname, state,language){
        super(firstname, lastname);
        this.state=state;
    }

    lan(){
        return `${this.firstname} speaks in ${this.language}`
    }
}

const user1=new CreateUser('aditya','rai',19,'adbwbfowf','eroiugh39hg03qingoie')
console.log(user1.about());

const user2=new indian("aditya",'rai','mp');
console.log(user2);


// agar koi method call karoge to wo pahle base class dekhti hai phir wo super class dekhti hai


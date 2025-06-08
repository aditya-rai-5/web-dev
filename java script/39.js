// getter and setters 
class person{
    constructor(firstname, lastname, age){
        console.log("constructor called");
        this.firstname=firstname;
        this.lastname=lastname;
        this.age=age;
    }

    get fullname(){
        return `${this.firstname} ${this.lastname}`;
    }
    // setname(firstname,lastname){
    //     this.firstname=firstname;
    //     this.lastname=lastname;
    // }

    set fullname(fullname){
        const [firstname,lastname]=fullname.split(" ");
        this.firstname=firstname;
        this.lastname=lastname;
    }
}

const person1=new person("aditya",'rai',19);
// console.log(person1.fullname())
console.log(person.fullname) // get use karne se ye property ki tarah use karne lagta hai

person1.fullname="ksg sjkgbrw"
console.log(person1.firstname)
console.log(person1.lastname)
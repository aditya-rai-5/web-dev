class person{
    constructor(firstname, lastname, age){
        console.log("constructor called");
        this.firstname=firstname;
        this.lastname=lastname;
        this.age=age;
    }

    static classinfo(){
        return 'this is persom class';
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

const info=person.classinfo();
console.log(info)
console.log(person1.desc)
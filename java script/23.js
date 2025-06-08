// Optional chaining

const user={
    firstName: "harsht",
    address:{houseNumber:'1234'}
}

console.log(user.firstName);
console.log(user.address.houseNumber)

const user1={
    firstName: "harsht",
    // address:{houseNumber:'1234'}
}

console.log(user1.firstName);
// console.log(user1.address.houseNumber)ab ye error dega
console.log(user1?.address?.houseNumber) // ab ye undefined dega error nahi dega.

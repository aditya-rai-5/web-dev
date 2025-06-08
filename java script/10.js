const users=[
    {firstname:"harshit",age:56},
    {firstname:"Aditya",age:19},
    {firstname:"hello",age:90},
    {firstname:"wfweof",age:56},
]

users.forEach(function(user){
    console.log(`firstname is ${user.firstname}`)
})

users.forEach((user, index)=>{
    console.log(user.firstname,index)
})
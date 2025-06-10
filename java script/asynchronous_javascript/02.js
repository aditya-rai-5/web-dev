// sert interval

console.log("script start");
setInterval(()=>{
    let total=0;
    for(let i=0;i<100000000;i++){
        total+=i;
    }
    console.log(total);
    console.log(Math.random());
},1000);
console.log("script ended");
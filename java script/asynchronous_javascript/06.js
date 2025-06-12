// promise

const bucket=['coffee','chips','vegetables','salt','rice'];

const friedRicePromise=new Promise((resolve,reject)=>{
    if(bucket.includes("vegetables")&& bucket.includes("salt")&& bucket.includes("rice")){
        resolve("fried rice");
    }else{
        reject(new Error("smt missing"))
    }
})
// how to consujme the promise:
setTimeout(()=>{
    console.log("hiuviv")
})
friedRicePromise.then((myFriedRice)=>{
    console.log("lets eat", myFriedRice);
},(error)=>{
    console.log(error);
})


for(let i=0;i<100;i++){
    console.log(Math.random(),i)
}

console.log("script ended")
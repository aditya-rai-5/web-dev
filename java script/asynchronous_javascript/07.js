// function  returning promise

function reiccePromise(){
    const bucket=['coffee','chips','vegetables','salt','rice'];
    return new Promise((resolve,reject)=>{
        if(bucket.includes("vegetables")&& bucket.includes("salt") && bucket.includes("rice")){
            resolve({value:"friedrice"});
        }else{
            reject("could not do it");
        }
    })
}

reiccePromise().then(
    (myfriedrice)=>{
        console.log("lets eat ",myfriedrice);
    }
).catch(
    (error)=>{
        console.log(error)
    }
)
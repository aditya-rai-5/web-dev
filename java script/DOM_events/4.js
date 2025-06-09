console.log("script start")

const allButtons=document.querySelectorAll(".my-buttons button");
console.log(allButtons)


allButtons.forEach((button)=>{
    button.addEventListener("click",(e)=>{
        let num=0;
        for(let i=0;i<=103920830;i++){
            num+=i;
        }
        console.log(e.currentTarget.textContent, num);
    })
})

let outerrVar=0;
for(let i=0;i<=100000000;i++){
    outerrVar+=i;
}

console.log("value of outer value is ",outerrVar )
console.log("script end !!!!!")

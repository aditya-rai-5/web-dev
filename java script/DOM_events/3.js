console.log("hello world")

// const firstbutton=document.querySelector("#one");
// firstbutton.addEventListener("click", function(event){
//     console.log(event)
// })

const allButtons=document.querySelectorAll("button");
console.log(allButtons);

// for(let button of allButtons){
//     button.addEventListener("click", function(){
//         console.log("you clicked me !!!!!")
//     })
// }
for(let button of allButtons){
    button.addEventListener("click", function(event){
        console.log(event)
    })
}
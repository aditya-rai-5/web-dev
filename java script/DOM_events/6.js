const mainButton=document.querySelector("button")
const body=document.body;
const currentcolor=document.querySelector(".current-color");

function randomColorGenerator(){
    const red=Math.floor(Math.random()*256);
    const green=Math.floor(Math.random()*256);
    const blue=Math.floor(Math.random()*256);
    const randomColor=`rgb(${red},${green},${blue})`;
    return randomColor;
}

mainButton.addEventListener("click",(e)=>{
    console.log("you clicked me !!!!!")
    e.target.style.backgroundColor=randomColorGenerator();
    body.style.backgroundColor=randomColorGenerator();
    currentcolor.textContent=randomColorGenerator();
})
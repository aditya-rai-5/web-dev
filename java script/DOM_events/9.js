console.log("hello world")

const grandparent=document.querySelector(".grandparent")
// const parent=document.querySelector(".parent")
// const child=document.querySelector(".child")

// // capturing events

// child.addEventListener("click",()=>{
//     console.log("clicked on !!!!!!!! child ")
// },true);
// parent.addEventListener("click",()=>{
//     console.log("clicked on!!!!!! parent !!")
// },true);
// grandparent.addEventListener("click",()=>{
//     console.log("clicked on!!!!!!!! grandparent ")
// },true);


// // not capturing

// child.addEventListener("click",()=>{
//     console.log("clicked on child !!!!!!!!")
// });
// parent.addEventListener("click",()=>{
//     console.log("clicked on parent !!!!!!!!")
// });
// grandparent.addEventListener("click",()=>{
//     console.log("clicked on grandparent !!!!!!!!")
// });

// event delegation

grandparent.addEventListener("click",(e)=>{
    console.log(e.target)
})
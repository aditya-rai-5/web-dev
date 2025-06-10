// callbacks, callback hell, pyramis of doom


const heading1=document.querySelector(".heading1")
const heading2=document.querySelector(".heading2")
setTimeout(() => {
    heading1.textContent="heading 1";
    heading1.style.color="violet";
    setTimeout(()=>{
        heading2.textContent="heading 2";
        heading2.style.color="purple"
    },5000)
}, 7000);
// setTimeout(() => {
//     heading2.textContent="heading  2";
//     heading2.style.color="purple";
// }, 3000);
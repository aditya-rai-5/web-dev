// get multiple attributes using getElements by class name
// get multiple elements items using querySelectorAll

// const navItems=document.getElementsByClassName("nav-item"); // HTML collection
// console.log(navItems[2])
// console.log(Array.isArray(navItems))
// // it is an array like object not an array

// // we can't use forEach method to iterqate through HTMLCollection
// // simple for loop
// // for of loop

const navItems=document.getElementsByTagName("a"); // HTML collection
console.log(navItems[2])
console.log(Array.isArray(navItems))

for(let i=0;i<navItems.length;i++){
    console.log(navItems[i]);
    const navItem=navItems[i];
    navItem.style.backgroundColor="#fff";
    navItem.style.color="green"
}



// const navItems=document.qurySelector("nav-item"); // NodeList
// console.log(navItems[2])
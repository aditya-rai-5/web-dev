// get multiple attributes using getElements by class name
// get multiple elements items using querySelectorAll

const navItems=document.getElementsByClassName("nav-item");
console.log(navItems[2])
console.log(Array.isArray(navItems))
// it is an array like object not an array
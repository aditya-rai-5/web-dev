const rooNode=document.getRootNode();

const htmlElementNode= rooNode.childNodes[0]
console.log(htmlElementNode);
console.log(htmlElementNode.childNodes);

console.log(htmlElementNode.parentNode);

const headElementNode=htmlElementNode.childNodes[0];
const textElementNode=htmlElementNode.childNodes[1];
const bodyElementNode=htmlElementNode.childNodes[2];

console.log(headElementNode.parentNode);
console.log(headElementNode.nextSibling.textContent);
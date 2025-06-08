// sort method
const numbers=[1,24,6453,145,342,983]  // sort method mein ye numbers ko bhi string le leta hai it takes tha asscii value of the integers and then it sorted the array
numbers.sort();

console.log(numbers)

numbers.sort((a,b)=>{
    return a-b;
})

console.log(numbers)

const products=[
    {productId: 1, productnmae:'p1',price:300},
    {productId: 2, productnmae:'p2',price:400},
    {productId: 3, productnmae:'p3',price:3000},
    {productId: 4, productnmae:'p4',price:1900},
    {productId: 5, productnmae:'p5',price:1300},
]

const lowToHigh=products.slice(0).sort((a,b)=>{
    return a.price-b.price;
});

console.log(lowToHigh)
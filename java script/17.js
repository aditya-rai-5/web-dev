// some method

const numbers=[2,4,56,7,5];

const ans=numbers.some((number)=>number%2===0);
numbers.some((number)=>number%2===0);
console.log(numbers)
console.log(ans)

const products=[
    {productId: 1, productnmae:'p1',price:300},
    {productId: 2, productnmae:'p2',price:400},
    {productId: 3, productnmae:'p3',price:3000},
    {productId: 4, productnmae:'p4',price:1900},
    {productId: 5, productnmae:'p5',price:1300},
]

const high=products.some((product)=>{
    return product.price>=1000;
})

console.log(high)
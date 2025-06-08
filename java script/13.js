// reduce method

const numbers=[1,2,3,4,5,6,7,8,9,0]
// aim: sum of all numbers

const sum=numbers.reduce((accumulator,number)=>{
    return accumulator+number;
})

console.log(sum)

const user_cart=[
    {productId: 1,product_name:"mobile",price:20000},
    {productId: 2,product_name:"laptop",price:80000},
    {productId: 3,product_name:"desktop",price:200000},
]

const total_price=user_cart.reduce((price_total,product)=>{
    return price_total+product.price;
},0)

console.log(total_price)
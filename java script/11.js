// map method
// map ka use karte samay function mein function kuch na kuch return karega

const numbers=[3,4,5,6,7];

const square=function(number){
    return number*2;
}

const square_number=numbers.map(square)

console.log(square_number)
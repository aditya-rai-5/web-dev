// clone using Object.assign

// memory

const obj={
    key1:"value1",
    key2:"value2"
}

const obj2=obj
const obj3={...obj};
const obj4=Object.assign({}, obj);

obj.key3='value3';

console.log(obj)
console.log(obj2)
console.log(obj3)
console.log(obj4)

// object heap memory mein store hote hai.
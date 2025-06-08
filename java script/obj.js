const obj1={
    key1: "va;ue1",
    key2:"value2",
}

const obj2={
    key1:"uniquevalue",
    key3:"value3",
    key4:"value4",
}

const new_object={...obj1,...obj2,key5:"value5"}
console.log(new_object)

const object={..."abc"};
console.log(object);

// object destructuring
const band={
    band_name:"coldplay",
    famous_song:"happy nations",
    year: 2013,
    anotherfamousson:"hii",
};
// const band_name=band.band_name;
// const famous_song=band.famous_song;
const {band_name,famous_song,...rest}=band;

console.log(band_name, famous_song, rest)
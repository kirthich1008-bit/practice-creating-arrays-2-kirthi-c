let emptyArray = Array(7);
let filledArray = emptyArray.fill("Hello");
console.log(filledArray);


let emptyArray1 = Array(7);
let filledArray1 = emptyArray1.fill("Hi",1,5);
console.log(filledArray1);

let emptyArray2 = Array(5);
for (let i=0; i< emptyArray2.length; i++){
    emptyArray2[i] = i * 10;
}
console.log(emptyArray2);
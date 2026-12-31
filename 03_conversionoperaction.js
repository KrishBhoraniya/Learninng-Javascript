// Conversion Operation

let score = "33abc"

console.log (typeof score);
console.log(typeof(score));

let valueInNumber = Number(score)
console.log(typeof valueInNumber);
console.log(valueInNumber);


// "33" => 33
// "33abc" => NaN
// true => 1; falce => 0

let isLoggedId = 1
let booleanIsLoogedId = Boolean(isLoggedId)
console.log(booleanIsLoogedId);

let someNumber = 33
let stringNumber = String(someNumber)
console.log(stringNumber);
console.log(typeof stringNumber)

// operactions

let str1 = "hello"
let str2 = "krish"
let str3 = str1 + str2
console.log(str3);

console.log("1" + 2)
console.log(1 + "2")
console.log("1" + 2 +2)
console.log(1 + 2 +"2")

let gameCounter = 100
gameCounter++;
console.log(gameCounter);
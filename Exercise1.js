
function multiply(a,b,c){
    
    return a  * b * c;
    
}
console.log(multiply(5,3,2));

//-----------------------------------------------------------------------

function convertToSeconds(a){

    return a * 60;
}
console.log(convertToSeconds(2));

//-----------------------------------------------------------------------

function farenheitToCelcius(t) {

    return (t - 32) * 5/9;
}
console.log(farenheitToCelcius(98));

//----------------------------------------------------------------------

function stringrev(string) {

    return string.split('').reverse().join('');
}
console.log(stringrev("goodbye"));

//--------------------------------------------------------------------

function vowelCount(text) {

    vowels = ["a", "e", "i", "o", "u"]

    foundVowels = []

    text = text.toString().toLowerCase()

    for (let char of text) {
        if (vowels.includes(char)) {
             foundVowels.push(char)
}
    }
    return foundVowels.length;
}
console.log(vowelCount("BuhleMvula"))

//----------------------------------------------------------------------

function isPrime(x) {
    if (x <= 1) return false;
    if (x === 2) return true;
    if (x % 2 === 0) return false;

    for (let i = 3; i <= Math.sqrt(x); i += 2) {
        if (x % i === 0) {
            return false;
        }
    }

    return true;
}
console.log(isPrime(25));
console.log(isPrime(3));

//----------------------------------------------------------------------

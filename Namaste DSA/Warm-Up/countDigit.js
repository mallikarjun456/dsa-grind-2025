//count the digit in the number

function countDigit(n) {
    let count = 0;
    while (n > 0) {
        n = Math.floor(n / 10);
        count++;
    }
    return count;
}

let num = 64548;
let result = countDigit(num);
console.log(result);
function isPrime(n) {
    if (n <= 1) {
        return false; // 0 and 1 are not prime numbers
    }

    for (let i = 2; i <= Math.sqrt(n); i++) { 
        if (n % i === 0) {
            return false; // found a divisor, not prime
        }
    }

    return true; // no divisors found, it's prime
}

let base_number = 3;
let number_to_check = base_number + 10;

console.log("Number to check:", number_to_check);

if (isPrime(number_to_check)) {
    console.log(number_to_check, "is a prime number");
} else {
    console.log(number_to_check, "is NOT a prime number");
}

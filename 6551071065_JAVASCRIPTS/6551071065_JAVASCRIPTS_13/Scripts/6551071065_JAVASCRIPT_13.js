function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function listPrimes(n) {
    const primes = [];
    for (let i = 2; i < n; i++) {
        if (isPrime(i)) primes.push(i);
    }
    return primes;
}

function showPrimes() {
    const n = parseInt(prompt("Nhập số nguyên dương n: "));

    if (isNaN(n) || n <= 0) {
        alert("Vui lòng nhập một số nguyên dương hợp lệ.");
        return;
    }

    const primes = listPrimes(n);
    alert("Các số nguyên tố nhỏ hơn " + n + " là: " + primes.join(", "));
    console.log("Các số nguyên tố nhỏ hơn " + n + " là: " + primes.join(", "));
    document.write("Các số nguyên tố nhỏ hơn " + n + " là: " + primes.join(", "));
}
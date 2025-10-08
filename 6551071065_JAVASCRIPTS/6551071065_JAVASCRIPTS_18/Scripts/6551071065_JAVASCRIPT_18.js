function calculateFactorial() {
    const n = parseInt(prompt("Nhập một số nguyên dương n:"));

    if (isNaN(n) || n < 0) {
        alert("Vui lòng nhập một số nguyên dương hợp lệ.");
        return;
    }

    let factorial = 1;
    for (let i = 1; i <= n; i++) {
        factorial *= i;
    }

    const outputElement = document.getElementById("output");
    outputElement.textContent = `Giai thừa của ${n} là: ${factorial}`;
}
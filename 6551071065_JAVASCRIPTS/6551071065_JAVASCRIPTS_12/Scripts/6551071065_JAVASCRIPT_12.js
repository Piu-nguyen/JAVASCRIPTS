function tinhLuyThua(b, n) {
    return Math.pow(b, n);
}

function showResult() {
    var b = parseInt(prompt("Nhập số nguyên dương b: "));
    var n = parseInt(prompt("Nhập số nguyên dương n: "));

    if (isNaN(b) || b <= 0 || isNaN(n) || n <= 0) {
        alert("Vui lòng nhập các số nguyên dương hợp lệ.");
        return;
    }

    var result = tinhLuyThua(b, n);
    alert("Kết quả b^n là: " + result);
    console.log("Kết quả b^n là: " + result);
    document.write("Kết quả b^n là: " + result);
}
function calculateSimpleInterest() {
    const principal = parseFloat(prompt("Nhập số tiền gốc (VND):"));
    const rate = parseFloat(prompt("Nhập lãi suất hàng năm (%):"));
    const years = parseInt(prompt("Nhập số năm đầu tư:"));

    if (isNaN(principal) || isNaN(rate) || isNaN(years) || principal <= 0 || rate <= 0 || years <= 0) {
        alert("Vui lòng nhập các giá trị hợp lệ.");
        return;
    }

    const totalAmount = principal * (1 + (rate / 100) * years);

    const outputElement = document.getElementById("output");
    outputElement.textContent = `Tổng số tiền sau ${years} năm là: ${totalAmount.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' })}`;
}
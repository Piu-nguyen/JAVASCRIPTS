function convertBinaryToDecimal() {
    const binary = prompt("Nhập số nhị phân:");

    if (!binary || !/^[01]+$/.test(binary)) {
        alert("Vui lòng nhập một số nhị phân hợp lệ.");
        return;
    }

    const decimal = parseInt(binary, 2);

    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = `<p><strong>Số nhị phân:</strong> ${binary}</p>
                           <p><strong>Số thập phân:</strong> ${decimal}</p>`;

    alert(`Số nhị phân: ${binary}\nSố thập phân: ${decimal}`);
    console.log(`Số nhị phân: ${binary}, Số thập phân: ${decimal}`);
}
function showStudentInfo() {
    // Nhập thông tin từ hộp thoại
    const name = prompt("Nhập họ và tên:");
    const id = prompt("Nhập mã số:");
    const gender = prompt("Nhập giới tính:");

    // Kiểm tra nếu thông tin bị thiếu
    if (!name || !id || !gender) {
        alert("Vui lòng nhập đầy đủ thông tin.");
        return;
    }

    // Định nghĩa object Student
    const Student = {
        Name: name,
        NumberID: id,
        Gender: gender
    };

    // Hiển thị thông tin Student ra màn hình
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = `
        <p><strong>Họ và tên:</strong> ${Student.Name}</p>
        <p><strong>Mã số:</strong> ${Student.NumberID}</p>
        <p><strong>Giới tính:</strong> ${Student.Gender}</p>
    `;
}
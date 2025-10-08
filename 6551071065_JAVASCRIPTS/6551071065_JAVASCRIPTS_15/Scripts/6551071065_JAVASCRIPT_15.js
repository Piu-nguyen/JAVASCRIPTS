function handleUserOperations() {
    // Khởi tạo đối tượng User
    const User = { Name: "Max", Age: 20 };

    // In ra thông tin của đối tượng User
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = `<p><strong>Thông tin ban đầu:</strong> Name: ${User.Name}, Age: ${User.Age}</p>`;

    // Thêm thuộc tính Surname với giá trị "Lee"
    User.Surname = "Lee";
    outputDiv.innerHTML += `<p><strong>Thêm thuộc tính:</strong> Surname: ${User.Surname}</p>`;

    // Thay đổi giá trị của thuộc tính Age thành 30
    User.Age = 30;
    outputDiv.innerHTML += `<p><strong>Thay đổi Age:</strong> Name: ${User.Name}, Age: ${User.Age}, Surname: ${User.Surname}</p>`;
}
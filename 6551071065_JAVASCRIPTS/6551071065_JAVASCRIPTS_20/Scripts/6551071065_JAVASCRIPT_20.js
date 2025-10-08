function displayCurrentDateTime() {
    const now = new Date();
    const date = now.toLocaleDateString('vi-VN');
    const time = now.toLocaleTimeString('vi-VN');
    alert(`Trang này cho biết\nNgày: ${date} Giờ: ${time}`);
}
function handleHinhTruOperations() {
    // Khởi tạo đối tượng HinhTru
    const HinhTru = { radius: 10, height: 15 };

    // Tính thể tích của hình trụ
    const volume = Math.PI * Math.pow(HinhTru.radius, 2) * HinhTru.height;

    // Hiển thị thể tích
    const outputDiv = document.getElementById('output');
    outputDiv.innerHTML = `<p><strong>Thể tích:</strong> ${volume.toFixed(2)}</p>`;

    // Cập nhật thuộc tính height
    HinhTru.height = 30;

    // Tính diện tích toàn phần
    const lateralArea = 2 * Math.PI * HinhTru.radius * HinhTru.height;
    const baseArea = 2 * Math.PI * Math.pow(HinhTru.radius, 2);
    const totalArea = lateralArea + baseArea;

    // Hiển thị diện tích toàn phần
    outputDiv.innerHTML += `<p><strong>Diện tích toàn phần:</strong> ${totalArea.toFixed(2)}</p>`;
}
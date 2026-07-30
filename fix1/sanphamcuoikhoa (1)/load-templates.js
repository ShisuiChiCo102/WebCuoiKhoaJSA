document.addEventListener("DOMContentLoaded", function () {
  const grid = document.getElementById("templates-grid") || document.querySelector(".templates__grid");

  // Gửi yêu cầu lấy dữ liệu từ server
  fetch("http://localhost:3000/temp")
    .then(function (response) {
      // Kiểm tra nếu server trả về lỗi (ví dụ 404, 500...)
      if (!response.ok) {
        throw new Error("Không tải được dữ liệu");
      }
      // Nếu OK thì chuyển dữ liệu JSON thành object JavaScript
      return response.json();
    })
    .then(function (data) {
      // Xóa nội dung cũ trong grid
      grid.innerHTML = "";

      // Duyệt qua từng card trong dữ liệu
      data.forEach(function (card) {
        // Badge (nếu có)
        const badge = card.badge 
          ? `<span class="badge">${card.badge}</span>` 
          : "";

        // Các tag
        const tags = card.tags.map(function (tag) {
          return `<span class="tag">${tag}</span>`;
        }).join("");

        // Tạo HTML cho 1 card
        const cardHTML = `
          <div class="template-card">
            <a href="template-detail.html?id=${card.id}">
              <div class="template-card__thumb">
                <img src="${card.image}" alt="${card.title}" loading="lazy">
                ${badge}
              </div>
              <div class="template-card__body">
                <h3>${card.title}</h3>
                <div class="tags">${tags}</div>
              </div>
            </a>
          </div>
        `;

        // Thêm card vào grid
        grid.innerHTML += cardHTML;
      });
    })
    .catch(function (err) {
      // Nếu có lỗi (không kết nối được server, lỗi mạng, v.v.)
      grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:80px;color:#ef4444;font-size:18px;">
          Không tải được danh sách giao diện!<br><br>
          Hãy chạy lệnh:<br><br>
          <code style="background:#1f2937;color:#10b981;padding:12px 20px;border-radius:8px;">
            npx json-server cards.json --port 3000
          </code>
        </div>`;
      console.error(err);
    });
});
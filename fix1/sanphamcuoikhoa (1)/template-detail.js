document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("detail-container");

  // Lấy id từ URL, ví dụ: ?id=5
  const urlParams = new URLSearchParams(window.location.search);
  const id = urlParams.get("id");

  // Kiểm tra id có hợp lệ không
  if (!id || isNaN(id)) {
    container.innerHTML = `
      <div style="text-align:center; padding:120px; color:#ef4444; font-size:20px;">
        ID không hợp lệ! Vui lòng kiểm tra lại link.
      </div>`;
    return;
  }

  // Gửi yêu cầu lấy dữ liệu từ server
  fetch(`http://localhost:3000/temp/${id}`)
    .then(response => {
      // Kiểm tra xem có lấy được dữ liệu không
      if (!response.ok) {
        // Nếu không tìm thấy (404 hoặc lỗi khác)
        container.innerHTML = `
          <div style="text-align:center; padding:120px; color:#f59e0b; font-size:20px;">
            Không tìm thấy giao diện ID ${id}
          </div>`;
        return;
      }

      // Nếu thành công, chuyển dữ liệu JSON thành object
      return response.json();
    })
    .then(template => {
      // Nếu không có lỗi và có dữ liệu template
      if (template) {
        // Tạo badge nếu có
        const badge = template.badge 
          ? `<span class="badge badge--large">${template.badge}</span>` 
          : "";

        // Tạo các tag
        const tags = template.tags.map(t => `<span class="tag tag--large">${t}</span>`).join("");

        // Hiển thị toàn bộ nội dung chi tiết
        container.innerHTML = `
          <div class="template-detail__hero">
            <div class="template-detail__image">
              <img src="${template.image}" alt="${template.title}">
              ${badge}
            </div>

            <div class="template-detail__info">
              <h1 class="template-detail__title">${template.title}</h1>
              <div class="template-detail__tags">${tags}</div>

              <p class="template-detail__desc">
                Giao diện cao cấp, thiết kế hiện đại, tối ưu chuyển đổi cực cao cho ngành <strong>${template.tags.join(" • ")}</strong>.
                Đã giúp hơn <strong>1.200 shop</strong> tăng trưởng doanh thu trung bình <strong>320%</strong>.
              </p>

              <div class="template-detail__features">
                <div class="feature">Google PageSpeed 98+ điểm</div>
                <div class="feature">Responsive 100% mọi thiết bị</div>
                <div class="feature">Hỗ trợ đa ngôn ngữ</div>
                <div class="feature">Tích hợp chat, popup, countdown</div>
                <div class="feature">Cài đặt chỉ trong 5 phút</div>
                <div class="feature">Cập nhật miễn phí trọn đời</div>
                <div class="feature">Hỗ trợ kỹ thuật 24/7</div>
              </div>

              <div class="template-detail__actions">
                <a href="https://haravan.com/checkout?template=${template.id}" 
                   class="btn-cta btn-cta--large" target="_blank">
                  TẢI VỀ NGAY
                </a>
                <p class="guarantee">Hoàn tiền 50% trong 7 ngày nếu không hài lòng</p>
              </div>
            </div>
          </div>
        `;
      }
    })
    .catch(err => {
      // Nếu có lỗi kết nối (không chạy server, mạng lỗi, v.v.)
      container.innerHTML = `
        <div style="text-align:center; padding:120px; color:#ef4444; font-size:18px;">
          Không kết nối được server!<br><br>
          Vui lòng chạy lệnh:<br><br>
          <code style="background:#1f2937; color:#10b981; padding:12px 20px; border-radius:8px; font-size:16px;">
            npx json-server db.json --port 3000
          </code>
        </div>`;
    });
});
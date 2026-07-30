document.addEventListener("DOMContentLoaded", async function () {
  const grid = document.getElementById("templates-grid") || document.querySelector(".templates__grid");

  try {
    const response = await fetch("http://localhost:3000/temp");
    if (!response.ok) throw new Error("Không tải được dữ liệu");

    const data = await response.json();

    grid.innerHTML = ""; // Xóa placeholder

    data.forEach(card => {
      const badge = card.badge 
        ? `<span class="badge">${card.badge}</span>` 
        : "";

      const tags = card.tags.map(tag => 
        `<span class="tag">${tag}</span>`
      ).join("");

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

      grid.innerHTML += cardHTML;
    });

  } catch (err) {
    grid.innerHTML = `
      <div style="grid-column:1/-1;text-align:center;padding:80px;color:#ef4444;font-size:18px;">
        Không tải được danh sách giao diện!<br><br>
        Hãy chạy lệnh:<br><br>
        <code style="background:#1f2937;color:#10b981;padding:12px 20px;border-radius:8px;">
          npx json-server db.json --port 3000
        </code>
      </div>`;
    console.error(err);
  }
});
const API_URL = "http://localhost:3000";

// Load dữ liệu
function loadData() {
  // Load cards
  fetch(`${API_URL}/cards`)
    .then(res => res.json())
    .then(cards => {
      const tbody = document.getElementById("cardsTable");
      tbody.innerHTML = ""; // Xóa nội dung cũ

      cards.forEach(card => {
        const tr = document.createElement("tr");

        // Nội dung các cột (trừ cột hành động)
        tr.innerHTML = `
          <td>${card.id}</td>
          <td>${card.title}</td>
          <td><img src="${card.image}" alt="${card.title}" style="width: 100px; height: auto;"></td>
          <td>${card.tags ? card.tags.join(", ") : ""}</td>
          <td>${card.badge || ""}</td>
          <td></td> <!-- Ô hành động sẽ được thêm nút bằng JS -->
        `;

        // Ô hành động
        const tdActions = tr.lastElementChild;

        // Nút Sửa
        const editBtn = document.createElement("button");
        editBtn.className = "action edit";
        editBtn.textContent = "Sửa";
        editBtn.addEventListener("click", () => editCard(card.id));

        // Nút Xóa
        const deleteBtn = document.createElement("button");
        deleteBtn.className = "action delete";
        deleteBtn.textContent = "Xóa";
        deleteBtn.addEventListener("click", () => deleteCard(card.id));

        // Thêm nút vào ô hành động
        tdActions.appendChild(editBtn);
        tdActions.appendChild(deleteBtn);

        // Thêm dòng vào bảng
        tbody.appendChild(tr);
      });
    })
    .catch(err => console.error("Lỗi load cards:", err));

  // Load slide-cards
  fetch(`${API_URL}/slide-cards`)
    .then(res => res.json())
    .then(slides => {
      const tbody = document.getElementById("slidesTable");
      tbody.innerHTML = "";

      slides.forEach(card => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
          <td>${card.id}</td>
          <td>${card.title}</td>
          <td><img src="${card.image}" alt="${card.title}" style="width: 100px; height: auto;"></td>
          <td>${card.description || ""}</td>
          <td>${card.badge || ""}</td>
          <td></td>
        `;

        const tdActions = tr.lastElementChild;

        const editBtn = document.createElement("button");
        editBtn.className = "action edit";
        editBtn.textContent = "Sửa";
        editBtn.addEventListener("click", () => editSlide(card.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "action delete";
        deleteBtn.textContent = "Xóa";
        deleteBtn.addEventListener("click", () => deleteSlide(card.id));

        tdActions.appendChild(editBtn);
        tdActions.appendChild(deleteBtn);

        tbody.appendChild(tr);
      });
    })
    .catch(err => console.error("Lỗi load slides:", err));
}

// Thêm card mới
document.getElementById("addCardForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("cardTitle").value.trim();
  const image = document.getElementById("cardImage").value.trim();
  const tagsInput = document.getElementById("cardTags").value;
  const tags = tagsInput.split(",").map(t => t.trim()).filter(t => t);
  const badge = document.getElementById("cardBadge").value.trim() || null;

  fetch(`${API_URL}/cards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, image, tags, badge })
  })
  .then(() => {
    loadData();       // Tải lại dữ liệu
    this.reset();     // Xóa form
  })
  .catch(err => console.error("Lỗi thêm card:", err));
});

// Thêm slide mới
document.getElementById("addSlideForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const title = document.getElementById("slideTitle").value.trim();
  const image = document.getElementById("slideImage").value.trim();
  const description = document.getElementById("slideDescription").value.trim();
  const badge = document.getElementById("slideBadge").value.trim() || null;

  fetch(`${API_URL}/slide-cards`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, image, description, badge })
  })
  .then(() => {
    loadData();
    this.reset();
  })
  .catch(err => console.error("Lỗi thêm slide:", err));
});

// Xóa card
function deleteCard(id) {
  if (confirm("Bạn có chắc chắn muốn xóa card này?")) {
    fetch(`${API_URL}/cards/${id}`, { method: "DELETE" })
      .then(() => loadData())
      .catch(err => console.error("Lỗi xóa card:", err));
  }
}

// Xóa slide
function deleteSlide(id) {
  if (confirm("Bạn có chắc chắn muốn xóa slide này?")) {
    fetch(`${API_URL}/slide-cards/${id}`, { method: "DELETE" })
      .then(() => loadData())
      .catch(err => console.error("Lỗi xóa slide:", err));
  }
}

// Sửa card (hiện tại chỉ sửa badge - bạn có thể mở rộng sau)
function editCard(id) {
  const newBadge = prompt("Nhập badge mới (để trống nếu không muốn badge):");
  if (newBadge === null) return; // Người dùng bấm Cancel

  const badge = newBadge.trim() === "" ? null : newBadge.trim();

  fetch(`${API_URL}/cards/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ badge })
  })
  .then(() => loadData())
  .catch(err => console.error("Lỗi sửa card:", err));
}

// Sửa slide (tương tự, bạn có thể mở rộng)
function editSlide(id) {
  const newBadge = prompt("Nhập badge mới (để trống nếu không muốn badge):");
  if (newBadge === null) return;

  const badge = newBadge.trim() === "" ? null : newBadge.trim();

  fetch(`${API_URL}/slide-cards/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ badge })
  })
  .then(() => loadData())
  .catch(err => console.error("Lỗi sửa slide:", err));
}

// Khởi chạy khi trang load
loadData();
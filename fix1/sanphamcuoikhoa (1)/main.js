// ====================== main.js – FULL HOÀN CHỈNH ======================

// 1. HIỆU ỨNG ĐẾM SỐ (trang chủ)
document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.counter');
  counters.forEach(counter => {
    const target = counter.parentElement.textContent.includes('Giao') ? 400 : 60000;
    const increment = target / 100;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current).toLocaleString();
      }
    }, 20);
  });

  // 2. TÌM KIẾM GIAO DIỆN (templates.html)
  const searchInput = document.querySelector('.hero__search input') || document.querySelector('#search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const term = e.target.value.toLowerCase();
      const cards = document.querySelectorAll('.template-card');
      cards.forEach(card => {
        const title = card.querySelector('h3')?.textContent.toLowerCase() || '';
        const tags = card.querySelector('.tags')?.textContent.toLowerCase() || '';
        const text = title + tags;
        card.style.display = text.includes(term) ? 'block' : 'none';
      });
    });
  }

  // 3. HIỆU ỨNG GÕ CHỮ (enterprise.html)
  const el = document.getElementById('animated-text');
  if (el) {
    const words = ["tăng chuyển đổi", "giữ chân khách hàng", "bán hàng đa kênh", "quản lý doanh nghiệp"];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeWriter() {
      const currentWord = words[wordIndex];

      if (!isDeleting && charIndex < currentWord.length) {
        el.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
        setTimeout(typeWriter, 100);
      } else if (isDeleting && charIndex > 0) {
        el.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
        setTimeout(typeWriter, 60);
      } else if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        setTimeout(typeWriter, 1500);
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(typeWriter, 500);
      }
    }
    typeWriter();
  }
});

// 4. BẢO VỆ TRANG + HIỂN THỊ USER KHI ĐĂNG NHẬP
(() => {
  const protectedPages = ['templates.html', 'template-detail.html']; // thêm trang cần bảo vệ ở đây
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  // Kiểm tra nếu đang ở trang cần bảo vệ
  if (protectedPages.includes(currentPage)) {
    const user = JSON.parse(localStorage.getItem('haravan_user'));
    if (!user) {
      // Chưa đăng nhập → đá về login và nhớ trang đang cố vào
      const redirectTo = encodeURIComponent(location.href);
      location.replace(`login.html?redirect=${redirectTo}`);
      return;
    }
  }

  // Cập nhật header khi đã đăng nhập
  const actionsDiv = document.querySelector('.header__actions');
  if (!actionsDiv) return;

  const user = JSON.parse(localStorage.getItem('haravan_user'));
  if (user) {
    actionsDiv.innerHTML = `
      <div class="user-menu" style="display:flex;align-items:center;gap:16px;color:#333;font-weight:500;">
        <span>Xin chào, <strong style="color:#1976d2;">${user.name}</strong></span>
        <button onclick="logout()" style="padding:10px 20px;background:#d32f2f;color:white;border:none;border-radius:8px;cursor:pointer;font-weight:600;transition:0.3s;">
          Đăng xuất
        </button>
      </div>
    `;
  }
})();

// 5. HÀM ĐĂNG XUẤT – VỀ TRANG CHỦ
function logout() {
  if (confirm('Bạn có chắc muốn đăng xuất không?')) {
    localStorage.removeItem('haravan_user');
    location.href = 'index.html'; // Về trang chủ ngay lập tức
  }
}

console.log('🔥 Script JS đã load thành công!');  // Giữ dòng này để test

document.getElementById('consult-btn').addEventListener('click', function () {
  
  const section = document.getElementById('consultants-section');
  const grid = document.getElementById('consultants-grid');

  // Toggle hiện/ẩn
  if (section.classList.contains('show')) {
    section.classList.remove('show');
    return;
  }

  section.classList.add('show');

  // SỬA Ở ĐÂY: Chỉ kiểm tra nếu đã có card thật sự (có class consultant-card)
  const hasCards = grid.querySelector('.consultant-card');
  if (hasCards) {
    return;  // Đã có card rồi → không tải lại
  }

  // Hiển thị loading
  grid.innerHTML = `
    <p style="grid-column: 1 / -1; text-align: center; padding: 60px; color: #666; font-size: 1.2rem;">
      Đang tải danh sách chuyên gia...
    </p>
  `;

  // Fetch dữ liệu
  fetch('http://localhost:3000/pro')  // Nếu file tên cards.json → đổi thành /cards
    .then(res => {
      console.log('🌍 Status từ server:', res.status);
      if (!res.ok) throw new Error('Server lỗi: ' + res.status);
      return res.json();
    })
    .then(data => {
      console.log('✅ Dữ liệu nhận được:', data);
      console.log('🔢 Số lượng:', data.length);

      grid.innerHTML = '';  // Xóa loading

      if (data.length === 0) {
        grid.innerHTML = '<p style="text-align:center; color:orange; padding:40px;">Dữ liệu rỗng! Kiểm tra file JSON.</p>';
        return;
      }

      data.forEach(person => {
        const card = document.createElement('div');
        card.className = 'consultant-card';

        card.innerHTML = `
          <img src="${person.image || 'placeholder.jpg'}" 
               alt="${person.name || 'Chuyên gia'}"
               onerror="this.src='placeholder.jpg'">
          <h4>${person.name || 'Chưa cập nhật'}</h4>
          <p class="position">${person.position || ''}</p>
          <p class="experience">${person.experience || ''}</p>
          <a href="tel:${person.phone}" class="phone">📞 ${person.phone || 'Chưa có số'}</a>
          <a href="mailto:${person.email}" class="email">✉️ ${person.email || 'Chưa có email'}</a>
        `;

        grid.appendChild(card);
      });
    })
    .catch(err => {
      console.error('❌ LỖI FETCH:', err);
      grid.innerHTML = `<p style="text-align:center; color:red; padding:40px;">LỖI: ${err.message}<br>Kiểm tra json-server đang chạy và endpoint đúng chưa!</p>`;
    });
});




function isLoggedIn() {
  const user = localStorage.getItem('haravan_user');
  return user !== null;
}

// Xử lý nút Pro
function handleProClick() {
  if (!isLoggedIn()) {
    alert('Bạn chưa đăng nhập tài khoản');
    return;
  }
  
  alert('Hoàn thành giao dịch!');
  setTimeout(() => {
    window.location.href = 'templates.html';
  }, 1000);
}

// Xử lý nút Enterprise
function handleEnterpriseClick() {
  if (!isLoggedIn()) {
    alert('Bạn chưa đăng nhập tài khoản');
    return;
  }
  
  window.location.href = 'enterprise.html';
}

// (Giữ nguyên phần bảo vệ trang và hiển thị user bạn đã có)
(() => {
  const protectedPages = ['templates.html', 'template-detail.html'];
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  if (protectedPages.includes(currentPage)) {
    const user = JSON.parse(localStorage.getItem('haravan_user'));
    if (!user) {
      const redirectTo = encodeURIComponent(location.href);
      location.replace(`login.html?redirect=${redirectTo}`);
      return;
    }
  }

  const actionsDiv = document.querySelector('.header__actions');
  if (!actionsDiv) return;

  const user = JSON.parse(localStorage.getItem('haravan_user'));
  if (user) {
    actionsDiv.innerHTML = `
      <div class="user-menu" style="display:flex;align-items:center;gap:16px;color:#333;font-weight:500;">
        <span>Xin chào, <strong style="color:#1976d2;">${user.name}</strong></span>
        <button onclick="logout()" style="padding:10px 20px;background:#d32f2f;color:white;border:none;border-radius:8px;cursor:pointer;font-weight:600;transition:0.3s;">
          Đăng xuất
        </button>
      </div>
    `;
  }
})();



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
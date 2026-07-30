// main.js
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.templates__grid');
  const searchInput = document.querySelector('.hero__search input');
  const counters = document.querySelectorAll('.counter');
  let allCards = [];

  // === 1. GỌI API TỪ JSON-SERVER ===
  const API_URL = 'http://localhost:3000/cards';

  fetch(API_URL)
    .then(res => {
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    })
    .then(data => {
      allCards = data;
      renderCards(data);
      initCounters();
      setupSearch();
    })
    .catch(err => {
      console.error('Lỗi API:', err);
      grid.innerHTML = `
        <div style="grid-column:1/-1; text-align:center; padding:2rem; color:#e74c3c; font-family:sans-serif;">
          <p>Không thể kết nối đến server!</p>
          <p><strong>Chạy lệnh:</strong></p>
          <code style="background:#eee; padding:0.5rem 1rem; border-radius:4px; font-size:0.9rem;">
            npx json-server cards.json --port 3000
          </code>
          <br><br>
          <button onclick="location.reload()" style="padding:8px 16px; background:#e74c3c; color:white; border:none; border-radius:4px; cursor:pointer;">
            Thử lại
          </button>
        </div>`;
    });

  // === 2. RENDER CARDS ===
  function renderCards(cards) {
    if (!cards.length) {
      grid.innerHTML = '<p style="grid-column:1/-1; text-align:center; color:#95a5a6; padding:2rem;">Không có giao diện nào.</p>';
      return;
    }

    const fragment = document.createDocumentFragment();
    cards.forEach(card => {
      const el = document.createElement('div');
      el.className = 'template-card';
      el.innerHTML = `
        <div class="template-card__thumb">
          <img src="${escape(card.image)}" alt="${escape(card.title)}" loading="lazy"
               onerror="this.src='https://via.placeholder.com/300x200/f0f0f0/999?text=No+Image';">
          ${card.badge ? `<span class="badge">${escape(card.badge)}</span>` : ''}
        </div>
        <div class="template-card__body">
          <h3>${escape(card.title)}</h3>
          <div class="tags">
            ${card.tags.map(tag => `<span class="tag">${escape(tag)}</span>`).join('')}
          </div>
        </div>
      `;
      fragment.appendChild(el);
    });
    grid.innerHTML = '';
    grid.appendChild(fragment);
  }

  // === 3. TÌM KIẾM ===
  function setupSearch() {
    searchInput.addEventListener('input', () => {
      const q = searchInput.value.toLowerCase().trim();
      const filtered = allCards.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.tags.some(t => t.toLowerCase().includes(q))
      );
      renderCards(filtered);
    });
  }

  // === 4. COUNTER ===
  function initCounters() {
    const stats = document.querySelector('.stats');
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        startCounters();
        observer.unobserve(stats);
      }
    }, { threshold: 0.5 });
    observer.observe(stats);
  }

  function startCounters() {
    counters.forEach(counter => {
      if (counter.dataset.done) return;
      const isGiao = counter.closest('.stat')?.querySelector('.stat__label')?.textContent.includes('Giao');
      const target = isGiao ? 400 : 60000;
      let current = 0;
      const step = target / 60;

      const tick = () => {
        current += step;
        if (current >= target) {
          counter.textContent = target.toLocaleString('vi-VN');
          counter.dataset.done = 'true';
        } else {
          counter.textContent = Math.floor(current).toLocaleString('vi-VN');
          requestAnimationFrame(tick);
        }
      };
      requestAnimationFrame(tick);
    });
  }

  // === UTILS ===
  function escape(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }
});
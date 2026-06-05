// ── 팔로우 버튼 토글 ──────────────────────────────────────
function initFollowButtons() {
  document.querySelectorAll('.follow-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.classList.toggle('following');
      btn.textContent = btn.classList.contains('following') ? '팔로잉' : '팔로우';
    });
  });
}

// ── 장바구니 버튼 ─────────────────────────────────────────
function initCartButtons() {
  document.querySelectorAll('.cart-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      btn.textContent = '✓';
      btn.style.background = '#FFE135';
      showToast('장바구니에 담았어요 🛒');
      setTimeout(() => {
        btn.textContent = '🛒';
        btn.style.background = 'var(--g)';
      }, 1500);
    });
  });
}

// ── 토스트 메시지 ─────────────────────────────────────────
function showToast(msg) {
  const existing = document.querySelector('.toast');
  if (existing) existing.remove();
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position: fixed; bottom: 90px; left: 50%; transform: translateX(-50%);
    background: #1a1a1a; color: #fff; padding: 10px 20px;
    border-radius: 99px; font-size: 13px; font-weight: 700;
    z-index: 9999; white-space: nowrap;
    animation: toastIn 0.25s ease, toastOut 0.25s ease 1.5s forwards;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 2000);
}

// ── 검색바 포커스 ─────────────────────────────────────────
function initSearchBar() {
  const bar = document.querySelector('.search-bar');
  if (!bar) return;
  bar.addEventListener('click', () => {
    showToast('검색 기능은 준비 중이에요 🔍');
  });
}

// ── 카테고리 칩 ──────────────────────────────────────────
function initCategoryChips() {
  document.querySelectorAll('.cat-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.cat-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });
}

// ── 슬라이더 (리뷰 작성) ─────────────────────────────────
function initSliders() {
  document.querySelectorAll('.quality-slider').forEach(slider => {
    const input = slider.querySelector('input[type=range]');
    const fill  = slider.querySelector('.slider-fill');
    const val   = slider.querySelector('.slider-value');
    if (!input) return;
    function update() {
      const pct = ((input.value - input.min) / (input.max - input.min)) * 100;
      fill.style.width = pct + '%';
      val.textContent  = input.value;
    }
    input.addEventListener('input', update);
    update();
  });
}

// ── 공통 초기화 ──────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initFollowButtons();
  initCartButtons();
  initSearchBar();
  initCategoryChips();
  initSliders();
});

// toast 애니메이션
const style = document.createElement('style');
style.textContent = `
  @keyframes toastIn  { from { opacity:0; transform:translateX(-50%) translateY(10px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }
  @keyframes toastOut { from { opacity:1; } to { opacity:0; } }
`;
document.head.appendChild(style);

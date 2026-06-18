/**
 * 随机旅行生成器 - 主逻辑
 * Fisher-Yates 洗牌算法 + localStorage 持久化
 */

// === 状态 ===
let currentCity = null;
let recentIds = []; // 最近抽过的ID，用于去重

// === 筛选状态 ===
const filters = {
  scope: 'domestic',      // domestic | international
  region: 'all',
  budgets: [],            // 多选
  tags: [],               // 多选
  days: null              // short | medium | long | null
};

// === 初始化 ===
document.addEventListener('DOMContentLoaded', () => {
  initFilters();
  initTabs();
  updatePoolInfo();
});

// === Tab 切换 ===
function initTabs() {
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      document.getElementById('page-' + tab.dataset.tab).classList.add('active');

      if (tab.dataset.tab === 'wishlist') renderWishlist();
      if (tab.dataset.tab === 'history') renderHistory();
    });
  });
}

// === 筛选初始化 ===
function initFilters() {
  // 范围切换
  document.querySelectorAll('.scope-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.scope-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filters.scope = btn.dataset.scope;
      filters.region = 'all';
      renderRegionTags();
      updatePoolInfo();
    });
  });

  renderRegionTags();
  renderTypeTags();
  renderDaysTags();

  // 预算标签
  document.querySelectorAll('#budget-tags .filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      tag.classList.toggle('active');
      const val = tag.dataset.budget;
      if (filters.budgets.includes(val)) {
        filters.budgets = filters.budgets.filter(b => b !== val);
      } else {
        filters.budgets.push(val);
      }
      updatePoolInfo();
    });
  });
}

function renderRegionTags() {
  const container = document.getElementById('region-tags');
  const regions = filters.scope === 'domestic' ? REGIONS.domestic : REGIONS.international;
  container.innerHTML = regions.map(r =>
    `<button class="filter-tag ${r.key === filters.region ? 'active' : ''}" data-region="${r.key}">${r.label}</button>`
  ).join('');
  container.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      container.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
      tag.classList.add('active');
      filters.region = tag.dataset.region;
      updatePoolInfo();
    });
  });
}

function renderTypeTags() {
  const container = document.getElementById('type-tags');
  container.innerHTML = TAG_OPTIONS.map(t =>
    `<button class="filter-tag" data-tag="${t}">${t}</button>`
  ).join('');
  container.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      tag.classList.toggle('active');
      const val = tag.dataset.tag;
      if (filters.tags.includes(val)) {
        filters.tags = filters.tags.filter(t => t !== val);
      } else {
        filters.tags.push(val);
      }
      updatePoolInfo();
    });
  });
}

function renderDaysTags() {
  const container = document.getElementById('days-tags');
  container.innerHTML = DAYS_OPTIONS.map(d =>
    `<button class="filter-tag" data-days="${d.key}">${d.label}</button>`
  ).join('');
  container.querySelectorAll('.filter-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      const wasActive = tag.classList.contains('active');
      container.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
      if (!wasActive) {
        tag.classList.add('active');
        filters.days = tag.dataset.days;
      } else {
        filters.days = null;
      }
      updatePoolInfo();
    });
  });
}

// === 候选池计算 ===
function getFilteredPool() {
  return CITY_DATA.filter(city => {
    // 范围
    if (filters.scope === 'domestic' && city.international) return false;
    if (filters.scope === 'international' && !city.international) return false;

    // 区域
    if (filters.region !== 'all' && city.region !== filters.region) return false;

    // 预算
    if (filters.budgets.length > 0 && !filters.budgets.includes(city.budget_level)) return false;

    // 旅行类型
    if (filters.tags.length > 0 && !filters.tags.some(t => city.tags.includes(t))) return false;

    // 天数
    if (filters.days) {
      const range = DAYS_OPTIONS.find(d => d.key === filters.days);
      if (range && (city.recommend_days < range.min || city.recommend_days > range.max)) return false;
    }

    return true;
  });
}

function updatePoolInfo() {
  const pool = getFilteredPool();
  document.getElementById('pool-info').textContent = `候选池：${pool.length} 个城市`;
}

// === 重置筛选 ===
function resetFilters() {
  filters.region = 'all';
  filters.budgets = [];
  filters.tags = [];
  filters.days = null;

  document.querySelectorAll('.filter-tag').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('#region-tags .filter-tag').forEach((t, i) => {
    if (i === 0) t.classList.add('active');
  });
  document.getElementById('pool-info').textContent = `候选池：${CITY_DATA.length} 个城市`;
  updatePoolInfo();
}

// === Fisher-Yates 洗牌随机 ===
function fisherYatesShuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// === 随机抽取 ===
function drawRandom() {
  const pool = getFilteredPool();
  if (pool.length === 0) {
    showToast('没有符合条件的城市，试试放宽筛选');
    return;
  }

  // 去重：如果候选池足够大，排除最近抽过的
  let candidates = pool.filter(c => !recentIds.includes(c.id));
  if (candidates.length === 0) {
    recentIds = [];
    candidates = pool;
  }

  // 随机选一个
  const shuffled = fisherYatesShuffle(candidates);
  currentCity = shuffled[0];

  // 记录去重
  recentIds.push(currentCity.id);
  if (recentIds.length > Math.min(5, pool.length - 1)) recentIds.shift();

  // 记录历史
  addToHistory(currentCity);

  // 播放动画
  const btn = document.getElementById('draw-btn');
  btn.classList.add('spinning');
  setTimeout(() => btn.classList.remove('spinning'), 800);

  // 渲染结果
  renderResult(currentCity);
}

// === 渲染结果卡片 ===
function renderResult(city) {
  const section = document.getElementById('result-section');
  const card = document.getElementById('result-card');

  const isWishlisted = getWishlist().some(w => w.id === city.id);

  card.innerHTML = `
    <div class="city-header">
      <div class="city-name">${city.name}</div>
      <div class="city-sub">${city.country === '中国' ? city.region : city.country + ' · ' + city.region}</div>
      <div class="city-desc">${city.description}</div>
      <div class="city-tags">
        ${city.tags.map(t => `<span class="city-tag">${t}</span>`).join('')}
      </div>
      <span class="budget-badge ${city.budget_level}">${city.budget_level}</span>
    </div>

    <div class="info-grid">
      <div class="info-item">
        <div class="info-value">${city.recommend_days}天</div>
        <div class="info-label">建议游玩</div>
      </div>
      <div class="info-item">
        <div class="info-value">¥${city.budget.low}-${city.budget.high}</div>
        <div class="info-label">3天预算</div>
      </div>
      <div class="info-item">
        <div class="info-value">${city.best_season}</div>
        <div class="info-label">最佳时节</div>
      </div>
    </div>

    <div class="section-block">
      <div class="section-title">🏛️ 必去景点</div>
      ${city.attractions.map(a => `
        <div class="attraction-item">
          <div class="attraction-header">
            <span class="attraction-name">${a.name}</span>
            <span class="attraction-ticket">${a.ticket}</span>
          </div>
          <div class="attraction-meta">⏱ ${a.duration}</div>
          <div class="attraction-tip">💡 ${a.tip}</div>
        </div>
      `).join('')}
    </div>

    <div class="section-block">
      <div class="section-title">🍜 特色美食</div>
      ${city.foods.map(f => `
        <div class="food-item">
          <div>
            <div class="food-name">${f.name}</div>
            <div class="food-area">📍 ${f.area}</div>
          </div>
          <div class="food-price">${f.price}</div>
        </div>
      `).join('')}
    </div>

    <div class="section-block">
      <div class="section-title">💰 预算参考（3天2晚/人）</div>
      <div style="text-align:center;margin-bottom:10px">
        <span style="font-size:24px;font-weight:800;color:var(--primary)">¥${city.budget.low} - ${city.budget.high}</span>
      </div>
      <div class="budget-breakdown">
        <div class="budget-item"><div class="budget-item-label">🏨 住宿</div><div class="budget-item-value">${city.budget.breakdown.hotel}</div></div>
        <div class="budget-item"><div class="budget-item-label">🍜 餐饮</div><div class="budget-item-value">${city.budget.breakdown.food}</div></div>
        <div class="budget-item"><div class="budget-item-label">🚗 交通</div><div class="budget-item-value">${city.budget.breakdown.traffic}</div></div>
        <div class="budget-item"><div class="budget-item-label">🎫 门票</div><div class="budget-item-value">${city.budget.breakdown.ticket}</div></div>
      </div>
    </div>

    ${city.itinerary ? `
    <div class="section-block">
      <div class="section-title">📅 简易行程</div>
      ${city.itinerary.map(d => `
        <div class="itinerary-day">
          <div class="itinerary-label">Day ${d.day}</div>
          <div class="itinerary-plan">${d.plan}</div>
        </div>
      `).join('')}
    </div>
    ` : ''}
  `;

  section.classList.remove('hidden');
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// === 复制攻略 ===
function copyResult() {
  if (!currentCity) return;
  const c = currentCity;
  let text = `🎲 随机旅行目的地：${c.name}\n`;
  text += `${c.description}\n`;
  text += `标签：${c.tags.join('、')}\n`;
  text += `建议游玩：${c.recommend_days}天 | 最佳时节：${c.best_season}\n`;
  text += `预算参考：¥${c.budget.low}-${c.budget.high}/3天\n\n`;
  text += `🏛️ 景点：\n`;
  c.attractions.forEach(a => text += `  · ${a.name}（${a.ticket}，${a.duration}）${a.tip}\n`);
  text += `\n🍜 美食：\n`;
  c.foods.forEach(f => text += `  · ${f.name} ${f.price} @ ${f.area}\n`);
  if (c.itinerary) {
    text += `\n📅 行程：\n`;
    c.itinerary.forEach(d => text += `  Day ${d.day}：${d.plan}\n`);
  }
  text += `\n— 来自随机旅行生成器 🎲`;

  navigator.clipboard.writeText(text).then(() => showToast('已复制到剪贴板 📋'));
}

// === 收藏（心愿单） ===
function getWishlist() {
  try { return JSON.parse(localStorage.getItem('travel_wishlist') || '[]'); } catch { return []; }
}
function saveWishlist(list) {
  localStorage.setItem('travel_wishlist', JSON.stringify(list));
}
function toggleWishlist() {
  if (!currentCity) return;
  const list = getWishlist();
  const idx = list.findIndex(w => w.id === currentCity.id);
  if (idx >= 0) {
    list.splice(idx, 1);
    showToast('已移出心愿单');
  } else {
    list.unshift({ id: currentCity.id, name: currentCity.name, region: currentCity.region, country: currentCity.country, tags: currentCity.tags, addedAt: Date.now() });
    showToast('已加入心愿单 ❤️');
  }
  saveWishlist(list);
}
function renderWishlist() {
  const list = getWishlist();
  const container = document.getElementById('wishlist-content');
  if (list.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">💝</div><div class="empty-text">还没有收藏，去抽取页面添加吧</div></div>';
    return;
  }
  container.innerHTML = list.map(item => `
    <div class="list-item" onclick="viewCityById('${item.id}')">
      <div class="list-item-info">
        <div class="list-item-name">${item.name}</div>
        <div class="list-item-sub">${item.country === '中国' ? item.region : item.country} · ${item.tags?.join('、') || ''}</div>
      </div>
      <button class="remove-btn" onclick="event.stopPropagation();removeFromWishlist('${item.id}')">移除</button>
    </div>
  `).join('');
}
function removeFromWishlist(id) {
  const list = getWishlist().filter(w => w.id !== id);
  saveWishlist(list);
  renderWishlist();
  showToast('已移除');
}
function clearWishlist() {
  if (getWishlist().length === 0) return;
  localStorage.removeItem('travel_wishlist');
  renderWishlist();
  showToast('已清空');
}

// === 历史记录 ===
function getHistory() {
  try { return JSON.parse(localStorage.getItem('travel_history') || '[]'); } catch { return []; }
}
function addToHistory(city) {
  const history = getHistory();
  // 避免连续重复
  if (history.length > 0 && history[0].id === city.id) return;
  history.unshift({ id: city.id, name: city.name, region: city.region, country: city.country, tags: city.tags, drawnAt: Date.now() });
  if (history.length > 50) history.pop();
  localStorage.setItem('travel_history', JSON.stringify(history));
}
function renderHistory() {
  const history = getHistory();
  const container = document.getElementById('history-content');
  if (history.length === 0) {
    container.innerHTML = '<div class="empty-state"><div class="empty-icon">📜</div><div class="empty-text">还没有抽取记录</div></div>';
    return;
  }
  container.innerHTML = history.map(item => {
    const date = new Date(item.drawnAt);
    const dateStr = `${date.getMonth()+1}/${date.getDate()} ${date.getHours()}:${String(date.getMinutes()).padStart(2,'0')}`;
    return `
      <div class="list-item" onclick="viewCityById('${item.id}')">
        <div class="list-item-info">
          <div class="list-item-name">${item.name}</div>
          <div class="list-item-sub">${item.country === '中国' ? item.region : item.country} · ${dateStr}</div>
        </div>
      </div>
    `;
  }).join('');
}
function clearHistory() {
  if (getHistory().length === 0) return;
  localStorage.removeItem('travel_history');
  recentIds = [];
  renderHistory();
  showToast('已清空');
}

// === 城市详情查看 ===
function viewCityById(id) {
  const city = CITY_DATA.find(c => c.id === id);
  if (!city) return;
  currentCity = city;
  // 切换到首页
  document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelector('[data-tab="home"]').classList.add('active');
  document.getElementById('page-home').classList.add('active');
  renderResult(city);
}

// === 搜索 ===
function searchCity() {
  document.getElementById('search-modal').classList.remove('hidden');
  document.getElementById('search-input').value = '';
  document.getElementById('search-input').focus();
  document.getElementById('search-results').innerHTML = '';
}
function closeSearch() {
  document.getElementById('search-modal').classList.add('hidden');
}
function onSearchInput() {
  const keyword = document.getElementById('search-input').value.trim().toLowerCase();
  const container = document.getElementById('search-results');
  if (!keyword) { container.innerHTML = ''; return; }
  const results = CITY_DATA.filter(c =>
    c.name.toLowerCase().includes(keyword) ||
    c.description.toLowerCase().includes(keyword) ||
    c.tags.some(t => t.includes(keyword))
  );
  if (results.length === 0) {
    container.innerHTML = '<div class="empty-state" style="padding:20px"><div class="empty-text">未找到相关城市</div></div>';
    return;
  }
  container.innerHTML = results.map(c => `
    <div class="search-result-item" onclick="selectSearchResult('${c.id}')">
      <div class="search-result-name">${c.name} ${c.country !== '中国' ? '· ' + c.country : ''}</div>
      <div class="search-result-desc">${c.description}</div>
    </div>
  `).join('');
}
function selectSearchResult(id) {
  closeSearch();
  viewCityById(id);
}

// === Toast ===
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.remove('hidden');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.add('hidden'), 2000);
}

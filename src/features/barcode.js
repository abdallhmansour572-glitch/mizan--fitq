import { store } from '../state/store.js';
import { DEFAULT_FOODS_DB, filterFoods } from '../data/foods-db.js';
import { addScaledFoodToDate, escapeHtml } from './nutrition.js';

export function createBarcodeAndFoodsController({ dom, getActiveDate, onNavigateTab }) {
  let scanner = null;
  let isRunning = false;

  const combinedFoods = () => [...store.state.customFoods, ...DEFAULT_FOODS_DB];

  function renderFoodsList() {
    const all = combinedFoods();
    dom.foodsCountPill.textContent = `${all.length} صنف`;

    const matches = filterFoods(all, {
      query: dom.foodSearchInput.value || '',
      category: dom.foodCategorySelect.value
    });

    if (!matches.length) {
      dom.foodsList.innerHTML = '<p class="empty-state">لا توجد أصناف مطابقة.</p>';
      return;
    }

    dom.foodsList.innerHTML = matches
      .map(
        (item, idx) => `
        <div class="item-card">
          <div>
            <strong>${escapeHtml(item.name)}</strong>
            <small class="muted">${escapeHtml(item.unit)} — ${item.cal} سعرة | ب: ${item.p}غ | ك: ${item.c}غ | د: ${item.f}غ</small>
          </div>
          <div class="food-row-ctrl" style="display:flex;align-items:center;gap:6px;">
            <input type="number" min="0.25" step="0.25" value="1" class="qty-input" id="f-qty-${idx}" />
            <button type="button" class="btn btn-primary btn-sm" data-add-food="${idx}">+ أضف</button>
          </div>
        </div>`
      )
      .join('');

    dom.foodsList.querySelectorAll('[data-add-food]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = Number(btn.dataset.addFood);
        const qty = document.getElementById(`f-qty-${index}`)?.value || 1;
        addScaledFoodToDate(matches[index], qty, getActiveDate());
        onNavigateTab('dashboard');
      });
    });
  }

  function renderCachedBarcodes() {
    const entries = Object.entries(store.state.barcodeCache || {});
    dom.barcodeCachePill.textContent = `${entries.length} ممسوح`;

    if (!entries.length) {
      dom.cachedBarcodesList.innerHTML = '<p class="empty-state">لا توجد منتجات ممسوحة محفوظة بعد.</p>';
      return;
    }

    dom.cachedBarcodesList.innerHTML = entries
      .slice(0, 15)
      .map(
        ([code, prod]) => `
        <div class="item-card">
          <div>
            <strong>${escapeHtml(prod.name)}</strong>
            <small class="muted">باركود: ${escapeHtml(code)} — لكل 100غ: ${prod.cal} سعرة | ب: ${prod.p}غ</small>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-use-cached="${escapeHtml(code)}">اختيار</button>
        </div>`
      )
      .join('');

    dom.cachedBarcodesList.querySelectorAll('[data-use-cached]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.dataset.useCached;
        dom.barcodeManualInput.value = code;
        presentProductCard(code, store.state.barcodeCache[code]);
      });
    });
  }

  function presentProductCard(code, prod) {
    dom.barcodeResultPanel.classList.remove('hidden');
    dom.barcodeResultPanel.innerHTML = `
      <h3>${escapeHtml(prod.name)}</h3>
      <p class="muted">لكل 100غ: ${prod.cal} سعرة | ب: ${prod.p}غ | ك: ${prod.c}غ | د: ${prod.f}غ</p>
      <div class="inline-row">
        <input type="number" id="scanGramsInput" value="100" min="10" step="10" class="qty-input" style="width:92px" />
        <span class="muted" style="align-self:center;">غرام</span>
        <button type="button" id="confirmAddScanBtn" class="btn btn-primary">إضافة لليوم</button>
      </div>`;

    document.getElementById('confirmAddScanBtn').addEventListener('click', () => {
      const grams = Number(document.getElementById('scanGramsInput').value) || 100;
      const factor = grams / 100;
      addScaledFoodToDate(
        {
          name: `${prod.name} (${grams}غ)`,
          cal: prod.cal * factor,
          p: prod.p * factor,
          c: prod.c * factor,
          f: prod.f * factor
        },
        1,
        getActiveDate()
      );
      onNavigateTab('dashboard');
    });
  }

  async function lookupBarcode(code) {
    const cleanCode = code.trim();
    if (!cleanCode) return;

    if (store.state.barcodeCache?.[cleanCode]) {
      presentProductCard(cleanCode, store.state.barcodeCache[cleanCode]);
      return;
    }

    dom.barcodeResultPanel.classList.remove('hidden');
    dom.barcodeResultPanel.innerHTML = `<p>جاري البحث عن الباركود <strong>${escapeHtml(cleanCode)}</strong>...</p>`;

    try {
      const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(cleanCode)}.json`);
      const data = await res.json();

      if (data.status !== 1 || !data.product) {
        dom.barcodeResultPanel.innerHTML = '<p>المنتج غير موجود في قاعدة Open Food Facts. يمكنك إضافته كصنف مخصص.</p>';
        return;
      }

      const p = data.product;
      const n = p.nutriments ?? {};
      const prod = {
        name: p.product_name_ar || p.product_name || `منتج (${cleanCode})`,
        cal: Math.round(Number(n['energy-kcal_100g'] || n['energy-kcal'] || 0)),
        p: Number(Number(n.proteins_100g || 0).toFixed(1)),
        c: Number(Number(n.carbohydrates_100g || 0).toFixed(1)),
        f: Number(Number(n.fat_100g || 0).toFixed(1))
      };

      store.update(
        (s) => {
          s.barcodeCache[cleanCode] = prod;
        },
        { syncCloud: true }
      );
      renderCachedBarcodes();
      presentProductCard(cleanCode, prod);
    } catch {
      dom.barcodeResultPanel.innerHTML = '<p>تعذر الاتصال بالإنترنت لجلب بيانات المنتج.</p>';
    }
  }

  async function startCamera() {
    if (isRunning || typeof Html5Qrcode === 'undefined') return;
    try {
      scanner = new Html5Qrcode('qrReader');
      await scanner.start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 240, height: 150 } },
        async (decoded) => {
          await stopCamera();
          dom.barcodeManualInput.value = decoded;
          lookupBarcode(decoded);
        },
        () => {}
      );
      isRunning = true;
      dom.startCamBtn.disabled = true;
      dom.stopCamBtn.disabled = false;
    } catch {
      alert('تعذر تشغيل الكاميرا. تأكد من صلاحية الكاميرا أو أدخل الرقم يدوياً.');
    }
  }

  async function stopCamera() {
    if (scanner && isRunning) {
      try {
        await scanner.stop();
        scanner.clear();
      } catch {}
    }
    isRunning = false;
    dom.startCamBtn.disabled = false;
    dom.stopCamBtn.disabled = true;
  }

  function bindEvents() {
    dom.foodSearchInput?.addEventListener('input', renderFoodsList);
    dom.foodCategorySelect?.addEventListener('change', renderFoodsList);

    dom.customFoodForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const item = {
        id: `custom_${Date.now()}`,
        name: document.getElementById('cfName').value.trim(),
        unit: document.getElementById('cfUnit').value.trim(),
        category: 'custom',
        cal: Number(document.getElementById('cfCal').value) || 0,
        p: Number(document.getElementById('cfP').value) || 0,
        c: Number(document.getElementById('cfC').value) || 0,
        f: Number(document.getElementById('cfF').value) || 0
      };
      store.update(
        (s) => {
          s.customFoods.unshift(item);
        },
        { syncCloud: true }
      );
      addScaledFoodToDate(item, 1, getActiveDate());
      e.target.reset();
      renderFoodsList();
      onNavigateTab('dashboard');
    });

    dom.startCamBtn?.addEventListener('click', startCamera);
    dom.stopCamBtn?.addEventListener('click', stopCamera);
    dom.lookupBarcodeBtn?.addEventListener('click', () => lookupBarcode(dom.barcodeManualInput.value));
  }

  return { renderFoodsList, renderCachedBarcodes, stopCamera, bindEvents };
}

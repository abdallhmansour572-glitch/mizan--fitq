import { store } from '../state/store.js';
import { escapeHtml } from './nutrition.js';

export function createHistoryExportController({ dom, onSelectDate }) {
  function renderHistory() {
    const dates = Object.keys(store.state.days || {}).sort().reverse();
    if (!dates.length) {
      dom.historyList.innerHTML = '<p class="empty-state">لا يوجد سجل محفوظ بعد.</p>';
      return;
    }

    dom.historyList.innerHTML = dates
      .map((d) => {
        const day = store.state.days[d];
        const cal = Math.round((day.meals || []).reduce((acc, m) => acc + (Number(m.cal) || 0), 0));
        const prot = (day.meals || []).reduce((acc, m) => acc + (Number(m.p) || 0), 0).toFixed(1);
        return `
          <div class="item-card">
            <div>
              <strong>${escapeHtml(d)}</strong>
              <small class="muted">${cal} سعرة | بروتين: ${prot}غ | ماء: ${day.water || 0} مل | خطوات: ${day.steps || 0}</small>
            </div>
            <button type="button" class="btn btn-secondary btn-sm" data-jump-date="${escapeHtml(d)}">فتح</button>
          </div>`;
      })
      .join('');

    dom.historyList.querySelectorAll('[data-jump-date]').forEach((btn) => {
      btn.addEventListener('click', () => onSelectDate(btn.dataset.jumpDate));
    });
  }

  function exportCsv() {
    const rows = [['Date', 'Calories', 'Protein_g', 'Carbs_g', 'Fat_g', 'Water_ml', 'Steps']];
    const dates = Object.keys(store.state.days || {}).sort();

    dates.forEach((d) => {
      const day = store.state.days[d];
      const cal = Math.round((day.meals || []).reduce((s, m) => s + (Number(m.cal) || 0), 0));
      const p = Number((day.meals || []).reduce((s, m) => s + (Number(m.p) || 0), 0)).toFixed(1);
      const c = Number((day.meals || []).reduce((s, m) => s + (Number(m.c) || 0), 0)).toFixed(1);
      const f = Number((day.meals || []).reduce((s, m) => s + (Number(m.f) || 0), 0)).toFixed(1);
      rows.push([d, cal, p, c, f, day.water || 0, day.steps || 0]);
    });

    const csvContent = '\uFEFF' + rows.map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mizan-fit-report-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportJsonBackup() {
    const blob = new Blob([JSON.stringify(store.state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mizan-fit-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function bindEvents({ onAfterImport }) {
    dom.exportCsvBtn?.addEventListener('click', exportCsv);
    dom.printReportBtn?.addEventListener('click', () => window.print());
    dom.exportJsonBtn?.addEventListener('click', exportJsonBackup);

    dom.importJsonInput?.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          store.replaceState(parsed, { syncCloud: true });
          onAfterImport?.();
          alert('تم استيراد النسخة الاحتياطية بنجاح.');
        } catch {
          alert('ملف JSON غير صالح.');
        }
      };
      reader.readAsText(file);
    });
  }

  return { renderHistory, bindEvents };
}

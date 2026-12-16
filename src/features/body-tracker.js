import { store } from '../state/store.js';
import { buildBodyInsights, buildChartSeries, computeBodyDelta } from '../analytics/body-engine.js';
import { escapeHtml } from './nutrition.js';

export function createBodyTrackerController({ dom }) {
  let chart = null;

  function renderDeltaElement(el, deltaObj) {
    if (!el) return;
    if (!deltaObj) {
      el.textContent = '';
      el.className = '';
      return;
    }
    el.textContent = deltaObj.text;
    el.className = deltaObj.tone === 'good' ? 'delta-up-good' : deltaObj.tone === 'warn' ? 'delta-warn' : 'muted';
  }

  function renderChart(scans) {
    if (!dom.bodyChartCanvas || typeof Chart === 'undefined') return;
    chart?.destroy();
    const series = buildChartSeries(scans);

    chart = new Chart(dom.bodyChartCanvas, {
      type: 'line',
      data: {
        labels: series.labels,
        datasets: [
          {
            label: 'الوزن (كغم)',
            data: series.weight,
            borderColor: '#eab308',
            backgroundColor: 'rgba(234, 179, 8, 0.14)',
            tension: 0.3
          },
          {
            label: 'العضل SMM (كغم)',
            data: series.muscle,
            borderColor: '#22c55e',
            backgroundColor: 'rgba(34, 197, 94, 0.14)',
            tension: 0.3
          },
          {
            label: 'الدهون (%)',
            data: series.fatPct,
            borderColor: '#f59e0b',
            backgroundColor: 'rgba(245, 158, 11, 0.14)',
            tension: 0.3
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#f8fafc', font: { family: 'Cairo' } } } },
        scales: {
          x: { ticks: { color: '#94a3b8' }, grid: { color: '#23314f' } },
          y: { ticks: { color: '#94a3b8' }, grid: { color: '#23314f' } }
        }
      }
    });
  }

  function renderBody() {
    const scans = store.state.bodyScans || [];
    dom.bodyScansPill.textContent = `${scans.length} فحص`;

    if (scans.length > 0) {
      const latest = scans.at(-1);
      const prev = scans.length > 1 ? scans.at(-2) : null;

      dom.kpiWeight.textContent = latest.weight != null ? `${latest.weight} كغم` : '-';
      dom.kpiFat.textContent = latest.fatPct != null ? `${latest.fatPct}%` : '-';
      dom.kpiMuscle.textContent = latest.muscle != null ? `${latest.muscle} كغم` : '-';
      dom.kpiVisceral.textContent = latest.visceral != null ? `${latest.visceral}` : '-';

      renderDeltaElement(dom.kpiWeightDelta, prev ? computeBodyDelta(latest.weight, prev.weight, ' كغم', true) : null);
      renderDeltaElement(dom.kpiFatDelta, prev ? computeBodyDelta(latest.fatPct, prev.fatPct, '%', true) : null);
      renderDeltaElement(dom.kpiMuscleDelta, prev ? computeBodyDelta(latest.muscle, prev.muscle, ' كغم', false) : null);
      renderDeltaElement(dom.kpiVisceralDelta, prev ? computeBodyDelta(latest.visceral, prev.visceral, '', true) : null);
    }

    dom.bodyInsightsBox.textContent = buildBodyInsights(scans);

    if (!scans.length) {
      dom.bodyScansList.innerHTML = '<p class="empty-state">لم يتم تسجيل أي فحوصات بعد.</p>';
    } else {
      dom.bodyScansList.innerHTML = [...scans]
        .reverse()
        .map(
          (s) => `
          <div class="item-card">
            <div>
              <strong>${escapeHtml(s.date)} — الوزن: ${s.weight} كغم</strong>
              <small class="muted">دهون: ${s.fatPct ?? '-'}% | عضل SMM: ${s.muscle ?? '-'} كغم | حشوية: ${s.visceral ?? '-'}${s.note ? ` | ${escapeHtml(s.note)}` : ''}</small>
            </div>
            <button type="button" class="btn btn-secondary btn-sm is-danger" data-del-body="${escapeHtml(s.id)}">حذف</button>
          </div>`
        )
        .join('');

      dom.bodyScansList.querySelectorAll('[data-del-body]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.delBody;
          store.update(
            (s) => {
              s.bodyScans = s.bodyScans.filter((item) => item.id !== id);
            },
            { syncCloud: true }
          );
          renderBody();
        });
      });
    }

    renderChart(scans);
  }

  function bindEvents() {
    dom.bodyScanForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const fatVal = document.getElementById('scanFatInput').value;
      const musVal = document.getElementById('scanMuscleInput').value;
      const visVal = document.getElementById('scanVisceralInput').value;

      const scan = {
        id: `scan_${Date.now()}`,
        date: dom.scanDateInput.value,
        weight: Number(document.getElementById('scanWeightInput').value),
        fatPct: fatVal !== '' ? Number(fatVal) : null,
        muscle: musVal !== '' ? Number(musVal) : null,
        visceral: visVal !== '' ? Number(visVal) : null,
        note: document.getElementById('scanNoteInput').value.trim()
      };

      store.update(
        (s) => {
          s.bodyScans.push(scan);
          s.bodyScans.sort((a, b) => a.date.localeCompare(b.date));
        },
        { syncCloud: true }
      );

      e.target.reset();
      dom.scanDateInput.value = new Date().toISOString().split('T')[0];
      renderBody();
    });
  }

  return { renderBody, bindEvents };
}

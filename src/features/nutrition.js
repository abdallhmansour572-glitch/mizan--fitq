import { store } from '../state/store.js';
import { scaleFood } from '../data/foods-db.js';

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function setProgressWidth(el, current, goal) {
  if (!el) return;
  const pct = goal > 0 ? Math.min(100, Math.max(0, (current / goal) * 100)) : 0;
  el.style.width = `${pct}%`;
}

export function addScaledFoodToDate(food, qty, dateKey) {
  const scaled = scaleFood(food, qty);
  store.update(
    (s) => {
      const day = s.days[dateKey] ?? { meals: [], water: 0, steps: 0 };
      day.meals.push(scaled);
      s.days[dateKey] = day;
    },
    { syncCloud: true }
  );
}

export function createNutritionController({ dom, getActiveDate, onNavigateTab }) {
  function renderDashboard() {
    const activeDate = getActiveDate();
    const day = store.ensureDay(activeDate);
    const { calories: goalCal, protein: goalP, carbs: goalC, fat: goalF, water: goalW, steps: goalS } = store.state.goals;

    const sum = day.meals.reduce(
      (acc, m) => {
        acc.cal += Number(m.cal) || 0;
        acc.p += Number(m.p) || 0;
        acc.c += Number(m.c) || 0;
        acc.f += Number(m.f) || 0;
        return acc;
      },
      { cal: 0, p: 0, c: 0, f: 0 }
    );

    const walkBurn = Math.round((day.steps || 0) * 0.04);
    const remaining = Math.round(goalCal - sum.cal + walkBurn);

    dom.consumedCalories.textContent = Math.round(sum.cal);
    dom.goalCaloriesDisplay.textContent = goalCal;
    dom.burnedCaloriesText.textContent = walkBurn;
    dom.remainingCaloriesPill.textContent =
      remaining >= 0 ? `المتبقي: ${remaining}` : `فائض: ${Math.abs(remaining)}`;
    setProgressWidth(dom.caloriesBar, sum.cal, goalCal);

    dom.proteinStat.textContent = `${sum.p.toFixed(1)} / ${goalP}غ`;
    dom.carbsStat.textContent = `${sum.c.toFixed(1)} / ${goalC}غ`;
    dom.fatStat.textContent = `${sum.f.toFixed(1)} / ${goalF}غ`;
    setProgressWidth(dom.proteinBar, sum.p, goalP);
    setProgressWidth(dom.carbsBar, sum.c, goalC);
    setProgressWidth(dom.fatBar, sum.f, goalF);

    dom.waterStat.textContent = day.water || 0;
    dom.waterGoalText.textContent = goalW;
    setProgressWidth(dom.waterBar, day.water || 0, goalW);

    dom.stepsStat.textContent = day.steps || 0;
    dom.stepsGoalText.textContent = goalS;
    setProgressWidth(dom.stepsBar, day.steps || 0, goalS);

    if (!day.meals.length) {
      dom.todayMealsList.innerHTML = '<li class="empty-state">لم تسجل أي وجبة لهذا اليوم بعد.</li>';
      return;
    }

    dom.todayMealsList.innerHTML = day.meals
      .map(
        (m, idx) => `
        <li class="item-card">
          <div>
            <strong>${escapeHtml(m.name)} (${m.qty}x)</strong>
            <small class="muted">${Math.round(m.cal)} سعرة | ب: ${Number(m.p).toFixed(1)}غ | ك: ${Number(m.c).toFixed(1)}غ | د: ${Number(m.f).toFixed(1)}غ</small>
          </div>
          <button type="button" class="btn btn-secondary btn-sm is-danger" data-del-meal="${idx}">حذف</button>
        </li>`
      )
      .join('');

    dom.todayMealsList.querySelectorAll('[data-del-meal]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const index = Number(btn.dataset.delMeal);
        store.update(
          (s) => {
            s.days[activeDate]?.meals.splice(index, 1);
          },
          { syncCloud: true }
        );
        renderDashboard();
      });
    });
  }

  function renderFasting() {
    const { fasting } = store.state;
    const goalHours = store.state.goals.fastingHours || 16;

    if (!fasting.active || !fasting.startTime) {
      dom.fastingPill.textContent = 'غير نشط';
      dom.fastingClock.textContent = '00:00:00';
      dom.fastingPhaseText.textContent = `الهدف: ${goalHours} ساعة صيام`;
      dom.toggleFastingBtn.textContent = 'بدء الصيام الآن';
      setProgressWidth(dom.fastingBar, 0, goalHours);
      return;
    }

    dom.fastingPill.textContent = 'صائم الآن';
    dom.toggleFastingBtn.textContent = 'إنهاء الصيام';

    const elapsedMs = Math.max(0, Date.now() - fasting.startTime);
    const totalSec = Math.floor(elapsedMs / 1000);
    const hh = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const ss = String(totalSec % 60).padStart(2, '0');

    dom.fastingClock.textContent = `${hh}:${mm}:${ss}`;
    const hoursDone = elapsedMs / 3600000;
    setProgressWidth(dom.fastingBar, hoursDone, goalHours);

    let phase = 'مرحلة الهضم المبكرة';
    if (hoursDone >= 16) phase = 'مرحلة الصيام 16س+ (حرق الدهون / صيام ممتد)';
    else if (hoursDone >= 12) phase = 'مرحلة انخفاض الأنسولين وبداية تحول الطاقة';

    dom.fastingPhaseText.textContent =
      hoursDone >= goalHours
        ? `مكتمل (${hoursDone.toFixed(1)}س) — ${phase}`
        : `متبقي ${(goalHours - hoursDone).toFixed(1)}س — ${phase}`;
  }

  function bindEvents() {
    dom.jumpFoodsBtn?.addEventListener('click', () => onNavigateTab('foods'));

    document.querySelectorAll('[data-water]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.water);
        const dateKey = getActiveDate();
        store.update(
          (s) => {
            const d = s.days[dateKey] ?? { meals: [], water: 0, steps: 0 };
            d.water = Math.max(0, (d.water || 0) + delta);
            s.days[dateKey] = d;
          },
          { syncCloud: true }
        );
        renderDashboard();
      });
    });

    document.querySelectorAll('[data-steps]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const delta = Number(btn.dataset.steps);
        const dateKey = getActiveDate();
        store.update(
          (s) => {
            const d = s.days[dateKey] ?? { meals: [], water: 0, steps: 0 };
            d.steps = Math.max(0, (d.steps || 0) + delta);
            s.days[dateKey] = d;
          },
          { syncCloud: true }
        );
        renderDashboard();
      });
    });

    dom.setStepsBtn?.addEventListener('click', () => {
      const dateKey = getActiveDate();
      const current = store.ensureDay(dateKey).steps || 0;
      const val = prompt('أدخل إجمالي خطوات اليوم:', current);
      if (val !== null && !Number.isNaN(Number(val)) && Number(val) >= 0) {
        store.update(
          (s) => {
            const d = s.days[dateKey] ?? { meals: [], water: 0, steps: 0 };
            d.steps = Math.round(Number(val));
            s.days[dateKey] = d;
          },
          { syncCloud: true }
        );
        renderDashboard();
      }
    });

    dom.toggleFastingBtn?.addEventListener('click', () => {
      store.update(
        (s) => {
          s.fasting = s.fasting.active ? { active: false, startTime: null } : { active: true, startTime: Date.now() };
        },
        { syncCloud: true }
      );
      renderFasting();
    });

    dom.editFastingBtn?.addEventListener('click', () => {
      const hours = prompt('منذ كم ساعة بدأت الصيام؟ (مثال: 12 أو 16.5)');
      if (hours !== null && !Number.isNaN(Number(hours)) && Number(hours) >= 0) {
        store.update(
          (s) => {
            s.fasting = { active: true, startTime: Date.now() - Number(hours) * 3600000 };
          },
          { syncCloud: true }
        );
        renderFasting();
      }
    });

    setInterval(renderFasting, 1000);
  }

  return { renderDashboard, renderFasting, bindEvents };
}

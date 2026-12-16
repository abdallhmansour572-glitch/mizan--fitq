import { store } from './state/store.js';
import { calculateRecommendedTargets } from './analytics/body-engine.js';
import { createNutritionController } from './features/nutrition.js';
import { createBarcodeAndFoodsController } from './features/barcode.js';
import { createBodyTrackerController } from './features/body-tracker.js';
import { createHistoryExportController } from './features/history-export.js';
import { createCloudSyncController } from './features/cloud-sync.js';

const todayISO = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().split('T')[0];
};

function shiftDateKey(dateKey, deltaDays) {
  const dt = new Date(`${dateKey}T12:00:00`);
  dt.setDate(dt.getDate() + deltaDays);
  return dt.toISOString().split('T')[0];
}

const dom = {
  currentDateInput: document.getElementById('currentDateInput'),
  prevDayBtn: document.getElementById('prevDayBtn'),
  nextDayBtn: document.getElementById('nextDayBtn'),
  syncBadge: document.getElementById('syncBadge'),
  openSettingsBtn: document.getElementById('openSettingsBtn'),
  closeSettingsBtn: document.getElementById('closeSettingsBtn'),
  settingsDialog: document.getElementById('settingsDialog'),

  // لوحة اليوم
  consumedCalories: document.getElementById('consumedCalories'),
  goalCaloriesDisplay: document.getElementById('goalCaloriesText'),
  burnedCaloriesText: document.getElementById('burnedCaloriesText'),
  remainingCaloriesPill: document.getElementById('remainingCaloriesPill'),
  caloriesBar: document.getElementById('caloriesBar'),
  proteinStat: document.getElementById('proteinStat'),
  carbsStat: document.getElementById('carbsStat'),
  fatStat: document.getElementById('fatStat'),
  proteinBar: document.getElementById('proteinBar'),
  carbsBar: document.getElementById('carbsBar'),
  fatBar: document.getElementById('fatBar'),
  fastingPill: document.getElementById('fastingPill'),
  fastingClock: document.getElementById('fastingClock'),
  fastingPhaseText: document.getElementById('fastingPhaseText'),
  fastingBar: document.getElementById('fastingBar'),
  toggleFastingBtn: document.getElementById('toggleFastingBtn'),
  editFastingBtn: document.getElementById('editFastingBtn'),
  waterStat: document.getElementById('waterStat'),
  waterGoalText: document.getElementById('waterGoalText'),
  waterBar: document.getElementById('waterBar'),
  stepsStat: document.getElementById('stepsStat'),
  stepsGoalText: document.getElementById('stepsGoalText'),
  stepsBar: document.getElementById('stepsBar'),
  setStepsBtn: document.getElementById('setStepsBtn'),
  todayMealsList: document.getElementById('todayMealsList'),
  jumpFoodsBtn: document.getElementById('jumpFoodsBtn'),

  // الأطعمة والباركود
  foodsCountPill: document.getElementById('foodsCountPill'),
  foodSearchInput: document.getElementById('foodSearchInput'),
  foodCategorySelect: document.getElementById('foodCategorySelect'),
  foodsList: document.getElementById('foodsList'),
  customFoodForm: document.getElementById('customFoodForm'),
  barcodeCachePill: document.getElementById('barcodeCachePill'),
  startCamBtn: document.getElementById('startCamBtn'),
  stopCamBtn: document.getElementById('stopCamBtn'),
  barcodeManualInput: document.getElementById('barcodeManualInput'),
  lookupBarcodeBtn: document.getElementById('lookupBarcodeBtn'),
  barcodeResultPanel: document.getElementById('barcodeResultPanel'),
  cachedBarcodesList: document.getElementById('cachedBarcodesList'),

  // الجسم
  bodyScansPill: document.getElementById('bodyScansPill'),
  kpiWeight: document.getElementById('kpiWeight'),
  kpiFat: document.getElementById('kpiFat'),
  kpiMuscle: document.getElementById('kpiMuscle'),
  kpiVisceral: document.getElementById('kpiVisceral'),
  kpiWeightDelta: document.getElementById('kpiWeightDelta'),
  kpiFatDelta: document.getElementById('kpiFatDelta'),
  kpiMuscleDelta: document.getElementById('kpiMuscleDelta'),
  kpiVisceralDelta: document.getElementById('kpiVisceralDelta'),
  bodyInsightsBox: document.getElementById('bodyInsightsBox'),
  bodyChartCanvas: document.getElementById('bodyChartCanvas'),
  bodyScanForm: document.getElementById('bodyScanForm'),
  scanDateInput: document.getElementById('scanDateInput'),
  bodyScansList: document.getElementById('bodyScansList'),

  // السجل والتصدير
  historyList: document.getElementById('historyList'),
  exportCsvBtn: document.getElementById('exportCsvBtn'),
  printReportBtn: document.getElementById('printReportBtn'),
  exportJsonBtn: document.getElementById('exportJsonBtn'),
  importJsonInput: document.getElementById('importJsonInput'),

  // الإعدادات والحاسبة والمزامنة
  calculatorForm: document.getElementById('calculatorForm'),
  calcSex: document.getElementById('calcSex'),
  calcAge: document.getElementById('calcAge'),
  calcHeight: document.getElementById('calcHeight'),
  calcWeight: document.getElementById('calcWeight'),
  calcGoalMode: document.getElementById('calcGoalMode'),
  goalsForm: document.getElementById('goalsForm'),
  goalCalInput: document.getElementById('goalCalInput'),
  goalPInput: document.getElementById('goalPInput'),
  goalCInput: document.getElementById('goalCInput'),
  goalFInput: document.getElementById('goalFInput'),
  goalWaterInput: document.getElementById('goalWaterInput'),
  goalStepsInput: document.getElementById('goalStepsInput'),
  goalFastingInput: document.getElementById('goalFastingInput'),
  cloudUserIdInput: document.getElementById('cloudUserIdInput'),
  cloudConfigInput: document.getElementById('cloudConfigInput'),
  saveCloudBtn: document.getElementById('saveCloudBtn'),
  pushCloudBtn: document.getElementById('pushCloudBtn'),
  pullCloudBtn: document.getElementById('pullCloudBtn')
};

let activeDate = todayISO();
dom.currentDateInput.value = activeDate;
dom.scanDateInput.value = activeDate;

const getActiveDate = () => activeDate;

let nutritionCtrl;
let foodsCtrl;
let bodyCtrl;
let historyCtrl;
let cloudCtrl;

function activateTab(tabName) {
  document.querySelectorAll('.tab-trigger').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.tab === tabName);
  });
  document.querySelectorAll('.view-panel').forEach((panel) => {
    panel.classList.toggle('is-active', panel.id === `tab-${tabName}`);
  });
  if (tabName !== 'scanner') foodsCtrl?.stopCamera?.();
  if (tabName === 'body') bodyCtrl?.renderBody?.();
  if (tabName === 'history') historyCtrl?.renderHistory?.();
  if (tabName === 'foods') foodsCtrl?.renderFoodsList?.();
  if (tabName === 'scanner') foodsCtrl?.renderCachedBarcodes?.();
}

function renderAll() {
  nutritionCtrl.renderDashboard();
  nutritionCtrl.renderFasting();
  foodsCtrl.renderFoodsList();
  foodsCtrl.renderCachedBarcodes();
  bodyCtrl.renderBody();
  historyCtrl.renderHistory();
}

function populateSettingsInputs() {
  const { goals, profile, cloud } = store.state;
  dom.goalCalInput.value = goals.calories;
  dom.goalPInput.value = goals.protein;
  dom.goalCInput.value = goals.carbs;
  dom.goalFInput.value = goals.fat;
  dom.goalWaterInput.value = goals.water;
  dom.goalStepsInput.value = goals.steps;
  dom.goalFastingInput.value = goals.fastingHours;

  dom.calcSex.value = profile.sex;
  dom.calcAge.value = profile.age;
  dom.calcHeight.value = profile.heightCm;
  dom.calcWeight.value = profile.weightKg;
  dom.calcGoalMode.value = profile.goalMode;

  dom.cloudUserIdInput.value = cloud.userId;
  dom.cloudConfigInput.value = cloud.configJson;
}

nutritionCtrl = createNutritionController({ dom, getActiveDate, onNavigateTab: activateTab });
foodsCtrl = createBarcodeAndFoodsController({ dom, getActiveDate, onNavigateTab: activateTab });
bodyCtrl = createBodyTrackerController({ dom });
historyCtrl = createHistoryExportController({
  dom,
  onSelectDate: (d) => {
    activeDate = d;
    dom.currentDateInput.value = d;
    nutritionCtrl.renderDashboard();
    activateTab('dashboard');
  }
});
cloudCtrl = createCloudSyncController({
  dom,
  onDataPulled: () => {
    populateSettingsInputs();
    renderAll();
  }
});

let cloudSyncTimer = null;
store.subscribe((_, meta) => {
  if (meta?.syncCloud) {
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      cloudCtrl.push(true).catch(() => {});
    }, 1200);
  }
});

document.querySelectorAll('.tab-trigger').forEach((btn) => {
  btn.addEventListener('click', () => activateTab(btn.dataset.tab));
});

dom.currentDateInput.addEventListener('change', (e) => {
  if (!e.target.value) return;
  activeDate = e.target.value;
  nutritionCtrl.renderDashboard();
});
dom.prevDayBtn.addEventListener('click', () => {
  activeDate = shiftDateKey(activeDate, -1);
  dom.currentDateInput.value = activeDate;
  nutritionCtrl.renderDashboard();
});
dom.nextDayBtn.addEventListener('click', () => {
  activeDate = shiftDateKey(activeDate, 1);
  dom.currentDateInput.value = activeDate;
  nutritionCtrl.renderDashboard();
});

dom.openSettingsBtn.addEventListener('click', () => {
  populateSettingsInputs();
  dom.settingsDialog.showModal();
});
dom.closeSettingsBtn.addEventListener('click', () => dom.settingsDialog.close());

dom.calculatorForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const profile = {
    sex: dom.calcSex.value,
    age: Number(dom.calcAge.value),
    heightCm: Number(dom.calcHeight.value),
    weightKg: Number(dom.calcWeight.value),
    goalMode: dom.calcGoalMode.value
  };
  const targets = calculateRecommendedTargets(profile);
  dom.goalCalInput.value = targets.calories;
  dom.goalPInput.value = targets.protein;
  dom.goalCInput.value = targets.carbs;
  dom.goalFInput.value = targets.fat;
  store.update((s) => {
    s.profile = profile;
  });
  alert(`تم الاحتساب: ${targets.calories} سعرة | بروتين ${targets.protein}غ | كارب ${targets.carbs}غ | دهون ${targets.fat}غ. اضغط "حفظ الأهداف" لاعتمادها.`);
});

dom.goalsForm.addEventListener('submit', (e) => {
  e.preventDefault();
  store.update(
    (s) => {
      s.goals = {
        calories: Number(dom.goalCalInput.value),
        protein: Number(dom.goalPInput.value),
        carbs: Number(dom.goalCInput.value),
        fat: Number(dom.goalFInput.value),
        water: Number(dom.goalWaterInput.value),
        steps: Number(dom.goalStepsInput.value),
        fastingHours: Number(dom.goalFastingInput.value)
      };
    },
    { syncCloud: true }
  );
  nutritionCtrl.renderDashboard();
  nutritionCtrl.renderFasting();
  dom.settingsDialog.close();
});

nutritionCtrl.bindEvents();
foodsCtrl.bindEvents();
bodyCtrl.bindEvents();
historyCtrl.bindEvents({
  onAfterImport: () => {
    populateSettingsInputs();
    renderAll();
  }
});
cloudCtrl.bindEvents();

renderAll();
cloudCtrl.initOnStartup();

const initialTab = new URLSearchParams(window.location.search).get('tab');
if (initialTab && document.getElementById(`tab-${initialTab}`)) {
  activateTab(initialTab);
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

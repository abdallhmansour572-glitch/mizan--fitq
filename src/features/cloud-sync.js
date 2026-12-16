import { store } from '../state/store.js';

export function createCloudSyncController({ dom, onDataPulled }) {
  let dbInstance = null;

  function connect() {
    const cfgStr = store.state.cloud?.configJson;
    if (typeof firebase === 'undefined' || !cfgStr) return null;
    try {
      const cfg = JSON.parse(cfgStr);
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      dbInstance = firebase.database();
      return dbInstance;
    } catch {
      return null;
    }
  }

  function setBadge(text, ok = false) {
    if (!dom.syncBadge) return;
    dom.syncBadge.textContent = text;
    dom.syncBadge.classList.toggle('is-ok', ok);
  }

  async function push(silent = false) {
    const db = connect();
    const userId = store.state.cloud?.userId?.trim();
    if (!db || !userId) {
      if (!silent) alert('أدخل إعدادات Firebase ومعرّف المزامنة أولاً.');
      return;
    }

    const payload = {
      schemaVersion: 2,
      updatedAt: store.state.updatedAt || Date.now(),
      goals: store.state.goals,
      profile: store.state.profile,
      customFoods: store.state.customFoods,
      barcodeCache: store.state.barcodeCache,
      fasting: store.state.fasting,
      days: store.state.days,
      bodyScans: store.state.bodyScans
    };

    await db.ref(`profiles/${userId}`).set(payload);
    setBadge('متزامن ☁️', true);
    if (!silent) alert('تم رفع البيانات إلى السحابة بنجاح.');
  }

  async function pull(silent = false) {
    const db = connect();
    const userId = store.state.cloud?.userId?.trim();
    if (!db || !userId) {
      if (!silent) alert('أدخل إعدادات Firebase ومعرّف المزامنة أولاً.');
      return;
    }

    const snap = await db.ref(`profiles/${userId}`).get();
    if (!snap.exists()) {
      if (!silent) alert('لا توجد بيانات سحابية لهذا المعرّف بعد.');
      return;
    }

    const remote = snap.val();
    store.replaceState(
      {
        ...remote,
        cloud: store.state.cloud
      },
      { syncCloud: false }
    );

    setBadge('متزامن ☁️', true);
    onDataPulled?.();
    if (!silent) alert('تم سحب وتحديث البيانات من السحابة بنجاح.');
  }

  function initOnStartup() {
    const hasCloud = Boolean(store.state.cloud?.userId && store.state.cloud?.configJson);
    if (!hasCloud) {
      setBadge('محلي', false);
      return;
    }
    const db = connect();
    if (db) {
      setBadge('سحابي جاهز', true);
      pull(true).catch(() => {});
    } else {
      setBadge('محلي', false);
    }
  }

  function bindEvents() {
    dom.saveCloudBtn?.addEventListener('click', () => {
      store.update(
        (s) => {
          s.cloud = {
            userId: dom.cloudUserIdInput.value.trim(),
            configJson: dom.cloudConfigInput.value.trim()
          };
        },
        { touchTimestamp: false, syncCloud: false }
      );
      const db = connect();
      if (db && store.state.cloud.userId) {
        setBadge('سحابي جاهز', true);
        alert('تم حفظ إعدادات السحابة.');
      } else {
        setBadge('محلي', false);
        alert('تم الحفظ محلياً. تأكد من صحة JSON الخاص بـ Firebase.');
      }
    });

    dom.pushCloudBtn?.addEventListener('click', () =>
      push(false).catch(() => alert('تعذر الرفع إلى السحابة.'))
    );

    dom.pullCloudBtn?.addEventListener('click', () =>
      pull(false).catch(() => alert('تعذر السحب من السحابة.'))
    );
  }

  return { initOnStartup, push, pull, bindEvents };
}

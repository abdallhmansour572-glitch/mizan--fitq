export const STORAGE_KEY = 'mizan_fit_enterprise_state_v1';

export const DEFAULT_GOALS = {
  calories: 1850,
  protein: 125,
  carbs: 175,
  fat: 62,
  water: 2000,
  steps: 5000,
  fastingHours: 16
};

export function createInitialState() {
  return {
    schemaVersion: 2,
    updatedAt: Date.now(),
    goals: { ...DEFAULT_GOALS },
    profile: { sex: 'male', age: 21, heightCm: 174, weightKg: 85, goalMode: 'recomp' },
    customFoods: [],
    barcodeCache: {},
    fasting: { active: false, startTime: null },
    days: {},
    bodyScans: [],
    cloud: { userId: '', configJson: '' }
  };
}

function sanitizeState(rawObj) {
  const base = createInitialState();
  if (!rawObj || typeof rawObj !== 'object') return base;

  return {
    schemaVersion: 2,
    updatedAt: Number(rawObj.updatedAt) || Date.now(),
    goals: { ...DEFAULT_GOALS, ...(rawObj.goals ?? {}) },
    profile: { ...base.profile, ...(rawObj.profile ?? {}) },
    customFoods: Array.isArray(rawObj.customFoods) ? rawObj.customFoods : [],
    barcodeCache: rawObj.barcodeCache && typeof rawObj.barcodeCache === 'object' ? rawObj.barcodeCache : {},
    fasting: rawObj.fasting?.active && rawObj.fasting?.startTime
      ? { active: true, startTime: Number(rawObj.fasting.startTime) }
      : { active: false, startTime: null },
    days: rawObj.days && typeof rawObj.days === 'object' ? rawObj.days : {},
    bodyScans: Array.isArray(rawObj.bodyScans) ? rawObj.bodyScans : [],
    cloud: {
      userId: String(rawObj.cloud?.userId ?? ''),
      configJson: String(rawObj.cloud?.configJson ?? '')
    }
  };
}

class Store {
  constructor() {
    this.state = this._readStorage();
    this.listeners = new Set();
  }

  _readStorage() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createInitialState();
      return sanitizeState(JSON.parse(raw));
    } catch {
      return createInitialState();
    }
  }

  _writeStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _notify(meta = {}) {
    this.listeners.forEach((fn) => fn(this.state, meta));
  }

  update(mutator, { touchTimestamp = true, syncCloud = false } = {}) {
    mutator(this.state);
    if (touchTimestamp) this.state.updatedAt = Date.now();
    this._writeStorage();
    this._notify({ syncCloud });
  }

  replaceState(nextRaw, { syncCloud = false } = {}) {
    this.state = sanitizeState(nextRaw);
    this._writeStorage();
    this._notify({ syncCloud, replaced: true });
  }

  ensureDay(dateKey) {
    this.state.days[dateKey] ??= { meals: [], water: 0, steps: 0 };
    return this.state.days[dateKey];
  }
}

export const store = new Store();

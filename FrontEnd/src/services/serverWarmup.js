import api from './api';

let state = 'idle'; // 'idle' | 'waking' | 'ready' | 'error'
let warmupPromise = null;
const listeners = new Set();

function notify() {
  listeners.forEach((cb) => {
    try {
      cb(state);
    } catch (_) {}
  });
}

export function getServerWarmupState() {
  return state;
}

export function subscribeServerWarmup(callback) {
  listeners.add(callback);
  return () => listeners.delete(callback);
}

/**
 * Sends a lightweight non-blocking /api/health ping when the app opens
 * so sleeping cloud backends (e.g. Render free tier) wake up in advance.
 */
export function warmupServer() {
  if (state === 'ready' || warmupPromise) {
    return warmupPromise;
  }

  state = 'waking';
  notify();

  warmupPromise = api
    .get('/health', { timeout: 65000 })
    .then(() => {
      state = 'ready';
      notify();
      return true;
    })
    .catch(() => {
      state = 'error';
      warmupPromise = null;
      notify();
      return false;
    });

  return warmupPromise;
}

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';

/**
 * Unregisters any legacy service workers and clears orphaned CacheStorage
 * entries on load so returning visitors never stay pinned to a stale app shell.
 */
function clearStaleBrowserCaches(): void {
  if (typeof window === 'undefined') return;

  try {
    if ('serviceWorker' in navigator) {
      void navigator.serviceWorker
        .getRegistrations()
        .then((registrations) => Promise.all(registrations.map((reg) => reg.unregister())))
        .catch(() => {});
    }

    if ('caches' in window) {
      void window.caches
        .keys()
        .then((keys) => Promise.all(keys.map((key) => window.caches.delete(key))))
        .catch(() => {});
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts.
  }
}

clearStaleBrowserCaches();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

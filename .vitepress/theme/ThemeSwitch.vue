<script setup lang="ts">
import { useData } from 'vitepress'
import { useToggle } from '@vueuse/core'

const { isDark } = useData()
const toggleDark = useToggle(isDark)
</script>

<template>
  <button
    class="theme-toggle"
    :class="{ dark: isDark }"
    @click="toggleDark()"
    :title="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
  >
    <span class="toggle-label">Light</span>
    <div class="toggle-track">
      <div class="toggle-thumb">
        <span class="sun-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
          </svg>
        </span>
        <span class="moon-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
        </span>
      </div>
    </div>
    <span class="toggle-label">Dark</span>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 4px 6px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 20px;
  cursor: pointer;
  transition: all 0.25s ease;
}

.theme-toggle:hover {
  border-color: var(--vp-c-brand-3);
  box-shadow: 0 0 8px rgba(245, 158, 11, 0.2);
}

.toggle-label {
  font-size: 11px;
  font-weight: 600;
  color: var(--vp-c-default-3);
  transition: color 0.25s ease;
  user-select: none;
}

.theme-toggle:not(.dark) .toggle-label.light,
.theme-toggle.dark .toggle-label.dark {
  color: var(--vp-c-brand-3);
}

.toggle-track {
  position: relative;
  width: 44px;
  height: 24px;
  background: linear-gradient(135deg, var(--vp-c-brand-soft), var(--vp-c-bg-mute));
  border-radius: 12px;
  transition: all 0.25s ease;
}

.theme-toggle.dark .toggle-track {
  background: linear-gradient(135deg, #1c1917, #292524);
}

.toggle-thumb {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 20px;
  height: 20px;
  background: linear-gradient(135deg, var(--vp-c-brand-3), var(--vp-c-brand-2));
  border-radius: 50%;
  transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2px 6px rgba(245, 158, 11, 0.35);
  display: flex;
  align-items: center;
  justify-content: center;
}

.theme-toggle.dark .toggle-thumb {
  left: 22px;
  background: linear-gradient(135deg, #44403c, #292524);
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.4);
}

.sun-icon,
.moon-icon {
  position: absolute;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.25s ease;
}

.sun-icon {
  color: white;
  opacity: 1;
}

.moon-icon {
  color: #fbbf24;
  opacity: 0;
}

.theme-toggle.dark .sun-icon {
  opacity: 0;
}

.theme-toggle.dark .moon-icon {
  opacity: 1;
}

.theme-toggle:not(.dark) .moon-icon {
  opacity: 0;
}
</style>

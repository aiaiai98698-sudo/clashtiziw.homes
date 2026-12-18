<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, nextTick, watch } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()
const visible = ref(false)
const drawerOpen = ref(false)
const headings = ref<Array<{ id: string; label: string }>>([])

function scanHeadings() {
  if (typeof document === 'undefined') return
  const main = document.querySelector('#main-content')
  if (!main) {
    headings.value = []
    return
  }
  headings.value = [...main.querySelectorAll('h2[id]')]
    .map((el) => ({
      id: el.id,
      label: (el.textContent || '').replace(/\u200B/g, '').trim()
    }))
    .filter((h) => h.id && h.label)
}

function onScroll() {
  visible.value = window.scrollY > 480
  if (!visible.value) drawerOpen.value = false
}

function scrollToTop() {
  drawerOpen.value = false
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

watch(() => route.path, async () => {
  drawerOpen.value = false
  await nextTick()
  setTimeout(scanHeadings, 80)
})

onMounted(async () => {
  await nextTick()
  scanHeadings()
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div v-if="visible" class="ctw-float-wrap" data-pagefind-ignore>
    <div v-if="drawerOpen && headings.length > 0" class="ctw-float-drawer" role="navigation" aria-label="悬浮章节目录">
      <div class="ctw-float-drawer-head">
        <strong>快速跳转章节（{{ headings.length }}）</strong>
        <button type="button" class="ctw-float-close" aria-label="关闭目录" @click="drawerOpen = false">✕</button>
      </div>
      <ol class="ctw-float-list">
        <li v-for="(h, idx) in headings" :key="h.id">
          <a :href="`#${h.id}`" @click="drawerOpen = false">
            <span class="num">{{ String(idx + 1).padStart(2, '0') }}</span>
            <span>{{ h.label }}</span>
          </a>
        </li>
      </ol>
    </div>

    <div class="ctw-float-actions">
      <button
        v-if="headings.length >= 3"
        type="button"
        class="ctw-float-btn ctw-float-toc-btn"
        :aria-expanded="drawerOpen"
        @click="drawerOpen = !drawerOpen"
      >
        目录
      </button>
      <button
        type="button"
        class="ctw-float-btn ctw-float-top-btn"
        aria-label="返回页面顶部"
        @click="scrollToTop"
      >
        ↑ 顶部
      </button>
    </div>
  </div>
</template>

<style scoped>
.ctw-float-wrap {
  position: fixed;
  right: 18px;
  bottom: 22px;
  z-index: 80;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
}
.ctw-float-drawer {
  width: min(300px, calc(100vw - 28px));
  max-height: 60vh;
  overflow-y: auto;
  background: var(--ctw-surface);
  border: 1px solid var(--ctw-border-strong);
  border-top: 3px solid var(--ctw-indigo);
  border-radius: var(--ctw-radius-md);
  box-shadow: var(--ctw-shadow-md);
  padding: 10px 12px;
}
.ctw-float-drawer-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.82rem;
  color: var(--ctw-indigo-dark);
  padding-bottom: 7px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--ctw-border);
}
.ctw-float-close {
  border: none;
  background: transparent;
  color: var(--ctw-text-muted);
  cursor: pointer;
  font-size: 0.85rem;
}
.ctw-float-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.ctw-float-list a {
  display: flex;
  align-items: baseline;
  gap: 6px;
  padding: 5px 6px;
  border-radius: 5px;
  font-size: 0.78rem;
  color: var(--ctw-text-secondary);
  line-height: 1.38;
  text-decoration: none;
}
.ctw-float-list a:hover {
  background: var(--ctw-indigo-soft);
  color: var(--ctw-indigo);
}
.ctw-float-list span.num {
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--ctw-gold-dark);
}
.ctw-float-actions {
  display: flex;
  gap: 6px;
}
.ctw-float-btn {
  height: 36px;
  padding: 0 12px;
  border-radius: 99px;
  font-size: 0.8rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: var(--ctw-shadow-sm);
  border: 1px solid var(--ctw-border-strong);
}
.ctw-float-toc-btn {
  background: var(--ctw-surface);
  color: var(--ctw-indigo);
}
.ctw-float-toc-btn:hover {
  background: var(--ctw-indigo-soft);
}
.ctw-float-top-btn {
  background: var(--ctw-indigo);
  border-color: var(--ctw-indigo);
  color: #FFFFFF;
}
.ctw-float-top-btn:hover {
  background: var(--ctw-indigo-dark);
}
@media (max-width: 600px) {
  .ctw-float-wrap {
    right: 12px;
    bottom: 14px;
  }
}
</style>

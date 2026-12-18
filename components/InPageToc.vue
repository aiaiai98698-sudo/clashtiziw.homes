<script setup lang="ts">
import { ref, onMounted, nextTick, watch } from 'vue'
import { useRoute } from 'vitepress'

const props = withDefaults(defineProps<{
  title?: string
  items?: Array<{ id: string; label: string }>
}>(), {
  title: '本文万字研究目录（点击快速跳转章节）'
})

const route = useRoute()
const headings = ref<Array<{ id: string; label: string }>>(props.items || [])

function scanHeadings() {
  if (props.items && props.items.length > 0) {
    headings.value = props.items
    return
  }
  if (typeof document === 'undefined') return
  const main = document.querySelector('#main-content')
  if (!main) return
  const nodes = [...main.querySelectorAll('h2[id]')]
  headings.value = nodes
    .map((el) => ({
      id: el.id,
      label: (el.textContent || '').replace(/\u200B/g, '').trim()
    }))
    .filter((h) => h.id && h.label)
}

onMounted(async () => {
  await nextTick()
  scanHeadings()
})

watch(() => route.path, async () => {
  await nextTick()
  scanHeadings()
})
</script>

<template>
  <nav v-if="headings.length > 0" class="ctw-inpage-toc" aria-label="页内章节目录" data-pagefind-ignore>
    <div class="ctw-toc-head">
      <strong>{{ title }}</strong>
      <span class="ctw-toc-count num">共 {{ headings.length }} 章</span>
    </div>
    <ol class="ctw-toc-grid">
      <li v-for="(h, idx) in headings" :key="h.id">
        <a :href="`#${h.id}`">
          <span class="ctw-toc-idx num">{{ String(idx + 1).padStart(2, '0') }}</span>
          <span>{{ h.label }}</span>
        </a>
      </li>
    </ol>
  </nav>
</template>

<style scoped>
.ctw-inpage-toc {
  background: linear-gradient(180deg, #F4F7FC 0%, #FAFBFE 100%);
  border: 1px solid var(--ctw-border-strong);
  border-left: 3px solid var(--ctw-indigo);
  border-radius: var(--ctw-radius-md);
  padding: 13px 16px;
  margin: 18px 0 24px;
}
.ctw-toc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 10px;
  font-size: 0.88rem;
  color: var(--ctw-indigo-dark);
}
.ctw-toc-count {
  font-size: 0.74rem;
  font-weight: 700;
  color: var(--ctw-indigo);
  background: var(--ctw-indigo-soft);
  padding: 2px 8px;
  border-radius: 99px;
}
.ctw-toc-grid {
  list-style: none !important;
  margin: 0 !important;
  padding: 0 !important;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 6px 14px;
}
.ctw-toc-grid li {
  margin: 0 !important;
}
.ctw-toc-grid a {
  display: flex;
  align-items: baseline;
  gap: 7px;
  font-size: 0.82rem;
  color: var(--ctw-text-secondary);
  padding: 4px 6px;
  border-radius: var(--ctw-radius-sm);
  line-height: 1.4;
  text-decoration: none;
}
.ctw-toc-grid a:hover {
  background: #FFFFFF;
  color: var(--ctw-indigo);
}
.ctw-toc-idx {
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--ctw-gold-dark);
  flex-shrink: 0;
}
@media (max-width: 720px) {
  .ctw-toc-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import brands from '../data/brands.json'
import clients from '../data/clients.json'

const props = withDefaults(defineProps<{
  mode?: 'inline' | 'modal'
  placeholder?: string
}>(), {
  mode: 'inline',
  placeholder: '搜索 34 家机场品牌、套餐价格、Clash 客户端、IEPL/VLESS 或排障问题…'
})

const emit = defineEmits<{ (e: 'close'): void }>()

const query = ref('')
const loading = ref(false)
const results = ref<Array<{ title: string; url: string; excerpt: string; category: string }>>([])
const engineMode = ref<'pagefind' | 'local'>('local')
let pagefindApi: any = null

async function ensurePagefind() {
  if (pagefindApi || typeof window === 'undefined') return pagefindApi
  try {
    const pfUrl = '/pagefind/pagefind.js'
    const mod = await import(/* @vite-ignore */ pfUrl)
    if (mod && typeof mod.search === 'function') {
      if (typeof mod.options === 'function') {
        await mod.options({ excerptLength: 24 })
      }
      pagefindApi = mod
      engineMode.value = 'pagefind'
      return mod
    }
  } catch {
    engineMode.value = 'local'
  }
  return null
}

function localFallbackSearch(q: string) {
  const kw = q.trim().toLowerCase()
  if (!kw) return []
  const hits: Array<{ title: string; url: string; excerpt: string; category: string }> = []
  for (const b of brands) {
    const hay = `${b.name} ${b.slug} ${b.researchAngle} ${b.networkNotes} ${b.protocols.join(' ')} ${b.routes.join(' ')} ${b.promoCode || ''}`.toLowerCase()
    if (hay.includes(kw)) {
      hits.push({
        title: `${b.name} — 品牌评测与套餐档案`,
        url: b.canonicalUrl,
        excerpt: b.description || b.answerFirst.slice(0, 110),
        category: '品牌评测'
      })
    }
  }
  for (const c of clients) {
    const hay = `${c.name} ${c.slug} ${c.platformsRaw} ${c.researchFocus} ${c.facts}`.toLowerCase()
    if (hay.includes(kw)) {
      hits.push({
        title: `${c.name} — ${c.platformsRaw} 客户端指南`,
        url: c.canonicalUrl,
        excerpt: c.description || c.answerFirst.slice(0, 110),
        category: '客户端'
      })
    }
  }
  return hits.slice(0, 12)
}

async function runSearch(val: string) {
  const q = val.trim()
  if (!q) {
    results.value = []
    return
  }
  loading.value = true
  try {
    const pf = await ensurePagefind()
    if (pf) {
      const search = await pf.search(q)
      const top = await Promise.all(search.results.slice(0, 12).map((r: any) => r.data()))
      results.value = top.map((d: any) => ({
        title: d.meta?.title || d.url,
        url: d.url,
        excerpt: d.excerpt || '',
        category: d.url.startsWith('/brands/') ? '品牌评测'
          : d.url.startsWith('/clients/') ? '客户端'
          : d.url.startsWith('/ranking/') ? '排行榜'
          : d.url.startsWith('/performance/') ? '性能实测'
          : d.url.startsWith('/tools/') ? '决策工具'
          : '专题文档'
      }))
      if (results.value.length === 0) {
        results.value = localFallbackSearch(q)
      }
    } else {
      results.value = localFallbackSearch(q)
    }
  } finally {
    loading.value = false
  }
}

let timer: any = null
watch(query, (val) => {
  clearTimeout(timer)
  timer = setTimeout(() => runSearch(val), 120)
})

const hotQueries = ['光速云', 'Clash Verge Rev', 'IEPL', '不限时', 'Shadowrocket', 'VLESS', '节点超时']

function pickHot(term: string) {
  query.value = term
  runSearch(term)
}

onMounted(() => {
  ensurePagefind()
  if (typeof window !== 'undefined' && props.mode === 'inline') {
    const sp = new URLSearchParams(window.location.search)
    const initQ = sp.get('q')
    if (initQ) {
      query.value = initQ
      runSearch(initQ)
    }
  }
})
</script>

<template>
  <div class="ctw-pf-box" :class="`is-${mode}`">
    <div class="ctw-pf-input-row">
      <label class="sr-only" for="ctw-search-input">站内全文搜索</label>
      <input
        id="ctw-search-input"
        v-model="query"
        type="search"
        :placeholder="placeholder"
        class="ctw-pf-input"
        autocomplete="off"
      />
      <span class="ctw-pf-engine-tag">{{ engineMode === 'pagefind' ? 'Pagefind 静态索引' : '实时快速检索' }}</span>
    </div>

    <div class="ctw-pf-hot">
      <span class="ctw-pf-hot-label">常用检索：</span>
      <button
        v-for="term in hotQueries"
        :key="term"
        type="button"
        class="ctw-pf-hot-btn"
        @click="pickHot(term)"
      >
        {{ term }}
      </button>
    </div>

    <div v-if="loading" class="ctw-pf-state">正在检索全站索引…</div>

    <ul v-else-if="results.length > 0" class="ctw-pf-results" role="list">
      <li v-for="(item, idx) in results" :key="idx" class="ctw-pf-result-item">
        <a :href="item.url" class="ctw-pf-result-link" @click="emit('close')">
          <div class="ctw-pf-result-head">
            <span class="ctw-badge ctw-badge-indigo">{{ item.category }}</span>
            <strong class="ctw-pf-result-title">{{ item.title }}</strong>
          </div>
          <p class="ctw-pf-result-excerpt" v-html="item.excerpt"></p>
        </a>
      </li>
    </ul>

    <div v-else-if="query.trim().length > 0" class="ctw-pf-state">
      未找到与“{{ query }}”直接匹配的内容。可尝试切换为品牌全称（如“光速云”、“微风网络”）或客户端名称（如“Clash Verge Rev”、“v2rayN”）。
    </div>
  </div>
</template>

<style scoped>
.ctw-pf-box {
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  padding: 13px 15px;
}
.ctw-pf-input-row {
  display: flex;
  align-items: center;
  gap: 8px;
}
.ctw-pf-input {
  flex: 1;
  min-width: 0;
  height: 40px;
  padding: 0 12px;
  border: 1px solid var(--ctw-border-strong);
  border-radius: var(--ctw-radius-sm);
  background: var(--ctw-surface);
  color: var(--ctw-text);
  font-size: 0.92rem;
}
.ctw-pf-engine-tag {
  font-size: 0.72rem;
  font-weight: 600;
  color: var(--ctw-indigo);
  background: var(--ctw-indigo-soft);
  padding: 4px 8px;
  border-radius: 4px;
  white-space: nowrap;
}
.ctw-pf-hot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 9px;
}
.ctw-pf-hot-label {
  font-size: 0.76rem;
  color: var(--ctw-text-muted);
}
.ctw-pf-hot-btn {
  padding: 3px 8px;
  font-size: 0.76rem;
  background: var(--ctw-surface);
  border: 1px solid var(--ctw-border);
  border-radius: 4px;
  color: var(--ctw-text-secondary);
  cursor: pointer;
}
.ctw-pf-hot-btn:hover {
  border-color: var(--ctw-indigo);
  color: var(--ctw-indigo);
}
.ctw-pf-results {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 420px;
  overflow-y: auto;
}
.ctw-pf-result-item {
  background: var(--ctw-surface);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-sm);
}
.ctw-pf-result-link {
  display: block;
  padding: 10px 12px;
  color: var(--ctw-text);
  text-decoration: none;
}
.ctw-pf-result-link:hover {
  background: #F7F9FD;
  text-decoration: none;
}
.ctw-pf-result-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
  flex-wrap: wrap;
}
.ctw-pf-result-title {
  color: var(--ctw-indigo-dark);
  font-size: 0.92rem;
}
.ctw-pf-result-excerpt {
  margin: 0;
  font-size: 0.82rem;
  color: var(--ctw-text-secondary);
  line-height: 1.5;
}
.ctw-pf-result-excerpt :deep(mark) {
  background: #FDE7B2;
  color: #1A2233;
  padding: 0 2px;
  border-radius: 2px;
}
.ctw-pf-state {
  margin-top: 10px;
  font-size: 0.84rem;
  color: var(--ctw-text-muted);
}
@media (max-width: 600px) {
  .ctw-pf-engine-tag {
    display: none;
  }
}
</style>

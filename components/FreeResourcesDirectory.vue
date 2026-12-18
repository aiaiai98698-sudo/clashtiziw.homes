<script setup lang="ts">
import { ref, computed } from 'vue'
import freeResources from '../data/free-resources.json'

const props = withDefaults(defineProps<{
  defaultCategory?: string
}>(), {
  defaultCategory: 'all'
})

const activeCat = ref(props.defaultCategory)
const searchQ = ref('')

const categories = computed(() => ['all', ...Array.from(new Set(freeResources.map((r) => r.category)))])

const filtered = computed(() => {
  return freeResources.filter((r) => {
    if (activeCat.value !== 'all' && r.category !== activeCat.value) return false
    const q = searchQ.value.trim().toLowerCase()
    if (q && !`${r.name} ${r.provider} ${r.category} ${r.intro} ${r.limitations}`.toLowerCase().includes(q)) return false
    return true
  })
})
</script>

<template>
  <div class="ctw-dir-wrap">
    <div class="ctw-dir-bar">
      <div class="ctw-dir-tabs">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="ctw-dir-tab"
          :class="{ active: activeCat === cat }"
          @click="activeCat = cat"
        >
          {{ cat === 'all' ? `全部合法免费资源 (${freeResources.length})` : cat }}
        </button>
      </div>
      <input v-model="searchQ" type="search" class="ctw-dir-input" placeholder="检索免费工具（Cloudflare Speed Test / FAST.com / Pagefind / 7-Zip）…" aria-label="检索免费资源" />
    </div>

    <div class="ctw-table-wrap">
      <table>
        <thead>
          <tr>
            <th>资源名称</th>
            <th>分类与免费类型</th>
            <th>核心用途</th>
            <th>授权与使用限制</th>
            <th>官方入口</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in filtered" :key="r.resourceId">
            <td>
              <strong>{{ r.name }}</strong>
              <div style="font-size:0.75rem;color:var(--ctw-text-muted);">{{ r.provider }} · {{ r.platform }}</div>
            </td>
            <td>
              <span class="ctw-badge ctw-badge-ok">{{ r.freeType }}</span>
              <div style="font-size:0.75rem;color:var(--ctw-text-muted);margin-top:3px;">{{ r.category }}</div>
            </td>
            <td style="font-size:0.83rem;">{{ r.intro }}</td>
            <td style="font-size:0.8rem;color:var(--ctw-text-secondary);">{{ r.limitations }}</td>
            <td style="white-space:nowrap;">
              <a
                v-if="r.officialUrl && r.officialUrl.startsWith('http')"
                :href="r.officialUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="ctw-btn ctw-btn-outline"
                style="padding:4px 9px;font-size:0.78rem;"
              >
                官方入口 ↗
              </a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.ctw-dir-bar {
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  padding: 12px 14px;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.ctw-dir-tabs { display: flex; flex-wrap: wrap; gap: 6px; }
.ctw-dir-tab {
  padding: 5px 10px;
  font-size: 0.79rem;
  font-weight: 600;
  border-radius: var(--ctw-radius-sm);
  border: 1px solid var(--ctw-border-strong);
  background: var(--ctw-surface);
  color: var(--ctw-text-secondary);
  cursor: pointer;
}
.ctw-dir-tab.active {
  background: var(--ctw-indigo);
  border-color: var(--ctw-indigo);
  color: #FFFFFF;
}
.ctw-dir-input {
  height: 35px;
  padding: 0 10px;
  border: 1px solid var(--ctw-border-strong);
  border-radius: var(--ctw-radius-sm);
  background: var(--ctw-surface);
  font-size: 0.84rem;
}
</style>

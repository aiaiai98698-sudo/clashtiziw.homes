<script setup lang="ts">
import { ref, computed } from 'vue'
import aiTools from '../data/ai-tools.json'

const activeCat = ref('all')
const searchQ = ref('')

const categories = computed(() => ['all', ...Array.from(new Set(aiTools.map((t) => t.category)))])

const filtered = computed(() => {
  return aiTools.filter((t) => {
    if (activeCat.value !== 'all' && t.category !== activeCat.value) return false
    const q = searchQ.value.trim().toLowerCase()
    if (q && !`${t.name} ${t.provider} ${t.category} ${t.intro} ${t.limitations}`.toLowerCase().includes(q)) return false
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
          {{ cat === 'all' ? `全部 AI 办公工具 (${aiTools.length})` : cat }}
        </button>
      </div>
      <input v-model="searchQ" type="search" class="ctw-dir-input" placeholder="检索 AI 工具名（ChatGPT / Claude / Gemini / Cursor / Ollama）…" aria-label="检索 AI 工具" />
    </div>

    <div class="ctw-table-wrap">
      <table>
        <thead>
          <tr>
            <th>工具名称</th>
            <th>分类与提供方</th>
            <th>核心定位</th>
            <th>网络与使用限制</th>
            <th>官方入口</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="t in filtered" :key="t.toolId">
            <td><strong>{{ t.name }}</strong></td>
            <td>
              <span class="ctw-badge ctw-badge-indigo">{{ t.category }}</span>
              <div style="font-size:0.76rem;color:var(--ctw-text-muted);margin-top:3px;">{{ t.provider }}</div>
            </td>
            <td style="font-size:0.83rem;">{{ t.intro }}</td>
            <td style="font-size:0.8rem;color:var(--ctw-text-secondary);">{{ t.limitations }}</td>
            <td style="white-space:nowrap;">
              <a
                v-if="t.officialUrl && t.officialUrl.startsWith('http')"
                :href="t.officialUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="ctw-btn ctw-btn-outline"
                style="padding:4px 9px;font-size:0.78rem;"
              >
                官方入口 ↗
              </a>
              <span v-else>待核验</span>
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

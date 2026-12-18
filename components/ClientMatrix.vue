<script setup lang="ts">
import { ref, computed } from 'vue'
import clients from '../data/clients.json'

const props = withDefaults(defineProps<{
  platformFilter?: string
  onlyClash?: boolean
}>(), {
  platformFilter: 'all',
  onlyClash: false
})

const os = ref(props.platformFilter)
const clashOnly = ref(props.onlyClash)
const q = ref('')

const platforms = ['all', 'Windows', 'macOS', 'Android', 'iOS', 'Linux', 'OpenWrt']

const filtered = computed(() => {
  return clients.filter((c) => {
    if (os.value !== 'all' && !c.platformsRaw.toLowerCase().includes(os.value.toLowerCase())) return false
    if (clashOnly.value && !c.isClashFamily) return false
    const kw = q.value.trim().toLowerCase()
    if (kw && !`${c.name} ${c.platformsRaw} ${c.researchFocus} ${c.facts}`.toLowerCase().includes(kw)) return false
    return true
  })
})
</script>

<template>
  <div class="ctw-cli-wrap">
    <div class="ctw-cli-bar">
      <div class="ctw-cli-os-tabs">
        <button
          v-for="p in platforms"
          :key="p"
          type="button"
          class="ctw-cli-tab"
          :class="{ active: os === p }"
          @click="os = p"
        >
          {{ p === 'all' ? '全部平台 (28)' : p }}
        </button>
      </div>
      <div class="ctw-cli-inputs">
        <input v-model="q" type="search" class="ctw-cli-search" placeholder="搜索客户端名、内核（Mihomo / sing-box）…" aria-label="搜索客户端" />
        <label class="ctw-cli-chk">
          <input v-model="clashOnly" type="checkbox" />
          <span>仅看 Clash / Mihomo 生态</span>
        </label>
      </div>
    </div>

    <div class="ctw-table-wrap">
      <table>
        <thead>
          <tr>
            <th>客户端名称</th>
            <th>适用平台</th>
            <th>生态与状态</th>
            <th>研究重点与内核说明</th>
            <th>操作入口</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="c in filtered" :key="c.clientId">
            <td>
              <a :href="c.canonicalUrl"><strong>{{ c.name }}</strong></a>
            </td>
            <td>{{ c.platformsRaw }}</td>
            <td>
              <span v-if="c.isClashFamily" class="ctw-badge ctw-badge-indigo">Clash/Mihomo 生态</span>
              <span v-else class="ctw-badge ctw-badge-neutral">通用/独立内核</span>
              <span v-if="c.isDeprecated" class="ctw-badge ctw-badge-danger" style="margin-left:4px;">历史/停更档案</span>
            </td>
            <td>
              <div>{{ c.researchFocus }}</div>
              <small style="color:var(--ctw-text-muted);">{{ c.facts }}</small>
            </td>
            <td style="white-space:nowrap;">
              <a :href="c.canonicalUrl" class="ctw-btn ctw-btn-outline" style="padding:4px 9px;font-size:0.78rem;">完整教程</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.ctw-cli-bar {
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  padding: 12px 14px;
  margin-bottom: 12px;
  display: flex;
  flex-direction: column;
  gap: 9px;
}
.ctw-cli-os-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.ctw-cli-tab {
  padding: 5px 10px;
  font-size: 0.8rem;
  font-weight: 600;
  border-radius: var(--ctw-radius-sm);
  border: 1px solid var(--ctw-border-strong);
  background: var(--ctw-surface);
  color: var(--ctw-text-secondary);
  cursor: pointer;
}
.ctw-cli-tab.active {
  background: var(--ctw-indigo);
  border-color: var(--ctw-indigo);
  color: #FFFFFF;
}
.ctw-cli-inputs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
}
.ctw-cli-search {
  flex: 1;
  min-width: 190px;
  height: 34px;
  padding: 0 10px;
  border: 1px solid var(--ctw-border-strong);
  border-radius: var(--ctw-radius-sm);
  background: var(--ctw-surface);
  font-size: 0.83rem;
}
.ctw-cli-chk {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 0.82rem;
  color: var(--ctw-text-secondary);
  cursor: pointer;
}
</style>

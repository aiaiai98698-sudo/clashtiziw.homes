<script setup lang="ts">
import { ref, computed } from 'vue'
import plans from '../data/plans.json'

const props = withDefaults(defineProps<{
  brandId?: string
  defaultCycle?: string
  limit?: number
}>(), {
  defaultCycle: 'all',
  limit: 0
})

const cycleFilter = ref(props.defaultCycle)
const maxPrice = ref<number | null>(null)
const minGb = ref<number | null>(null)
const keyword = ref('')
const sortKey = ref<'default' | 'priceAsc' | 'perGbAsc' | 'gbDesc'>('default')
const showAll = ref(props.limit === 0)

const cycleOrder: Record<string, number> = {
  monthly: 1,
  quarterly: 2,
  semiannual: 3,
  yearly: 4,
  biennial: 5,
  triennial: 6,
  one_time: 7,
  yearly_pool: 8,
  free: 9,
  unknown: 10
}

const filtered = computed(() => {
  let list = props.brandId ? plans.filter((p) => p.brandId === props.brandId) : [...plans]
  if (cycleFilter.value !== 'all') {
    list = list.filter((p) => p.billingCycle === cycleFilter.value)
  }
  if (maxPrice.value !== null && maxPrice.value > 0) {
    list = list.filter((p) => p.priceCny !== null && p.priceCny <= maxPrice.value!)
  }
  if (minGb.value !== null && minGb.value > 0) {
    list = list.filter((p) => p.trafficGb !== null && p.trafficGb >= minGb.value!)
  }
  const q = keyword.value.trim().toLowerCase()
  if (q) {
    list = list.filter((p) => `${p.brandName} ${p.name} ${p.notes} ${p.priceRaw} ${p.trafficRaw}`.toLowerCase().includes(q))
  }
  if (sortKey.value === 'priceAsc') {
    list.sort((a, b) => (a.priceCny ?? 99999) - (b.priceCny ?? 99999))
  } else if (sortKey.value === 'perGbAsc') {
    list.sort((a, b) => (a.pricePerGbCny ?? 999) - (b.pricePerGbCny ?? 999))
  } else if (sortKey.value === 'gbDesc') {
    list.sort((a, b) => (b.trafficGb ?? -1) - (a.trafficGb ?? -1))
  } else {
    list.sort((a, b) => (cycleOrder[a.billingCycle] ?? 9) - (cycleOrder[b.billingCycle] ?? 9))
  }
  return list
})

const visibleRows = computed(() => {
  if (showAll.value || !props.limit) return filtered.value
  return filtered.value.slice(0, props.limit)
})
</script>

<template>
  <div class="ctw-plans-db">
    <div v-if="!brandId" class="ctw-plans-controls">
      <input v-model="keyword" type="search" class="ctw-ctl-input" placeholder="搜索品牌或套餐名（如 极速版、不限时、轻量版）…" aria-label="搜索套餐" />
      <select v-model="cycleFilter" class="ctw-ctl-select" aria-label="按付款周期筛选">
        <option value="all">全部付款周期</option>
        <option value="monthly">月付套餐</option>
        <option value="yearly">年付套餐</option>
        <option value="one_time">一次性/不限时</option>
        <option value="quarterly">季付套餐</option>
        <option value="semiannual">半年付套餐</option>
        <option value="free">免费档位</option>
      </select>
      <input v-model.number="maxPrice" type="number" min="1" class="ctw-ctl-num" placeholder="实付上限(元)" aria-label="实付金额上限" />
      <input v-model.number="minGb" type="number" min="1" class="ctw-ctl-num" placeholder="最低流量(GB)" aria-label="最低流量额度" />
      <select v-model="sortKey" class="ctw-ctl-select" aria-label="套餐排序">
        <option value="default">周期顺序（月付→年付→一次性）</option>
        <option value="priceAsc">实付金额（低 → 高）</option>
        <option value="perGbAsc">名义每GB单价（低 → 高）</option>
        <option value="gbDesc">名义流量额度（大 → 小）</option>
      </select>
    </div>

    <div class="ctw-plans-summary">
      当前匹配 <strong>{{ filtered.length }}</strong> 条真实套餐记录（无价格或周期未明字段保留为空，绝不补零或推算）。
    </div>

    <div class="ctw-table-wrap">
      <table>
        <thead>
          <tr>
            <th v-if="!brandId">品牌</th>
            <th>套餐名称</th>
            <th>付款周期</th>
            <th>实付价格</th>
            <th>折合月价</th>
            <th>流量与重置</th>
            <th>名义单价</th>
            <th>来源与备注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in visibleRows" :key="p.planId">
            <td v-if="!brandId">
              <a :href="`/brands/${p.brandId}/`"><strong>{{ p.brandName }}</strong></a>
            </td>
            <td>{{ p.name }}</td>
            <td>
              <span class="ctw-badge" :class="p.billingCycle === 'monthly' ? 'ctw-badge-indigo' : p.billingCycle === 'yearly' ? 'ctw-badge-gold' : p.billingCycle === 'one_time' ? 'ctw-badge-ok' : 'ctw-badge-neutral'">
                {{ p.billingCycleLabel }}
              </span>
            </td>
            <td class="num"><strong>{{ p.priceRaw || '待核实' }}</strong></td>
            <td class="num">{{ p.monthlyEquivalentCny !== null ? `¥${p.monthlyEquivalentCny}/月` : '—' }}</td>
            <td>
              <div class="num">{{ p.trafficRaw || '未知' }}</div>
              <small class="ctw-sub-note">{{ p.trafficReset }}</small>
            </td>
            <td class="num">{{ p.pricePerGbCny !== null ? `¥${p.pricePerGbCny.toFixed(3)}/GB` : '—' }}</td>
            <td>
              <span class="ctw-sub-note">{{ p.notes || p.sourceStatus }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div v-if="!showAll && filtered.length > visibleRows.length" class="ctw-expand-row">
      <button type="button" class="ctw-btn ctw-btn-outline" @click="showAll = true">
        展开查看全部 {{ filtered.length }} 条套餐记录
      </button>
      <a href="/plans/" class="ctw-btn ctw-btn-primary">打开完整套餐价格研究库 →</a>
    </div>
  </div>
</template>

<style scoped>
.ctw-plans-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 14px;
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  margin-bottom: 10px;
}
.ctw-ctl-input,
.ctw-ctl-select,
.ctw-ctl-num {
  height: 35px;
  padding: 0 10px;
  border: 1px solid var(--ctw-border-strong);
  border-radius: var(--ctw-radius-sm);
  background: var(--ctw-surface);
  color: var(--ctw-text);
  font-size: 0.83rem;
}
.ctw-ctl-input { flex: 1; min-width: 180px; }
.ctw-ctl-num { width: 122px; }
.ctw-plans-summary {
  font-size: 0.8rem;
  color: var(--ctw-text-muted);
  margin-bottom: 8px;
}
.ctw-sub-note {
  font-size: 0.75rem;
  color: var(--ctw-text-muted);
  display: block;
  line-height: 1.4;
}
.ctw-expand-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 10px;
}
</style>

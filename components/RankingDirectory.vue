<script setup lang="ts">
import { ref, computed } from 'vue'
import brands from '../data/brands.json'
import AffiliateButton from './AffiliateButton.vue'

const props = withDefaults(defineProps<{
  initialFilter?: 'all' | 'featured' | 'clash' | 'budget' | 'iepl' | 'yearly' | 'onetime' | 'measured' | 'highTraffic'
  compact?: boolean
}>(), {
  initialFilter: 'all',
  compact: false
})

const activeTab = ref(props.initialFilter)
const searchKw = ref('')
const sortBy = ref<'order' | 'monthlyAsc' | 'yearlyAsc' | 'plansDesc'>('order')
const hideHistorical = ref(false)

const tabs = [
  { id: 'all', label: '全部 34 家' },
  { id: 'featured', label: '15家重点推荐' },
  { id: 'clash', label: 'Clash/第三方' },
  { id: 'budget', label: '低预算/性价比' },
  { id: 'iepl', label: 'IEPL/IPLC专线' },
  { id: 'yearly', label: '有年付档位' },
  { id: 'onetime', label: '一次性/不限时' },
  { id: 'measured', label: '含实测截图(18)' }
]

const filteredBrands = computed(() => {
  let list = [...brands]
  if (hideHistorical.value) {
    list = list.filter((b) => !b.isHistorical)
  }
  if (activeTab.value === 'featured') {
    list = list.filter((b) => b.order <= 15)
  } else if (activeTab.value === 'clash') {
    list = list.filter((b) => b.supportsClash)
  } else if (activeTab.value === 'budget') {
    list = list.filter((b) => (b.entryMonthlyCny !== null && b.entryMonthlyCny <= 20) || (b.minMonthlyEquivalentCny !== null && b.minMonthlyEquivalentCny <= 10))
  } else if (activeTab.value === 'iepl') {
    list = list.filter((b) => b.routes.includes('IEPL') || b.routes.includes('IPLC'))
  } else if (activeTab.value === 'yearly') {
    list = list.filter((b) => b.entryYearlyCny !== null || b.minMonthlyEquivalentCny !== null)
  } else if (activeTab.value === 'onetime') {
    list = list.filter((b) => b.entryOneTimeCny !== null)
  } else if (activeTab.value === 'measured') {
    list = list.filter((b) => b.hasMeasuredEvidence)
  } else if (activeTab.value === 'highTraffic') {
    list = list.filter((b) => b.foundedYear !== null && b.foundedYear <= 2023 || b.planCount >= 7)
  }

  const q = searchKw.value.trim().toLowerCase()
  if (q) {
    list = list.filter((b) =>
      `${b.name} ${b.slug} ${b.researchAngle} ${b.networkNotes} ${b.protocols.join(' ')} ${b.routes.join(' ')}`.toLowerCase().includes(q)
    )
  }

  if (sortBy.value === 'monthlyAsc') {
    list.sort((a, b) => (a.entryMonthlyCny ?? 9999) - (b.entryMonthlyCny ?? 9999))
  } else if (sortBy.value === 'yearlyAsc') {
    list.sort((a, b) => (a.entryYearlyCny ?? 9999) - (b.entryYearlyCny ?? 9999))
  } else if (sortBy.value === 'plansDesc') {
    list.sort((a, b) => b.planCount - a.planCount)
  } else {
    list.sort((a, b) => a.order - b.order)
  }

  return list
})
</script>

<template>
  <section class="ctw-ranking-wrap" aria-label="机场品牌纵向研究榜单">
    <div class="ctw-ranking-controls">
      <div class="ctw-tab-row" role="tablist" aria-label="榜单分类筛选">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          class="ctw-tab-btn"
          :class="{ active: activeTab === tab.id }"
          @click="activeTab = tab.id as any"
        >
          {{ tab.label }}
        </button>
      </div>

      <div class="ctw-filter-bar">
        <input
          v-model="searchKw"
          type="search"
          class="ctw-filter-input"
          placeholder="筛选品牌名、协议（VLESS/Trojan）或线路（IEPL/IPLC）…"
          aria-label="筛选榜单品牌"
        />
        <select v-model="sortBy" class="ctw-filter-select" aria-label="排序依据">
          <option value="order">默认排序：商业主推与资料库序号</option>
          <option value="monthlyAsc">按已知月付起步价（低 → 高）</option>
          <option value="yearlyAsc">按已知年付总价（低 → 高）</option>
          <option value="plansDesc">按已收录套餐档位数（多 → 少）</option>
        </select>
        <label class="ctw-checkbox-label">
          <input v-model="hideHistorical" type="checkbox" />
          <span>隐藏历史档案品牌</span>
        </label>
      </div>

      <p class="ctw-method-note">
        <strong>排列口径与商业披露：</strong>默认序列按本站唯一主推（光速云）及品牌清单 V2.2 商业推荐序排列，<strong>不是独立性能排名</strong>。切换至价格或档位排序时，仅按数据库已核对数值重排，缺失价格字段的品牌排于末尾、绝不以零值替代。当前显示 <strong>{{ filteredBrands.length }}</strong> / {{ brands.length }} 家品牌。
      </p>
    </div>

    <div v-if="filteredBrands.length === 0" class="ctw-empty-state">
      未匹配到符合当前筛选条件的品牌，请放宽关键词或取消“隐藏历史档案”勾选。
    </div>

    <div v-else class="ctw-rank-list">
      <article
        v-for="b in filteredBrands"
        :key="b.brandId"
        class="ctw-rank-card"
        :class="{ 'is-flagship': b.brandId === 'guangsuyun', 'is-historical': b.isHistorical }"
      >
        <div class="ctw-rank-head">
          <div class="ctw-rank-id">
            <span class="ctw-rank-num num">#{{ String(b.order).padStart(2, '0') }}</span>
            <div>
              <h3 class="ctw-rank-name">
                <a :href="b.canonicalUrl">{{ b.name }}</a>
              </h3>
              <div class="ctw-rank-badges">
                <span class="ctw-badge" :class="b.brandId === 'guangsuyun' ? 'ctw-badge-gold' : b.order <= 15 ? 'ctw-badge-indigo' : 'ctw-badge-neutral'">
                  {{ b.tierLabel }}
                </span>
                <span v-if="b.foundedYear" class="ctw-badge ctw-badge-neutral">{{ b.foundedYear }} 年运营</span>
                <span v-if="b.hasMeasuredEvidence" class="ctw-badge ctw-badge-ok">含 {{ b.evidenceIds.length }} 张实测截图</span>
                <span v-else class="ctw-badge ctw-badge-warn">尚未实测</span>
                <span v-if="b.isHistorical" class="ctw-badge ctw-badge-danger">历史档案</span>
                <span v-if="b.supportsClash" class="ctw-badge ctw-badge-indigo">Clash/第三方订阅资料</span>
              </div>
            </div>
          </div>

          <div class="ctw-rank-prices">
            <div class="ctw-price-cell">
              <span class="lbl">月付起步</span>
              <strong class="num">{{ b.entryMonthlyCny !== null ? `¥${b.entryMonthlyCny}` : '未提供/待核' }}</strong>
            </div>
            <div class="ctw-price-cell">
              <span class="lbl">年付起步</span>
              <strong class="num">{{ b.entryYearlyCny !== null ? `¥${b.entryYearlyCny}/年` : (b.minMonthlyEquivalentCny !== null ? `折合¥${b.minMonthlyEquivalentCny}/月` : '未提供') }}</strong>
            </div>
            <div class="ctw-price-cell">
              <span class="lbl">一次性</span>
              <strong class="num">{{ b.entryOneTimeCny !== null ? `¥${b.entryOneTimeCny}` : '无/未记录' }}</strong>
            </div>
            <div class="ctw-price-cell">
              <span class="lbl">收录档位</span>
              <strong class="num">{{ b.planCount }} 档</strong>
            </div>
          </div>
        </div>

        <div class="ctw-rank-body">
          <div class="ctw-rank-meta-grid">
            <div>
              <span class="meta-k">研究焦点：</span>
              <span>{{ b.researchAngle || '套餐周期与客户端兼容性核查' }}</span>
            </div>
            <div>
              <span class="meta-k">线路与协议（品牌资料）：</span>
              <span>{{ [...b.routes, ...b.protocols].join(' · ') || '待核实（原资料未统一披露）' }}</span>
            </div>
            <div>
              <span class="meta-k">客户端条件：</span>
              <span>{{ b.clientNotes || '以实际注册面板为准' }}</span>
            </div>
            <div>
              <span class="meta-k">核心限制与待核项：</span>
              <span>{{ b.limitsNotes || '在售状态、退款条款及实时可用性需自行复核' }}</span>
            </div>
          </div>
        </div>

        <div class="ctw-rank-foot">
          <div class="ctw-rank-foot-left">
            <a :href="b.canonicalUrl" class="ctw-btn ctw-btn-outline">查看完整研究档案 →</a>
            <a v-if="b.hasMeasuredEvidence" :href="`/performance/#ev-${b.brandId}`" class="ctw-btn ctw-btn-outline">查看实测截图</a>
            <span class="ctw-review-date">复核：{{ b.reviewedAt }}</span>
          </div>
          <div class="ctw-rank-foot-right">
            <AffiliateButton
              :brand-id="b.brandId"
              :variant="b.brandId === 'guangsuyun' ? 'gold' : 'primary'"
              :label="b.brandId === 'guangsuyun' ? '光速云主推入口' : '推广注册入口'"
              :show-promo="true"
              :show-disclosure="false"
              :compact="true"
            />
          </div>
        </div>
      </article>
    </div>

    <p class="ctw-disclosure-note" style="margin-top: 12px;">
      统一商业披露：榜单中所有“推广注册入口”均含推广链接，通过链接注册可能为本站带来佣金。本站不冒充任何服务商或 Clash 官方，亦不对各品牌长期运营、退款或解锁作绝对承诺。
    </p>
  </section>
</template>

<style scoped>
.ctw-ranking-controls {
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  padding: 13px 15px;
  margin-bottom: 16px;
}
.ctw-tab-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}
.ctw-tab-btn {
  padding: 5px 10px;
  border-radius: var(--ctw-radius-sm);
  border: 1px solid var(--ctw-border-strong);
  background: var(--ctw-surface);
  color: var(--ctw-text-secondary);
  font-size: 0.79rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.14s, border-color 0.14s, color 0.14s;
}
.ctw-tab-btn:hover {
  border-color: var(--ctw-indigo);
  color: var(--ctw-indigo);
}
.ctw-tab-btn.active {
  background: var(--ctw-indigo);
  border-color: var(--ctw-indigo);
  color: #FFFFFF;
}
.ctw-filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
  align-items: center;
  margin-bottom: 9px;
}
.ctw-filter-input,
.ctw-filter-select {
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--ctw-border-strong);
  border-radius: var(--ctw-radius-sm);
  background: var(--ctw-surface);
  color: var(--ctw-text);
  font-size: 0.84rem;
}
.ctw-filter-input {
  flex: 1;
  min-width: 210px;
}
.ctw-checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.82rem;
  color: var(--ctw-text-secondary);
  cursor: pointer;
}
.ctw-method-note {
  margin: 0 !important;
  font-size: 0.78rem;
  color: var(--ctw-text-muted);
  line-height: 1.5;
}
.ctw-rank-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ctw-rank-card {
  background: var(--ctw-surface);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  padding: 15px 16px;
  box-shadow: var(--ctw-shadow-xs);
}
.ctw-rank-card.is-flagship {
  border-color: var(--ctw-gold-border);
  border-left: 4px solid var(--ctw-gold);
  background: linear-gradient(180deg, #FFFDF8 0%, #FFFFFF 45%);
}
.ctw-rank-card.is-historical {
  background: #FAFBFD;
  border-style: dashed;
}
.ctw-rank-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 14px;
  flex-wrap: wrap;
  padding-bottom: 11px;
  border-bottom: 1px solid var(--ctw-panel);
}
.ctw-rank-id {
  display: flex;
  align-items: flex-start;
  gap: 11px;
}
.ctw-rank-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 38px;
  height: 32px;
  background: var(--ctw-indigo);
  color: #FFFFFF;
  font-size: 0.84rem;
  font-weight: 800;
  border-radius: var(--ctw-radius-sm);
}
.is-flagship .ctw-rank-num {
  background: var(--ctw-gold);
  color: #161C2C;
}
.ctw-rank-name {
  margin: 0 0 5px !important;
  font-size: 1.06rem !important;
}
.ctw-rank-name a {
  color: var(--ctw-indigo-dark);
}
.ctw-rank-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.ctw-rank-prices {
  display: grid;
  grid-template-columns: repeat(4, minmax(76px, 1fr));
  gap: 8px;
  background: var(--ctw-panel);
  padding: 8px 10px;
  border-radius: var(--ctw-radius-sm);
}
.ctw-price-cell {
  display: flex;
  flex-direction: column;
}
.ctw-price-cell .lbl {
  font-size: 0.7rem;
  color: var(--ctw-text-muted);
}
.ctw-price-cell strong {
  font-size: 0.86rem;
  color: var(--ctw-indigo-dark);
}
.ctw-rank-body {
  padding-block: 11px;
}
.ctw-rank-meta-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px 16px;
  font-size: 0.82rem;
  color: var(--ctw-text-secondary);
}
.meta-k {
  font-weight: 700;
  color: var(--ctw-text);
}
.ctw-rank-foot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  padding-top: 10px;
  border-top: 1px solid var(--ctw-panel);
}
.ctw-rank-foot-left {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}
.ctw-review-date {
  font-size: 0.75rem;
  color: var(--ctw-text-muted);
}
.ctw-empty-state {
  padding: 24px;
  text-align: center;
  background: var(--ctw-panel);
  border-radius: var(--ctw-radius-md);
  color: var(--ctw-text-muted);
}
@media (max-width: 780px) {
  .ctw-rank-prices {
    width: 100%;
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .ctw-rank-meta-grid {
    grid-template-columns: 1fr;
  }
}
</style>

<script setup lang="ts">
import { ref, computed } from 'vue'
import brands from '../data/brands.json'
import AffiliateButton from './AffiliateButton.vue'

const props = withDefaults(defineProps<{
  showFullSevenNote?: boolean
}>(), {
  showFullSevenNote: true
})

const gsy = computed(() => brands.find((b) => b.brandId === 'guangsuyun')!)
const baselinePlans = computed(() => (gsy.value as any).featuredBaselinePlans || [])
const copied = ref(false)

async function copyCode() {
  if (typeof navigator !== 'undefined' && navigator.clipboard) {
    try {
      await navigator.clipboard.writeText('AMM')
      copied.value = true
      setTimeout(() => { copied.value = false }, 2200)
    } catch {}
  }
}
</script>

<template>
  <section class="ctw-gsy-panel" aria-label="光速云唯一主推研究面板">
    <div class="ctw-gsy-header">
      <div>
        <div class="ctw-gsy-badges">
          <span class="ctw-badge ctw-badge-gold">本站唯一主推品牌</span>
          <span class="ctw-badge ctw-badge-indigo">2020 年运营（品牌资料）</span>
          <span class="ctw-badge ctw-badge-ok">6 张原始实测截图</span>
          <span class="ctw-badge ctw-badge-neutral">商业优先展示 ≠ 客观性能排名</span>
        </div>
        <h2 class="ctw-gsy-title">光速云核心套餐与技术研究面板</h2>
        <p class="ctw-gsy-desc">
          面向兼顾性价比、多周期选择（月付 / 年付 / 一次性）与 Clash / Shadowrocket / 自研客户端双支持的用户。品牌资料列有 IEPL 与部分套餐 IPLC 专线、VLESS 协议及单节点最高 2.5Gbps 标称规格（标称规格不等同实测吞吐）。
        </p>
      </div>
      <div class="ctw-gsy-cta-box">
        <div class="ctw-coupon-row">
          <span>新人优惠码：<strong>AMM</strong></span>
          <button type="button" class="ctw-copy-btn" @click="copyCode">
            {{ copied ? '已复制' : '复制优惠码' }}
          </button>
        </div>
        <p class="ctw-coupon-note">轻量版与一次性套餐当前资料标注不打折，具体折扣及适用范围以注册页实时活动为准。</p>
        <AffiliateButton brand-id="guangsuyun" variant="gold" label="前往光速云官方推广入口" :show-disclosure="true" />
      </div>
    </div>

    <!-- Fixed 4 baseline plans in strict order: 月付 → 年付 → 一次性 -->
    <div class="ctw-gsy-plan-grid">
      <article v-for="plan in baselinePlans" :key="plan.planId" class="ctw-gsy-plan-card">
        <div class="ctw-gsy-plan-top">
          <span class="ctw-badge" :class="plan.billingCycle === 'monthly' ? 'ctw-badge-indigo' : plan.billingCycle === 'yearly' ? 'ctw-badge-gold' : 'ctw-badge-ok'">
            {{ plan.billingCycleLabel }}
          </span>
          <h3>{{ plan.name }}</h3>
        </div>
        <div class="ctw-gsy-price num">{{ plan.priceRaw }}</div>
        <div class="ctw-gsy-traffic num">{{ plan.trafficRaw }}</div>
        <ul class="ctw-gsy-spec-list">
          <li><strong>重置/周期：</strong>{{ plan.trafficReset }}</li>
          <li><strong>线路规格：</strong>{{ plan.routeSpec }}</li>
          <li><strong>设备条件：</strong>{{ plan.deviceSpec }}</li>
          <li><strong>折扣规则：</strong>{{ plan.discountSpec }}</li>
        </ul>
        <div v-if="plan.pricePerGbCny" class="ctw-gsy-unit-foot num">
          <span>名义单价</span>
          <strong>约 ¥{{ plan.pricePerGbCny.toFixed(3) }}/GB</strong>
        </div>
      </article>
    </div>

    <div class="ctw-gsy-footer">
      <div class="ctw-gsy-links">
        <a href="/brands/guangsuyun/" class="ctw-btn ctw-btn-primary">阅读光速云万字深度评测</a>
        <a href="/performance/guangsuyun-lab/" class="ctw-btn ctw-btn-outline">查看 6 张实测测速与解锁截图</a>
        <a href="/brands/guangsuyun/plans-coupon/" class="ctw-btn ctw-btn-outline">套餐选型与优惠码细则</a>
        <a href="/brands/guangsuyun/vs-competitors/" class="ctw-btn ctw-btn-outline">横向对比同类品牌</a>
      </div>
      <p v-if="showFullSevenNote" class="ctw-gsy-reconcile">
        数据口径说明：以上 4 档按固定顺序（月付 → 年付 → 一次性）展示用户最新确认的主推基线；品牌历史资料库另记录流光版（¥34/268GB）、量子版（¥68/568GB）、无界版（¥138/900GB）共 7 档记录，现行在售与价格均以注册后面板为准。复核日期：2026-12-17。
      </p>
    </div>
  </section>
</template>

<style scoped>
.ctw-gsy-panel {
  background: linear-gradient(180deg, #FFFDF8 0%, #FFFFFF 28%);
  border: 1px solid var(--ctw-gold-border);
  border-top: 3px solid var(--ctw-gold);
  border-radius: var(--ctw-radius-lg);
  padding: 18px 20px;
  margin: 18px 0 24px;
  box-shadow: var(--ctw-shadow-sm);
}
.ctw-gsy-header {
  display: grid;
  grid-template-columns: minmax(0, 1.55fr) minmax(250px, 1fr);
  gap: 18px;
  align-items: start;
  margin-bottom: 16px;
}
.ctw-gsy-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}
.ctw-gsy-title {
  margin: 0 0 8px !important;
  padding: 0 !important;
  border: none !important;
  font-size: 1.24rem !important;
  color: var(--ctw-indigo-dark) !important;
}
.ctw-gsy-desc {
  margin: 0 !important;
  font-size: 0.89rem;
  color: var(--ctw-text-secondary);
}
.ctw-gsy-cta-box {
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  padding: 13px 14px;
}
.ctw-coupon-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  font-size: 0.9rem;
  margin-bottom: 6px;
}
.ctw-coupon-row strong {
  font-family: var(--ctw-font-mono);
  font-size: 1rem;
  color: var(--ctw-indigo);
  background: #FFFFFF;
  padding: 2px 7px;
  border: 1px dashed var(--ctw-gold);
  border-radius: 4px;
}
.ctw-copy-btn {
  padding: 4px 9px;
  font-size: 0.76rem;
  font-weight: 600;
  background: var(--ctw-surface);
  border: 1px solid var(--ctw-border-strong);
  border-radius: 4px;
  color: var(--ctw-indigo);
  cursor: pointer;
}
.ctw-coupon-note {
  font-size: 0.76rem;
  color: var(--ctw-text-muted);
  margin: 0 0 10px !important;
  line-height: 1.45;
}
.ctw-gsy-plan-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
  margin-bottom: 15px;
}
.ctw-gsy-plan-card {
  background: var(--ctw-surface);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
  padding: 13px 13px 12px;
  display: flex;
  flex-direction: column;
}
.ctw-gsy-plan-top {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  margin-bottom: 8px;
  min-height: 52px;
}
.ctw-gsy-plan-top h3 {
  margin: 0 !important;
  font-size: 0.94rem !important;
  line-height: 1.3 !important;
  color: var(--ctw-indigo-dark);
}
.ctw-gsy-price {
  font-size: 1.24rem;
  font-weight: 800;
  color: var(--ctw-indigo);
  line-height: 1.2;
}
.ctw-gsy-traffic {
  font-size: 0.81rem;
  font-weight: 600;
  color: var(--ctw-gold-dark);
  margin: 4px 0 10px;
  min-height: 36px;
}
.ctw-gsy-spec-list {
  list-style: none;
  margin: 0 0 10px !important;
  padding: 0 !important;
  font-size: 0.77rem;
  color: var(--ctw-text-secondary);
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.ctw-gsy-spec-list li {
  margin: 0 !important;
  line-height: 1.48;
}
.ctw-gsy-unit-foot {
  margin-top: auto;
  padding-top: 8px;
  border-top: 1px dashed var(--ctw-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 0.77rem;
  color: var(--ctw-text-muted);
}
.ctw-gsy-unit-foot strong {
  color: var(--ctw-indigo-dark);
  font-weight: 700;
}
.ctw-gsy-links {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.ctw-gsy-reconcile {
  margin: 0 !important;
  font-size: 0.77rem;
  color: var(--ctw-text-muted);
  line-height: 1.5;
}
@media (max-width: 1120px) {
  .ctw-gsy-plan-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 760px) {
  .ctw-gsy-header {
    grid-template-columns: 1fr;
  }
  .ctw-gsy-plan-grid {
    grid-template-columns: 1fr;
  }
}
</style>

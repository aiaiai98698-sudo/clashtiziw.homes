<script setup lang="ts">
import { useRoute } from 'vitepress'
import { SIDEBAR_TOPIC_GROUPS } from './data/navigation'
import AffiliateButton from '../../../components/AffiliateButton.vue'

const props = defineProps<{
  mobileOpen: boolean
}>()

const route = useRoute()

function isActive(href: string) {
  const path = route.path.endsWith('/') ? route.path : `${route.path}/`
  return path === href
}
</script>

<template>
  <aside class="ctw-sidebar" :class="{ 'mobile-open': props.mobileOpen }" aria-label="研究工作台专题导航">
    <!-- Dedicated 光速云 Sidebar Focus Card -->
    <div class="ctw-sidebar-card ctw-sidebar-flagship">
      <div class="ctw-sidebar-heading">
        <span>主推品牌研究</span>
        <span class="ctw-flagship-badge">唯一主推</span>
      </div>
      <div class="ctw-flagship-title">
        光速云（2020 年运营）
      </div>
      <p class="ctw-flagship-sub">
        IEPL/IPLC 专线 · Clash 兼容 · 6 张实测
      </p>
      <ul class="ctw-flagship-specs">
        <li class="num"><span>极速版</span><strong>¥25/月 · 168GB</strong></li>
        <li class="num"><span>轻量版</span><strong>¥99/年 · 69GB/月</strong></li>
        <li class="num"><span>斯诺克147</span><strong>¥147/次 · 247GB</strong></li>
        <li><span>新人优惠码</span><code>AMM</code></li>
      </ul>
      <div class="ctw-flagship-actions">
        <AffiliateButton brand-id="guangsuyun" variant="gold" label="光速云推广注册入口" :compact="true" :show-disclosure="true" />
        <a href="/brands/guangsuyun/" class="ctw-btn ctw-btn-outline ctw-btn-block">阅读万字深度评测 →</a>
      </div>
    </div>

    <!-- Topic Navigation Groups -->
    <nav
      v-for="grp in SIDEBAR_TOPIC_GROUPS"
      :key="grp.title"
      class="ctw-sidebar-card"
      :aria-label="grp.title"
    >
      <div class="ctw-sidebar-heading">{{ grp.title }}</div>
      <ul class="ctw-sidebar-links">
        <li v-for="lnk in grp.links" :key="lnk.href">
          <a :href="lnk.href" :class="{ active: isActive(lnk.href) }">
            <span>{{ lnk.label }}</span>
            <span aria-hidden="true" style="opacity:0.45;font-size:0.75rem;">›</span>
          </a>
        </li>
      </ul>
    </nav>

    <!-- Contact & Governance Card -->
    <div class="ctw-sidebar-card">
      <div class="ctw-sidebar-heading">编辑部与核验说明</div>
      <p style="font-size:0.77rem;color:var(--ctw-text-secondary);margin:0 0 8px;line-height:1.5;">
        本站不冒充任何机场或 Clash 官方，所有实测截图保留原时间戳与异常节点。如发现价格、链接或状态变化，欢迎纠错反馈。
      </p>
      <div style="font-size:0.79rem;font-weight:700;color:var(--ctw-indigo);">
        Telegram：@XXFF555333
      </div>
      <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:8px;font-size:0.76rem;">
        <a href="/about/">方法论与披露</a>
        <a href="/sitemap/">HTML 网站地图</a>
      </div>
    </div>
  </aside>
</template>

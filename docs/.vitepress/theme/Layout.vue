<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { useData, useRoute } from 'vitepress'
import { PRIMARY_NAV } from './data/navigation'
import WorkbenchSidebar from './WorkbenchSidebar.vue'
import PagefindSearch from '../../../components/PagefindSearch.vue'
import FaqBlock from '../../../components/FaqBlock.vue'
import FloatingReadingBar from '../../../components/FloatingReadingBar.vue'

const { page, frontmatter } = useData()
const route = useRoute()

const mobileNavOpen = ref(false)
const mobileSidebarOpen = ref(false)
const searchModalOpen = ref(false)
const readingMinutes = ref<number | null>(null)

const relatedClusterLinks = computed(() => {
  const path = route.path.endsWith('/') ? route.path : `${route.path}/`
  if (isHome.value || isNotFound.value) return []
  for (const item of PRIMARY_NAV) {
    if (item.matchPrefix !== '/' && path.startsWith(item.matchPrefix) && item.children && item.children.length > 1) {
      return item.children.filter((c) => c.href !== path).slice(0, 4)
    }
  }
  return [
    { label: '2026–2027 综合机场排行榜', href: '/ranking/', desc: '34家真实品牌纵向对照' },
    { label: '光速云万字深度评测', href: '/brands/guangsuyun/', desc: '四档基线与6张实测截图' },
    { label: '251 条套餐价格数据库', href: '/plans/', desc: '统一周期与名义单价检索' },
    { label: '12 款免费消费决策工具', href: '/tools/', desc: '本地预算、流量与排障' }
  ]
})

function enhanceCodeBlocksAndReadingTime() {
  if (typeof document === 'undefined') return
  const main = document.querySelector('#main-content .ctw-prose')
  if (!main) return

  // Compute reading time from pure Chinese text length
  const text = main.textContent || ''
  const cjkLen = (text.match(/[\u4e00-\u9fff]/g) || []).length
  readingMinutes.value = cjkLen >= 600 ? Math.max(2, Math.round(cjkLen / 450)) : null

  // Inject one-click copy buttons on every code block
  const blocks = main.querySelectorAll('pre')
  blocks.forEach((pre) => {
    if (pre.parentElement?.classList.contains('ctw-code-wrap')) return
    const wrap = document.createElement('div')
    wrap.className = 'ctw-code-wrap'
    pre.parentNode?.insertBefore(wrap, pre)
    wrap.appendChild(pre)

    const btn = document.createElement('button')
    btn.type = 'button'
    btn.className = 'ctw-code-copy'
    btn.textContent = '复制配置'
    btn.setAttribute('aria-label', '复制代码块内容')
    btn.addEventListener('click', async () => {
      const code = pre.querySelector('code')?.textContent || pre.textContent || ''
      try {
        await navigator.clipboard.writeText(code)
        btn.textContent = '已复制 ✓'
        btn.classList.add('copied')
        setTimeout(() => {
          btn.textContent = '复制配置'
          btn.classList.remove('copied')
        }, 2000)
      } catch {}
    })
    wrap.appendChild(btn)
  })
}

const isNotFound = computed(() => page.value.isNotFound || route.path.includes('/404'))
const isHome = computed(() => route.path === '/' || route.path === '/index.html')

const breadcrumbs = computed(() => {
  const map: Record<string, string> = {
    ranking: '机场推荐',
    clash: 'Clash 梯子',
    brands: '品牌评测',
    plans: '套餐价格',
    performance: '性能研究',
    clients: '客户端',
    scenarios: '使用场景',
    knowledge: '网络百科',
    guides: '使用教程',
    troubleshooting: '故障诊断',
    risks: '风险情报',
    tools: '决策工具',
    resources: '实用资源',
    about: '关于与方法论',
    sitemap: 'HTML 网站地图',
    search: '全站搜索'
  }
  const items = [{ label: '首页', href: '/' }]
  const segs = route.path.replace(/index\.html$/, '').split('/').filter(Boolean)
  let acc = ''
  segs.forEach((s, idx) => {
    acc += `/${s}`
    const isLast = idx === segs.length - 1
    items.push({
      label: isLast ? (frontmatter.value.breadcrumbLabel || page.value.title || map[s] || s) : (map[s] || s),
      href: `${acc}/`
    })
  })
  return items
})

function navActive(prefix: string) {
  if (prefix === '/') return isHome.value
  return route.path.startsWith(prefix)
}

function handleKeydown(e: KeyboardEvent) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    searchModalOpen.value = !searchModalOpen.value
  } else if (e.key === 'Escape') {
    searchModalOpen.value = false
    mobileNavOpen.value = false
  }
}

watch(() => route.path, async () => {
  mobileNavOpen.value = false
  mobileSidebarOpen.value = false
  searchModalOpen.value = false
  await nextTick()
  setTimeout(enhanceCodeBlocksAndReadingTime, 60)
})

onMounted(async () => {
  window.addEventListener('keydown', handleKeydown)
  await nextTick()
  enhanceCodeBlocksAndReadingTime()
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="ctw-app">
    <a href="#main-content" class="sr-only">跳至正文内容</a>

    <!-- Layer 1: Brand Identity Bar -->
    <header class="ctw-identity-bar">
      <div class="ctw-container ctw-identity-inner">
        <a href="/" class="ctw-brand-link" aria-label="clash梯子王首页">
          <img src="/brand/logo.svg" alt="clash梯子王 Logo" width="38" height="38" />
          <div class="ctw-brand-title">
            <span class="ctw-brand-name">clash梯子王</span>
            <span class="ctw-brand-sub">网络订阅榜单研究工作台 · clashtiziw.homes</span>
          </div>
        </a>

        <div class="ctw-identity-actions">
          <button
            type="button"
            class="ctw-search-trigger"
            aria-label="打开全站搜索"
            @click="searchModalOpen = true"
          >
            <span class="ctw-search-label">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex-shrink:0;">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </svg>
              <span class="ctw-search-text-desktop">搜索品牌、套餐、Clash…</span>
              <span class="ctw-search-text-mobile">搜索…</span>
            </span>
            <kbd class="ctw-kbd">⌘K</kbd>
          </button>

          <a href="/about/#contact" class="ctw-tg-chip">Telegram: @XXFF555333</a>

          <button
            type="button"
            class="ctw-mobile-menu-btn"
            :aria-expanded="mobileNavOpen"
            aria-controls="mobile-nav-drawer"
            @click="mobileNavOpen = !mobileNavOpen"
          >
            {{ mobileNavOpen ? '关闭导航' : '栏目导航' }}
          </button>
        </div>
      </div>
    </header>

    <!-- Layer 2: Independent Deep Indigo Horizontal Primary Nav -->
    <nav class="ctw-primary-nav" aria-label="全站一级栏目导航">
      <div class="ctw-container">
        <ul class="ctw-nav-list">
          <li v-for="item in PRIMARY_NAV" :key="item.href" class="ctw-nav-item">
            <a :href="item.href" class="ctw-nav-link" :class="{ active: navActive(item.matchPrefix) }">
              {{ item.label }}
              <span v-if="item.children && item.children.length > 1" aria-hidden="true" style="font-size:0.65rem;opacity:0.75;">▾</span>
            </a>
            <div v-if="item.children && item.children.length > 0" class="ctw-nav-dropdown">
              <a v-for="child in item.children" :key="child.href" :href="child.href">
                {{ child.label }}
                <span v-if="child.desc">{{ child.desc }}</span>
              </a>
            </div>
          </li>
        </ul>
      </div>
    </nav>

    <!-- Mobile Navigation Drawer -->
    <nav id="mobile-nav-drawer" class="ctw-mobile-drawer" :class="{ open: mobileNavOpen }" aria-label="移动端栏目导航">
      <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
        <a
          v-for="item in PRIMARY_NAV"
          :key="item.href"
          :href="item.href"
          class="ctw-btn ctw-btn-outline"
          style="justify-content:flex-start;padding:8px 10px;font-size:0.84rem;"
        >
          {{ item.label }}
        </a>
      </div>
      <div style="margin-top:10px;font-size:0.8rem;color:var(--ctw-text-muted);">
        Telegram 纠错与商务联络：<strong>@XXFF555333</strong>
      </div>
    </nav>

    <!-- Layer 3: Two-Column Research Workbench -->
    <div class="ctw-container ctw-workbench-grid">
      <div class="ctw-sidebar-col">
        <button
          type="button"
          class="ctw-mobile-sidebar-toggle"
          :aria-expanded="mobileSidebarOpen"
          @click="mobileSidebarOpen = !mobileSidebarOpen"
        >
          <span>专题分类与光速云主推面板</span>
          <span>{{ mobileSidebarOpen ? '收起 ▲' : '展开 ▼' }}</span>
        </button>
        <WorkbenchSidebar :mobile-open="mobileSidebarOpen" />
      </div>

      <main id="main-content" class="ctw-main-col" data-pagefind-body>
        <nav v-if="!isHome && !isNotFound" class="ctw-breadcrumb" aria-label="面包屑导航" data-pagefind-ignore>
          <template v-for="(c, idx) in breadcrumbs" :key="c.href">
            <a v-if="idx < breadcrumbs.length - 1" :href="c.href">{{ c.label }}</a>
            <span v-else aria-current="page">{{ c.label }}</span>
            <span v-if="idx < breadcrumbs.length - 1" aria-hidden="true">/</span>
          </template>
        </nav>

        <div v-if="isNotFound" class="ctw-prose" data-pagefind-ignore>
          <h1>404｜未找到您访问的研究页面</h1>
          <p>该路径可能已调整或不存在。请使用下方站内检索查找 34 家机场品牌、28 款客户端或直接返回核心栏目：</p>
          <PagefindSearch mode="inline" />
          <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;">
            <a href="/" class="ctw-btn ctw-btn-primary">返回研究工作台首页</a>
            <a href="/ranking/" class="ctw-btn ctw-btn-outline">综合机场排行榜</a>
            <a href="/brands/guangsuyun/" class="ctw-btn ctw-btn-gold">光速云深度评测</a>
            <a href="/sitemap/" class="ctw-btn ctw-btn-outline">查看 HTML 网站地图</a>
          </div>
        </div>

        <article v-else class="ctw-prose">
          <div v-if="!isHome && (frontmatter.reviewedAt || frontmatter.dataStatus)" class="ctw-meta-strip" data-pagefind-ignore>
            <span v-if="frontmatter.categoryLabel" class="ctw-badge ctw-badge-indigo">{{ frontmatter.categoryLabel }}</span>
            <span v-if="frontmatter.dataStatus" class="ctw-badge ctw-badge-ok">{{ frontmatter.dataStatus }}</span>
            <span v-if="frontmatter.reviewedAt">复核更新：{{ String(frontmatter.reviewedAt).slice(0, 10) }}</span>
            <span v-if="readingMinutes" class="num">预计阅读：约 {{ readingMinutes }} 分钟</span>
            <span v-if="frontmatter.sourceRef">事实来源：{{ frontmatter.sourceRef }}</span>
          </div>

          <Content />

          <FaqBlock v-if="Array.isArray(frontmatter.faqItems) && frontmatter.faqItems.length > 0 && !frontmatter.manualFaqRender" />

          <section v-if="relatedClusterLinks.length > 0" class="ctw-related-strip" aria-label="同专题延伸阅读" data-pagefind-ignore>
            <div class="ctw-related-title">同专题延伸连读</div>
            <div class="ctw-related-grid">
              <a v-for="lnk in relatedClusterLinks" :key="lnk.href" :href="lnk.href" class="ctw-related-card">
                <strong>{{ lnk.label }} →</strong>
                <span v-if="lnk.desc">{{ lnk.desc }}</span>
              </a>
            </div>
          </section>
        </article>
      </main>
    </div>

    <FloatingReadingBar />

    <!-- Footer -->
    <footer class="ctw-footer" data-pagefind-ignore>
      <div class="ctw-container">
        <div class="ctw-footer-grid">
          <div>
            <h3>clash梯子王 · clashtiziw.homes</h3>
            <p style="margin:0 0 8px;line-height:1.58;color:#CBD7EC;">
              独立中文网络订阅榜单研究工作台。专注 Clash 梯子推荐、34 家机场真实套餐口径核对、原始测速与解锁证据归档、六大平台客户端兼容性及消费决策工具。
            </p>
            <p style="margin:0;font-size:0.78rem;color:#E7B96B;">
              商业关系披露：本站唯一主推品牌为光速云，商业推广链接均标明含推广链接并可能带来佣金；商业展示与客观价格/实测数据严格分离。
            </p>
          </div>
          <div>
            <h3>榜单与品牌评测</h3>
            <ul>
              <li><a href="/ranking/">综合机场排行榜（34家）</a></li>
              <li><a href="/brands/guangsuyun/">光速云万字深度评测</a></li>
              <li><a href="/clash/">Clash 梯子兼容推荐</a></li>
              <li><a href="/plans/">全库 251 条套餐价格</a></li>
              <li><a href="/performance/">24 张原始实测证据库</a></li>
            </ul>
          </div>
          <div>
            <h3>客户端与知识库</h3>
            <ul>
              <li><a href="/clients/">28 款客户端兼容矩阵</a></li>
              <li><a href="/knowledge/">IEPL / IPLC / VLESS 百科</a></li>
              <li><a href="/guides/">订阅导入与分流教程</a></li>
              <li><a href="/troubleshooting/">节点超时与故障诊断</a></li>
              <li><a href="/scenarios/ai-office/">AI 办公与 31 款工具库</a></li>
            </ul>
          </div>
          <div>
            <h3>工具、风控与治理</h3>
            <ul>
              <li><a href="/tools/">12 款免费消费决策工具</a></li>
              <li><a href="/risks/">机场避坑与风险情报</a></li>
              <li><a href="/resources/">36 项合法免费资源</a></li>
              <li><a href="/about/">评测方法论与免责声明</a></li>
              <li><a href="/sitemap/">HTML 网站地图</a> · <a href="/rss.xml">RSS</a></li>
            </ul>
          </div>
        </div>
        <div class="ctw-footer-bottom">
          <span>© 2026 clash梯子王（clashtiziw.homes）· 非任何机场或 Clash 官方项目</span>
          <span>联络与纠错 Telegram：@XXFF555333 · 数据基线复核：2026-12-17</span>
        </div>
      </div>
    </footer>

    <!-- Pagefind Search Modal -->
    <div
      v-if="searchModalOpen"
      class="ctw-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="全站搜索弹窗"
      @click.self="searchModalOpen = false"
    >
      <div class="ctw-modal-box">
        <div class="ctw-modal-head">
          <strong>clash梯子王 · 全站 Pagefind 静态搜索</strong>
          <button type="button" class="ctw-btn ctw-btn-outline" style="padding:4px 10px;font-size:0.78rem;" @click="searchModalOpen = false">关闭 Esc</button>
        </div>
        <PagefindSearch mode="modal" @close="searchModalOpen = false" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.ctw-modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(16, 24, 39, 0.72);
  z-index: 100;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 64px 14px 20px;
}
.ctw-modal-box {
  width: min(680px, 100%);
  background: var(--ctw-surface);
  border-radius: var(--ctw-radius-lg);
  padding: 14px 16px 16px;
  box-shadow: var(--ctw-shadow-md);
  border: 1px solid var(--ctw-border-strong);
}
.ctw-modal-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 10px;
  color: var(--ctw-indigo-dark);
}
</style>

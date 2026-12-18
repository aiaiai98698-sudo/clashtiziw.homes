<script setup lang="ts">
import { ref, computed } from 'vue'
import brands from '../data/brands.json'
import plans from '../data/plans.json'
import clients from '../data/clients.json'

const props = withDefaults(defineProps<{
  initialTool?: string
  compact?: boolean
}>(), {
  initialTool: 'compare',
  compact: false
})

const activeTool = ref(props.initialTool)

const toolList = [
  { id: 'compare', num: '01', name: '品牌对比器' },
  { id: 'plan-filter', num: '02', name: '套餐价格筛选' },
  { id: 'budget', num: '03', name: '月度预算选择器' },
  { id: 'traffic', num: '04', name: '流量计算器' },
  { id: 'video', num: '05', name: '视频流量估算' },
  { id: 'monthly-yearly', num: '06', name: '月付与年付比较' },
  { id: 'unit-cost', num: '07', name: '单位流量成本计算' },
  { id: 'onetime', num: '08', name: '一次性流量比较' },
  { id: 'client-compat', num: '09', name: '客户端兼容性查询' },
  { id: 'multi-device', num: '10', name: '多设备需求匹配' },
  { id: 'troubleshoot', num: '11', name: '网络故障诊断助手' },
  { id: 'risk-check', num: '12', name: '购买风险检查清单' }
]

// Tool 1: Brand Comparator
const cmpIds = ref<string[]>(['guangsuyun', 'twilight', 'breezenet'])
const comparedBrands = computed(() => cmpIds.value.map((id) => brands.find((b) => b.brandId === id)).filter(Boolean) as typeof brands)
function toggleCmp(id: string) {
  if (cmpIds.value.includes(id)) {
    if (cmpIds.value.length > 1) cmpIds.value = cmpIds.value.filter((x) => x !== id)
  } else if (cmpIds.value.length < 4) {
    cmpIds.value = [...cmpIds.value, id]
  }
}

// Tool 2: Plan Filter
const pfCycle = ref('monthly')
const pfMaxPrice = ref(30)
const pfMinGb = ref(100)
const pfResults = computed(() => {
  return plans
    .filter((p) => (pfCycle.value === 'all' || p.billingCycle === pfCycle.value))
    .filter((p) => p.priceCny !== null && p.priceCny <= Math.max(1, pfMaxPrice.value || 0))
    .filter((p) => p.trafficGb !== null && p.trafficGb >= Math.max(0, pfMinGb.value || 0))
    .sort((a, b) => (a.priceCny ?? 9999) - (b.priceCny ?? 9999))
    .slice(0, 20)
})

// Tool 3: Monthly Budget Selector
const budgetCny = ref(25)
const allowYearlyEq = ref(true)
const budgetMatches = computed(() => {
  const bVal = Math.max(1, Number(budgetCny.value) || 0)
  return plans
    .filter((p) => {
      if (p.billingCycle === 'monthly' && p.priceCny !== null) return p.priceCny <= bVal
      if (allowYearlyEq.value && p.billingCycle === 'yearly' && p.monthlyEquivalentCny !== null) return p.monthlyEquivalentCny <= bVal
      return false
    })
    .sort((a, b) => (b.trafficGb ?? 0) - (a.trafficGb ?? 0))
    .slice(0, 15)
})

// Tool 4: Traffic Calculator
const dailyWebHours = ref(3)
const dailyAiPrompts = ref(40)
const dailyVideoHours = ref(1.5)
const monthlyDownloadsGb = ref(15)
const trafficMultiplier = ref(1)
const estimatedMonthlyGb = computed(() => {
  const web = Math.max(0, dailyWebHours.value) * 0.18 * 30
  const ai = Math.max(0, dailyAiPrompts.value) * 0.008 * 30
  const vid = Math.max(0, dailyVideoHours.value) * 1.8 * 30
  const dl = Math.max(0, monthlyDownloadsGb.value)
  const raw = web + ai + vid + dl
  return {
    rawGb: Math.round(raw * 10) / 10,
    billedGb: Math.round(raw * Math.max(0.5, trafficMultiplier.value) * 10) / 10
  }
})

// Tool 5: Video Traffic Estimator
const vidQuality = ref<'720p' | '1080p' | '1440p' | '4k'>('1080p')
const vidHoursPerDay = ref(2)
const vidRates: Record<string, number> = { '720p': 0.9, '1080p': 2.2, '1440p': 4.5, '4k': 8.5 }
const videoGbMonth = computed(() => Math.round(Math.max(0, vidHoursPerDay.value) * vidRates[vidQuality.value] * 30 * 10) / 10)

// Tool 6: Monthly vs Yearly Cost & Breakeven
const mvMonthlyPrice = ref(25)
const mvYearlyPrice = ref(99)
const mvRiskMonths = ref(6)
const mvResult = computed(() => {
  const m = Math.max(0.01, mvMonthlyPrice.value || 0.01)
  const y = Math.max(0.01, mvYearlyPrice.value || 0.01)
  const yearly12m = m * 12
  const savings = yearly12m - y
  const breakevenMonths = y / m
  const riskExposure = Math.max(0, y - m * Math.max(0, mvRiskMonths.value))
  return {
    yearlyEquivMonth: (y / 12).toFixed(2),
    annualDiff: savings.toFixed(1),
    breakevenMonths: breakevenMonths.toFixed(1),
    riskExposure: riskExposure.toFixed(1)
  }
})

// Tool 7: Unit Traffic Cost Calculator
const ucPrice = ref(25)
const ucGb = ref(168)
const ucMonths = ref(1)
const ucMultiplier = ref(1)
const ucOutput = computed(() => {
  const p = Number(ucPrice.value)
  const g = Number(ucGb.value)
  const mo = Number(ucMonths.value)
  const mul = Number(ucMultiplier.value)
  if (!(p > 0) || !(g > 0) || !(mo > 0) || !(mul > 0)) return null
  const totalNominalGb = g * mo
  const effectiveGb = totalNominalGb / mul
  return {
    nominalPerGb: (p / totalNominalGb).toFixed(4),
    effectivePerGb: (p / effectiveGb).toFixed(4),
    monthlyCost: (p / mo).toFixed(2)
  }
})

// Tool 8: One-Time Pack Comparator
const otMonthlyUseGb = ref(25)
const oneTimePlans = computed(() => {
  const use = Math.max(1, Number(otMonthlyUseGb.value) || 1)
  return plans
    .filter((p) => p.billingCycle === 'one_time' && p.priceCny !== null && p.trafficGb !== null && p.trafficGb > 0)
    .map((p) => ({
      ...p,
      estMonths: Number((p.trafficGb! / use).toFixed(1)),
      effMonthlyCost: Number((p.priceCny! / (p.trafficGb! / use)).toFixed(2))
    }))
    .sort((a, b) => (a.pricePerGbCny ?? 99) - (b.pricePerGbCny ?? 99))
})

// Tool 9: Client Compatibility Finder
const ccOs = ref('Windows')
const ccNeedClash = ref(true)
const ccResults = computed(() => {
  return clients.filter((c) => {
    if (!c.platformsRaw.toLowerCase().includes(ccOs.value.toLowerCase())) return false
    if (ccNeedClash.value && !c.isClashFamily) return false
    return !c.isDeprecated
  })
})

// Tool 10: Multi-Device Matcher
const mdDevices = ref(4)
const mdRouter = ref(false)
const mdAdvice = computed(() => {
  const n = Math.max(1, Number(mdDevices.value) || 1)
  const routerTip = mdRouter.value
    ? '计划在软路由或 OpenWrt 部署：优先确认客户端生态（OpenClash / Nikki / HomeProxy）与机场是否支持标准 Clash YAML / sing-box 订阅，不建议选择仅限专属闭源客户端的套餐。'
    : '多端各自安装客户端：优先选择支持第三方通用订阅且标注不限设备或设备上限高于当前终端数的品牌（注意“不限设备”不代表允许公开共享账号）。'
  const matched = brands
    .filter((b) => !b.isHistorical && (mdRouter.value ? b.supportsClash : true))
    .slice(0, 8)
  return { n, routerTip, matched }
})

// Tool 11: Network Troubleshooting Wizard
const tsSymptom = ref('timeout')
const tsGuide: Record<string, { title: string; steps: string[]; links: Array<{ label: string; href: string }> }> = {
  timeout: {
    title: '节点全部超时 / 延迟测试返回 Timeout',
    steps: [
      '1. 先检查本机系统时间是否与网络时间同步（误差超过 60 秒会导致 VMess/VLESS/TLS 握手失败）。',
      '2. 在客户端重新拉取一次最新订阅，排除节点域名或端口已变更的情况。',
      '3. 尝试关闭本地杀毒软件/防火墙拦截，或将代理模式从“规则”临时切换为测试单节点连通性。',
      '4. 核对所用客户端内核是否支持机场协议（如 VLESS/Hysteria 2 需 Mihomo 或 sing-box，旧版原版 Clash 无法解析）。'
    ],
    links: [{ label: '查看节点超时排查完整教程', href: '/troubleshooting/node-timeout/' }, { label: '检查客户端内核兼容', href: '/clients/' }]
  },
  subfail: {
    title: '订阅导入或更新失败（403 / 404 / 格式错误）',
    steps: [
      '1. 确认复制的是对应客户端的订阅链接（Clash YAML 与通用 Base64/sing-box JSON 不能混用）。',
      '2. 若国内网络直接拉取超时，可先检查机场是否提供备用订阅域名，或在客户端开启“使用代理更新订阅”。',
      '3. 切勿将私人订阅链接粘贴到来源不明的在线订阅转换站，避免 Token 泄露。'
    ],
    links: [{ label: '订阅导入失败排障指南', href: '/troubleshooting/subscription-failed/' }, { label: 'Clash 订阅教程', href: '/guides/clash-subscription/' }]
  },
  dns: {
    title: '网页打不开或 AI/流媒体提示所在地区不支持',
    steps: [
      '1. 检查是否开启了 Fake-IP 或合理的远程 DNS 解析，避免本地 ISP DNS 污染或泄漏。',
      '2. 检查分流规则是否误将目标域名走 DIRECT 直连（如 openai.com / claude.ai / gemini.google.com）。',
      '3. 更换节点地区（例如在 2026-08-19 实测中，部分品牌香港/日本节点无法通过 Gemini 检测，而新加坡节点可通过），并清除浏览器 Cookie 重试。'
    ],
    links: [{ label: 'DNS 与 TUN 模式排查', href: '/troubleshooting/dns-tun/' }, { label: 'AI 办公网络条件专题', href: '/scenarios/ai-office/' }]
  },
  tun: {
    title: '终端/游戏/桌面客户端不走代理（系统代理无效）',
    steps: [
      '1. 系统代理仅对遵循 HTTP/SOCKS 代理设置的浏览器和应用生效，CLI 终端、部分桌面软件和游戏通常绕过系统代理。',
      '2. 在 Clash Verge Rev 等客户端中以管理员权限安装服务模式并开启 TUN 虚拟网卡，接管三层/四层流量。',
      '3. 确认未同时开启其他 VPN、加速器或双代理工具导致路由表冲突。'
    ],
    links: [{ label: 'TUN 模式与系统代理详解', href: '/guides/tun-and-rules/' }]
  }
}

// Tool 12: Pre-Purchase Risk Checklist
const riskItems = ref([
  { id: 'r1', text: '已确认本次支付金额、计费周期与流量重置周期（区分“年付折合月价”与实际月付）', checked: false },
  { id: 'r2', text: '已核对设备数限制、流量倍率（1倍或高倍率专线节点）及是否存在单日/单线程限速条款', checked: false },
  { id: 'r3', text: '已确认自己设备的操作系统与客户端（Clash/Mihomo/Shadowrocket）是否兼容该品牌订阅格式', checked: false },
  { id: 'r4', text: '首次购买优先测试月付或低额周期，不因“永久/低价年付”一次投入超出可承受损失的预算', checked: false },
  { id: 'r5', text: '已阅读退款政策与工单入口，知晓大多数机场虚拟流量开通后不支持无条件退款', checked: false },
  { id: 'r6', text: '不会在代理连接下明文传输敏感凭证，也不向第三方公开分享私人订阅 URL 与账号密码', checked: false }
])
const riskScore = computed(() => riskItems.value.filter((i) => i.checked).length)
</script>

<template>
  <section class="ctw-tools-shell" aria-label="12款免费网络消费决策工具工作台">
    <div class="ctw-tools-tabs" role="tablist" aria-label="切换决策工具">
      <button
        v-for="t in toolList"
        :key="t.id"
        type="button"
        role="tab"
        :aria-selected="activeTool === t.id"
        class="ctw-tool-tab"
        :class="{ active: activeTool === t.id }"
        @click="activeTool = t.id"
      >
        <span class="num">{{ t.num }}</span> {{ t.name }}
      </button>
    </div>

    <div class="ctw-tool-stage">
      <!-- 01 Brand Comparator -->
      <div v-if="activeTool === 'compare'">
        <h3>01｜品牌横向对比器（最多选 4 家真实档案）</h3>
        <p class="tool-sub">点击下方品牌切换对比样本，所有数据直接读取全站统一数据库，无任何隐藏佣金权重加权。</p>
        <div class="chip-grid">
          <button
            v-for="b in brands"
            :key="b.brandId"
            type="button"
            class="chip-btn"
            :class="{ active: cmpIds.includes(b.brandId) }"
            @click="toggleCmp(b.brandId)"
          >
            {{ b.name }}
          </button>
        </div>
        <div class="ctw-table-wrap">
          <table>
            <thead>
              <tr>
                <th>对比维度</th>
                <th v-for="b in comparedBrands" :key="b.brandId">
                  <a :href="b.canonicalUrl">{{ b.name }}</a>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr><td>资料类型</td><td v-for="b in comparedBrands" :key="b.brandId">{{ b.tierLabel }} / {{ b.archiveStatus }}</td></tr>
              <tr><td>开业年份（资料）</td><td v-for="b in comparedBrands" :key="b.brandId" class="num">{{ b.foundedYear || '未知' }}</td></tr>
              <tr><td>月付起步</td><td v-for="b in comparedBrands" :key="b.brandId" class="num">{{ b.entryMonthlyCny !== null ? `¥${b.entryMonthlyCny}/月` : '未提供' }}</td></tr>
              <tr><td>年付起步</td><td v-for="b in comparedBrands" :key="b.brandId" class="num">{{ b.entryYearlyCny !== null ? `¥${b.entryYearlyCny}/年` : (b.minMonthlyEquivalentCny ? `折合¥${b.minMonthlyEquivalentCny}/月` : '未提供') }}</td></tr>
              <tr><td>一次性流量</td><td v-for="b in comparedBrands" :key="b.brandId" class="num">{{ b.entryOneTimeCny !== null ? `¥${b.entryOneTimeCny}` : '无/未记录' }}</td></tr>
              <tr><td>线路与协议资料</td><td v-for="b in comparedBrands" :key="b.brandId">{{ [...b.routes, ...b.protocols].join(' · ') || '待核实' }}</td></tr>
              <tr><td>Clash / 第三方订阅</td><td v-for="b in comparedBrands" :key="b.brandId">{{ b.supportsClash ? '资料记载支持' : '需核对（可能限专属端）' }}</td></tr>
              <tr><td>实测截图证据</td><td v-for="b in comparedBrands" :key="b.brandId">{{ b.hasMeasuredEvidence ? `已归档 ${b.evidenceIds.length} 张` : '尚未实测' }}</td></tr>
              <tr><td>关键限制</td><td v-for="b in comparedBrands" :key="b.brandId">{{ b.limitsNotes || '以实际面板为准' }}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 02 Plan Price Filter -->
      <div v-else-if="activeTool === 'plan-filter'">
        <h3>02｜套餐价格与流量筛选器</h3>
        <div class="tool-form-row">
          <label>付款周期
            <select v-model="pfCycle">
              <option value="all">全部周期</option>
              <option value="monthly">月付</option>
              <option value="yearly">年付</option>
              <option value="one_time">一次性/不限时</option>
              <option value="quarterly">季付</option>
            </select>
          </label>
          <label>实付上限（元）<input v-model.number="pfMaxPrice" type="number" min="1" /></label>
          <label>最低流量（GB）<input v-model.number="pfMinGb" type="number" min="0" /></label>
        </div>
        <p class="tool-sub">匹配到 {{ pfResults.length }} 条真实记录（展示前 20 条，按实付价格从低到高排列）：</p>
        <div class="ctw-table-wrap">
          <table>
            <thead><tr><th>品牌</th><th>套餐</th><th>周期</th><th>实付</th><th>流量</th><th>名义单价</th></tr></thead>
            <tbody>
              <tr v-for="p in pfResults" :key="p.planId">
                <td><a :href="`/brands/${p.brandId}/`">{{ p.brandName }}</a></td>
                <td>{{ p.name }}</td>
                <td>{{ p.billingCycleLabel }}</td>
                <td class="num">¥{{ p.priceCny }}</td>
                <td class="num">{{ p.trafficRaw }}</td>
                <td class="num">{{ p.pricePerGbCny !== null ? `¥${p.pricePerGbCny.toFixed(3)}/GB` : '—' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 03 Monthly Budget Selector -->
      <div v-else-if="activeTool === 'budget'">
        <h3>03｜月度预算选择器</h3>
        <div class="tool-form-row">
          <label>每月可接受预算（元）：<strong>¥{{ budgetCny }}</strong>
            <input v-model.number="budgetCny" type="range" min="5" max="150" step="1" />
          </label>
          <label class="inline-chk"><input v-model="allowYearlyEq" type="checkbox" /> 纳入年付折合月价在预算内的方案（注意需一次支付年费）</label>
        </div>
        <div class="ctw-table-wrap">
          <table>
            <thead><tr><th>品牌</th><th>套餐</th><th>类型</th><th>实付金额</th><th>折合月价</th><th>月流量</th></tr></thead>
            <tbody>
              <tr v-for="p in budgetMatches" :key="p.planId">
                <td><a :href="`/brands/${p.brandId}/`">{{ p.brandName }}</a></td>
                <td>{{ p.name }}</td>
                <td>{{ p.billingCycleLabel }}</td>
                <td class="num">{{ p.priceRaw }}</td>
                <td class="num">¥{{ p.monthlyEquivalentCny }}/月</td>
                <td class="num">{{ p.trafficRaw }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 04 Traffic Calculator -->
      <div v-else-if="activeTool === 'traffic'">
        <h3>04｜个人月度流量计算器</h3>
        <p class="tool-sub">公式：网页与社交 0.18GB/时 + AI 对话与检索 8MB/次 + 高清视频 1.8GB/时 + 月度大文件下载，再乘以节点流量倍率。</p>
        <div class="tool-form-row">
          <label>每日网页/办公时长（小时）<input v-model.number="dailyWebHours" type="number" min="0" step="0.5" /></label>
          <label>每日 AI 对话/检索次数<input v-model.number="dailyAiPrompts" type="number" min="0" step="5" /></label>
          <label>每日海外视频时长（小时）<input v-model.number="dailyVideoHours" type="number" min="0" step="0.5" /></label>
          <label>每月下载/网盘同步（GB）<input v-model.number="monthlyDownloadsGb" type="number" min="0" step="5" /></label>
          <label>常用节点流量倍率<input v-model.number="trafficMultiplier" type="number" min="0.5" max="5" step="0.5" /></label>
        </div>
        <div class="tool-result-box">
          <div>实际传输估算：<strong class="num">{{ estimatedMonthlyGb.rawGb }} GB/月</strong></div>
          <div>按 {{ trafficMultiplier }}× 倍率计费后建议选购：<strong class="num">{{ estimatedMonthlyGb.billedGb }} GB/月</strong>（建议预留 20% 冗余）</div>
        </div>
      </div>

      <!-- 05 Video Traffic Estimator -->
      <div v-else-if="activeTool === 'video'">
        <h3>05｜流媒体视频流量估算器</h3>
        <div class="tool-form-row">
          <label>常看清晰度
            <select v-model="vidQuality">
              <option value="720p">720P 高清（约 0.9 GB/小时）</option>
              <option value="1080p">1080P 全高清（约 2.2 GB/小时）</option>
              <option value="1440p">2K 1440P（约 4.5 GB/小时）</option>
              <option value="4k">4K HDR（约 8.5 GB/小时）</option>
            </select>
          </label>
          <label>每日观看时长（小时）<input v-model.number="vidHoursPerDay" type="number" min="0" max="24" step="0.5" /></label>
        </div>
        <div class="tool-result-box">
          预计单视频场景月消耗：<strong class="num">{{ videoGbMonth }} GB / 月</strong>（按 30 天估算；实际码率随平台编码 AV1/HEVC/H.264 浮动）。
        </div>
      </div>

      <!-- 06 Monthly vs Yearly -->
      <div v-else-if="activeTool === 'monthly-yearly'">
        <h3>06｜月付与年付成本及风险盈亏比较</h3>
        <div class="tool-form-row">
          <label>月付价格（元/月）<input v-model.number="mvMonthlyPrice" type="number" min="1" /></label>
          <label>年付总价（元/年）<input v-model.number="mvYearlyPrice" type="number" min="1" /></label>
          <label>假设中途仅使用月数（评估沉没风险）<input v-model.number="mvRiskMonths" type="number" min="1" max="12" /></label>
        </div>
        <div class="tool-result-box">
          <div>年付折合月价：<strong class="num">¥{{ mvResult.yearlyEquivMonth }}/月</strong>；用满 12 个月较月付节省 <strong class="num">¥{{ mvResult.annualDiff }}</strong></div>
          <div>回本月数：<strong class="num">{{ mvResult.breakevenMonths }} 个月</strong>（需稳定使用超过该月数才比月付划算）</div>
          <div>若仅使用 {{ mvRiskMonths }} 个月即停用/换站，年付多承担沉没差额：<strong class="num">¥{{ mvResult.riskExposure }}</strong></div>
        </div>
      </div>

      <!-- 07 Unit Traffic Cost -->
      <div v-else-if="activeTool === 'unit-cost'">
        <h3>07｜单位流量成本计算器（含倍率修正）</h3>
        <div class="tool-form-row">
          <label>实付总价（元）<input v-model.number="ucPrice" type="number" min="0.1" step="1" /></label>
          <label>单月或单次流量（GB）<input v-model.number="ucGb" type="number" min="1" step="10" /></label>
          <label>包含重置月数（一次性填 1，年付按月重置填 12）<input v-model.number="ucMonths" type="number" min="1" max="36" /></label>
          <label>节点倍率（1 为 1×）<input v-model.number="ucMultiplier" type="number" min="0.5" max="10" step="0.5" /></label>
        </div>
        <div v-if="ucOutput" class="tool-result-box">
          <div>折合月均支出：<strong class="num">¥{{ ucOutput.monthlyCost }}/月</strong></div>
          <div>名义每 GB 成本：<strong class="num">¥{{ ucOutput.nominalPerGb }}/GB</strong></div>
          <div>计入 {{ ucMultiplier }}× 倍率后的有效每 GB 成本：<strong class="num">¥{{ ucOutput.effectivePerGb }}/GB</strong>（未用完月度重置流量不自动结转）</div>
        </div>
        <div v-else class="tool-result-box">请输入大于 0 的有效价格、流量、周期与倍率数值。</div>
      </div>

      <!-- 08 One-Time Pack Comparator -->
      <div v-else-if="activeTool === 'onetime'">
        <h3>08｜一次性 / 不限时流量套餐横向比较</h3>
        <div class="tool-form-row">
          <label>预计每月实际用量（GB）<input v-model.number="otMonthlyUseGb" type="number" min="1" step="5" /></label>
        </div>
        <p class="tool-sub">公式：预计可用月数 = 总流量 ÷ 预计月用量（仅为数学估算，不构成服务商永久运营承诺）。</p>
        <div class="ctw-table-wrap">
          <table>
            <thead><tr><th>品牌</th><th>套餐名称</th><th>实付价格</th><th>一次性总流量</th><th>每GB单价</th><th>预计可用月数</th><th>折合月成本</th></tr></thead>
            <tbody>
              <tr v-for="p in oneTimePlans" :key="p.planId">
                <td><a :href="`/brands/${p.brandId}/`">{{ p.brandName }}</a></td>
                <td>{{ p.name }}</td>
                <td class="num">¥{{ p.priceCny }}</td>
                <td class="num">{{ p.trafficGb }} GB</td>
                <td class="num">¥{{ p.pricePerGbCny?.toFixed(3) }}/GB</td>
                <td class="num">约 {{ p.estMonths }} 个月</td>
                <td class="num">约 ¥{{ p.effMonthlyCost }}/月</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 09 Client Compatibility Finder -->
      <div v-else-if="activeTool === 'client-compat'">
        <h3>09｜客户端系统与 Clash 生态兼容性查询</h3>
        <div class="tool-form-row">
          <label>操作系统 / 设备
            <select v-model="ccOs">
              <option value="Windows">Windows</option>
              <option value="macOS">macOS</option>
              <option value="Android">Android</option>
              <option value="iOS">iOS / iPadOS</option>
              <option value="Linux">Linux</option>
              <option value="OpenWrt">OpenWrt 路由器</option>
            </select>
          </label>
          <label class="inline-chk"><input v-model="ccNeedClash" type="checkbox" /> 仅筛选 Clash / Mihomo 生态（排除已停更历史档案）</label>
        </div>
        <div class="ctw-table-wrap">
          <table>
            <thead><tr><th>客户端</th><th>覆盖平台</th><th>核心研究特点</th><th>详情教程</th></tr></thead>
            <tbody>
              <tr v-for="c in ccResults" :key="c.clientId">
                <td><strong>{{ c.name }}</strong></td>
                <td>{{ c.platformsRaw }}</td>
                <td>{{ c.researchFocus }}</td>
                <td><a :href="c.canonicalUrl">打开档案 →</a></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- 10 Multi-Device Matcher -->
      <div v-else-if="activeTool === 'multi-device'">
        <h3>10｜多设备与家庭/办公需求匹配</h3>
        <div class="tool-form-row">
          <label>常用终端数量（手机+电脑+平板）<input v-model.number="mdDevices" type="number" min="1" max="20" /></label>
          <label class="inline-chk"><input v-model="mdRouter" type="checkbox" /> 需要在 OpenWrt / 软路由部署透明代理</label>
        </div>
        <div class="tool-result-box">
          <p style="margin:0 0 8px;"><strong>配置建议（{{ mdAdvice.n }} 台终端）：</strong>{{ mdAdvice.routerTip }}</p>
          <p style="margin:0;">可优先核对以下已收录品牌档案的设备权益与订阅条件：
            <span v-for="(b, idx) in mdAdvice.matched" :key="b.brandId">
              <a :href="b.canonicalUrl">{{ b.name }}</a><span v-if="idx < mdAdvice.matched.length - 1">、</span>
            </span>
          </p>
        </div>
      </div>

      <!-- 11 Troubleshooting Wizard -->
      <div v-else-if="activeTool === 'troubleshoot'">
        <h3>11｜网络故障诊断辅助决策树</h3>
        <div class="chip-grid">
          <button type="button" class="chip-btn" :class="{ active: tsSymptom === 'timeout' }" @click="tsSymptom = 'timeout'">节点全部超时</button>
          <button type="button" class="chip-btn" :class="{ active: tsSymptom === 'subfail' }" @click="tsSymptom = 'subfail'">订阅导入/更新失败</button>
          <button type="button" class="chip-btn" :class="{ active: tsSymptom === 'dns' }" @click="tsSymptom = 'dns'">AI/流媒体地区受限</button>
          <button type="button" class="chip-btn" :class="{ active: tsSymptom === 'tun' }" @click="tsSymptom = 'tun'">桌面软件/终端不走代理</button>
        </div>
        <div class="tool-result-box">
          <h4 style="margin:0 0 8px;">{{ tsGuide[tsSymptom].title }}</h4>
          <ul style="margin:0 0 10px;padding-left:18px;">
            <li v-for="s in tsGuide[tsSymptom].steps" :key="s">{{ s }}</li>
          </ul>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <a v-for="lnk in tsGuide[tsSymptom].links" :key="lnk.href" :href="lnk.href" class="ctw-btn ctw-btn-outline">{{ lnk.label }} →</a>
          </div>
        </div>
      </div>

      <!-- 12 Risk Checklist -->
      <div v-else-if="activeTool === 'risk-check'">
        <h3>12｜机场订阅购买前风险检查清单</h3>
        <p class="tool-sub">逐项核对以下 6 项消费风控条件，避免在未核实条款前盲目购买多年付或高价套餐。当前完成：<strong>{{ riskScore }} / {{ riskItems.length }}</strong></p>
        <ul class="risk-list">
          <li v-for="item in riskItems" :key="item.id">
            <label>
              <input v-model="item.checked" type="checkbox" />
              <span>{{ item.text }}</span>
            </label>
          </li>
        </ul>
        <div class="tool-result-box" style="margin-top:10px;">
          <span v-if="riskScore === riskItems.length">已完成全部 6 项购前风控核查，可结合 <a href="/ranking/">综合排行榜</a> 或 <a href="/plans/">套餐数据库</a> 自主选择。</span>
          <span v-else>尚有 {{ riskItems.length - riskScore }} 项未勾选，建议付款前先查阅 <a href="/risks/">机场风险情报与避坑指南</a>。</span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.ctw-tools-shell {
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-lg);
  background: var(--ctw-surface);
  overflow: hidden;
  margin: 16px 0 22px;
  box-shadow: var(--ctw-shadow-xs);
}
.ctw-tools-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 11px 13px;
  background: var(--ctw-panel);
  border-bottom: 1px solid var(--ctw-border);
}
.ctw-tool-tab {
  padding: 6px 10px;
  font-size: 0.79rem;
  font-weight: 600;
  border-radius: var(--ctw-radius-sm);
  border: 1px solid var(--ctw-border-strong);
  background: var(--ctw-surface);
  color: var(--ctw-text-secondary);
  cursor: pointer;
}
.ctw-tool-tab.active {
  background: var(--ctw-indigo);
  border-color: var(--ctw-indigo);
  color: #FFFFFF;
}
.ctw-tool-stage {
  padding: 16px 18px;
}
.ctw-tool-stage h3 {
  margin: 0 0 8px !important;
  color: var(--ctw-indigo-dark) !important;
}
.tool-sub {
  font-size: 0.82rem;
  color: var(--ctw-text-muted);
  margin: 0 0 12px !important;
}
.tool-form-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: flex-end;
  background: var(--ctw-panel);
  padding: 12px 14px;
  border-radius: var(--ctw-radius-sm);
  margin-bottom: 12px;
}
.tool-form-row label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--ctw-text-secondary);
}
.tool-form-row label.inline-chk {
  flex-direction: row;
  align-items: center;
  gap: 6px;
}
.tool-form-row input[type="number"],
.tool-form-row select {
  height: 34px;
  padding: 0 9px;
  border: 1px solid var(--ctw-border-strong);
  border-radius: var(--ctw-radius-sm);
  background: var(--ctw-surface);
  color: var(--ctw-text);
  font-size: 0.85rem;
}
.tool-result-box {
  background: var(--ctw-indigo-soft);
  border: 1px solid var(--ctw-border-strong);
  border-left: 3px solid var(--ctw-indigo);
  border-radius: var(--ctw-radius-sm);
  padding: 12px 14px;
  font-size: 0.88rem;
  line-height: 1.6;
}
.chip-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 12px;
}
.chip-btn {
  padding: 5px 10px;
  font-size: 0.78rem;
  font-weight: 600;
  border-radius: 99px;
  border: 1px solid var(--ctw-border-strong);
  background: var(--ctw-surface);
  color: var(--ctw-text-secondary);
  cursor: pointer;
}
.chip-btn.active {
  background: var(--ctw-indigo);
  border-color: var(--ctw-indigo);
  color: #FFFFFF;
}
.risk-list {
  list-style: none !important;
  padding: 0 !important;
  margin: 0 !important;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.risk-list li label {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 9px 11px;
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-sm);
  font-size: 0.85rem;
  cursor: pointer;
}
</style>

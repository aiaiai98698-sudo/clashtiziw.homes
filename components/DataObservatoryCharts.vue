<script setup lang="ts">
import { computed } from 'vue'
import brands from '../data/brands.json'
import evidence from '../data/evidence.json'

const props = withDefaults(defineProps<{
  chart?: 'monthly-price' | 'evidence-coverage' | 'network-topology' | 'gsy-unlock-matrix'
}>(), {
  chart: 'monthly-price'
})

// Chart 1: Brands with real verified monthly entry prices (non-historical, top 16)
const monthlyPriceBars = computed(() => {
  return brands
    .filter((b) => !b.isHistorical && b.entryMonthlyCny !== null && b.entryMonthlyCny > 0)
    .sort((a, b) => (a.entryMonthlyCny ?? 999) - (b.entryMonthlyCny ?? 999))
    .slice(0, 16)
})

const maxMonthly = computed(() => Math.max(...monthlyPriceBars.value.map((b) => b.entryMonthlyCny || 0), 30))

// Chart 2: Data & Evidence Completeness Coverage across all 34 brands
const coverageStats = computed(() => {
  const total = brands.length
  const fullPlans = brands.filter((b) => b.hasFullPlanTable).length
  const measured = brands.filter((b) => b.hasMeasuredEvidence).length
  const clashOk = brands.filter((b) => b.supportsClash).length
  const historical = brands.filter((b) => b.isHistorical).length
  return [
    { label: '已收录完整多档套餐表', count: fullPlans, total, color: '#54C6A0', note: '其余 12 家仅含入门基础资料，不推算总额' },
    { label: '含原始测速/解锁实测截图', count: measured, total, color: '#8CA9D6', note: `共 ${evidence.length} 张原始截图；其余 ${total - measured} 家标为尚未实测` },
    { label: '资料记载支持 Clash/第三方订阅', count: clashOk, total, color: '#E7B96B', note: '具体兼容性仍需按套餐与内核核对' },
    { label: '标记为历史归档状态', count: historical, total, color: '#F08B94', note: '现行运营与在售状态待核实' }
  ]
})

// Chart 4: Guangsuyun 2026-08-19 Multi-ISP & Unlock Matrix (verbatim from 5 original screenshots)
const gsyUnlockRows = [
  { region: '新加坡 (SG 专线/标准)', telecom: '平均 42.75MB (SG05)', cmcc: '平均 53.12MB (SG01)', unicom: '平均 41.85MB (SG01)', netflix: '解锁 (SG)', disney: '解锁 (SG)', openai: '解锁 (SG)', gemini: '解锁 (SG)', status: 'ok' },
  { region: '日本 (JP)', telecom: '平均 49.38MB (JP09)', cmcc: '平均 52.89MB (JP01)', unicom: '平均 34.50MB (JP08)', netflix: '解锁 (JP)', disney: '解锁 (JP)', openai: '解锁 (JP)', gemini: '失败', status: 'warn' },
  { region: '香港专线 (HK)', telecom: '平均 41.77MB / RTT 20ms', cmcc: '平均 52.04MB / RTT 23ms', unicom: '平均 35.93MB (HK07)', netflix: '解锁 (HK)', disney: '解锁 (HK)', openai: '仅 APP (HK)', gemini: '失败', status: 'warn' },
  { region: '台湾 (TW)', telecom: '平均 42.67MB (TW02)', cmcc: '平均 51.92MB (TW03)', unicom: '平均 37.49MB (TW03)', netflix: '解锁 (TW)', disney: '失败', openai: '解锁 (US)', gemini: '失败', status: 'warn' },
  { region: '美国 (US)', telecom: '平均 34.85MB (US07)', cmcc: '平均 38.99MB (US02)', unicom: '平均 22.17MB (US01)', netflix: '解锁 (US)', disney: '解锁 (US)', openai: '解锁 (US)', gemini: '失败', status: 'warn' },
  { region: '土耳其 / 马来西亚', telecom: '11.88–13.76MB', cmcc: '12.00–20.41MB', unicom: '10.96–14.11MB', netflix: '解锁 (TR/HK)', disney: 'TR 失败 / MY 解锁', openai: '解锁 (TR/MY)', gemini: '解锁 (TR/MY)', status: 'ok' }
]
</script>

<template>
  <section class="obs-frame" aria-label="专业网络数据可视化报告">
    <!-- CHART 1: Monthly Price Bar Chart -->
    <template v-if="chart === 'monthly-price'">
      <header class="obs-head">
        <div>
          <span class="obs-tag">套餐价格对照 · 零基线条形图</span>
          <h3>已核对月付起步价对比（人民币 CNY/月）</h3>
        </div>
        <div class="obs-meta">来源：品牌资料数据库 · 复核日期：2026-12-17</div>
      </header>

      <div class="obs-svg-scroll">
        <svg viewBox="0 0 760 440" width="760" height="440" role="img" aria-label="16家机场品牌月付起步价零基线条形图">
          <rect x="0" y="0" width="760" height="440" fill="#172235" rx="8" />
          <line v-for="t in [0, 10, 20, 30]" :key="t" :x1="130 + (t / maxMonthly) * 540" y1="24" :x2="130 + (t / maxMonthly) * 540" y2="396" stroke="#29374B" stroke-dasharray="3,3" />
          <text v-for="t in [0, 10, 20, 30]" :key="`lbl-${t}`" :x="130 + (t / maxMonthly) * 540" y="418" fill="#B3C0D1" font-size="11" text-anchor="middle">¥{{ t }}</text>
          <g v-for="(b, i) in monthlyPriceBars" :key="b.brandId">
            <text x="122" :y="42 + i * 23" fill="#F1F5F9" font-size="12" text-anchor="end">{{ b.name }}</text>
            <rect
              x="130"
              :y="30 + i * 23"
              :width="Math.max(8, ((b.entryMonthlyCny || 0) / maxMonthly) * 540)"
              height="15"
              rx="3"
              :fill="b.brandId === 'guangsuyun' ? '#E7B96B' : '#8CA9D6'"
            />
            <text :x="138 + Math.max(8, ((b.entryMonthlyCny || 0) / maxMonthly) * 540)" :y="42 + i * 23" fill="#F1F5F9" font-size="11" font-weight="700">
              ¥{{ b.entryMonthlyCny }}/月
            </text>
          </g>
          <text x="744" y="432" fill="#B3C0D1" opacity="0.45" font-size="10" text-anchor="end">整理/制图：clash梯子王 (clashtiziw.homes)</text>
        </svg>
      </div>

      <p class="obs-note">
        口径说明：仅纳入非历史档案且具备明确实际月付报价的品牌（不含仅提供年付折合月价的品牌）。金色条目为本站唯一主推品牌光速云（极速版 ¥25/月 168GB）。月付起步价高低不直接代表线路品质或流量额度。
      </p>
    </template>

    <!-- CHART 2: Evidence & Data Completeness Coverage -->
    <template v-else-if="chart === 'evidence-coverage'">
      <header class="obs-head">
        <div>
          <span class="obs-tag">事实证据完整度报告 · 34 家样本分母</span>
          <h3>全站 34 家机场品牌资料与实测证据覆盖统计</h3>
        </div>
        <div class="obs-meta">统计口径：仅反映资料完备度，不构成速度或安全评分 · 2026-12-17</div>
      </header>

      <div class="obs-cov-grid">
        <div v-for="item in coverageStats" :key="item.label" class="obs-cov-card">
          <div class="obs-cov-top">
            <span>{{ item.label }}</span>
            <strong class="num" :style="{ color: item.color }">{{ item.count }} / {{ item.total }}</strong>
          </div>
          <div class="obs-bar-track">
            <div class="obs-bar-fill" :style="{ width: `${Math.round((item.count / item.total) * 100)}%`, background: item.color }"></div>
          </div>
          <small>{{ item.note }}</small>
        </div>
      </div>

      <p class="obs-note">
        透明披露：16 家尚未提供原始测速截图的品牌统一标注“尚未实测”，不以 0 值、估算值或文字宣传冒充实测结果。
      </p>
    </template>

    <!-- CHART 3: Network Path Principle Diagram -->
    <template v-else-if="chart === 'network-topology'">
      <header class="obs-head">
        <div>
          <span class="obs-tag">通用技术原理示意 · 非特定品牌实测物理拓扑</span>
          <h3>代理订阅传输路径与线路层级原理图</h3>
        </div>
        <div class="obs-meta">整理/制图：clash梯子王 · 概念教学示意</div>
      </header>

      <div class="obs-svg-scroll">
        <svg viewBox="0 0 820 230" width="820" height="230" role="img" aria-label="用户设备经本地客户端、国内入口、跨境专线或公网中转到达境外落地与目标服务的技术原理示意图">
          <rect x="0" y="0" width="820" height="230" fill="#172235" rx="8" />
          <!-- Nodes -->
          <rect x="20" y="70" width="128" height="72" rx="8" fill="#1E2B40" stroke="#8CA9D6" stroke-width="1.5" />
          <text x="84" y="100" fill="#F1F5F9" font-size="13" font-weight="700" text-anchor="middle">用户设备</text>
          <text x="84" y="122" fill="#B3C0D1" font-size="10.5" text-anchor="middle">Clash/Mihomo/sing-box</text>

          <rect x="188" y="70" width="132" height="72" rx="8" fill="#1E2B40" stroke="#54C6A0" stroke-width="1.5" />
          <text x="254" y="100" fill="#F1F5F9" font-size="13" font-weight="700" text-anchor="middle">本地代理入口</text>
          <text x="254" y="122" fill="#B3C0D1" font-size="10.5" text-anchor="middle">系统代理 / TUN / DNS</text>

          <rect x="364" y="34" width="148" height="62" rx="8" fill="#1E2B40" stroke="#E7B96B" stroke-width="1.6" />
          <text x="438" y="61" fill="#E7B96B" font-size="12.5" font-weight="700" text-anchor="middle">跨境专线层 (示意)</text>
          <text x="438" y="80" fill="#B3C0D1" font-size="10" text-anchor="middle">IEPL / IPLC 私有传输</text>

          <rect x="364" y="120" width="148" height="62" rx="8" fill="#1E2B40" stroke="#A0AABC" stroke-dasharray="4,3" stroke-width="1.4" />
          <text x="438" y="147" fill="#F1F5F9" font-size="12.5" font-weight="700" text-anchor="middle">公网中转/直连层</text>
          <text x="438" y="166" fill="#B3C0D1" font-size="10" text-anchor="middle">BGP 多线 / 普通国际出口</text>

          <rect x="556" y="70" width="112" height="72" rx="8" fill="#1E2B40" stroke="#8CA9D6" stroke-width="1.5" />
          <text x="612" y="100" fill="#F1F5F9" font-size="13" font-weight="700" text-anchor="middle">境外落地出口</text>
          <text x="612" y="122" fill="#B3C0D1" font-size="10" text-anchor="middle">机房 IP / 原生 IP</text>

          <rect x="702" y="70" width="98" height="72" rx="8" fill="#1E2B40" stroke="#54C6A0" stroke-width="1.5" />
          <text x="751" y="100" fill="#F1F5F9" font-size="13" font-weight="700" text-anchor="middle">目标服务</text>
          <text x="751" y="122" fill="#B3C0D1" font-size="10" text-anchor="middle">AI / 流媒体 / 网页</text>

          <!-- Connectors -->
          <line x1="148" y1="106" x2="188" y2="106" stroke="#8CA9D6" stroke-width="2" />
          <path d="M320 94 L364 65" stroke="#E7B96B" stroke-width="2" fill="none" />
          <path d="M320 118 L364 150" stroke="#A0AABC" stroke-width="1.6" stroke-dasharray="4,3" fill="none" />
          <path d="M512 65 L556 94" stroke="#E7B96B" stroke-width="2" fill="none" />
          <path d="M512 150 L556 118" stroke="#A0AABC" stroke-width="1.6" stroke-dasharray="4,3" fill="none" />
          <line x1="668" y1="106" x2="702" y2="106" stroke="#54C6A0" stroke-width="2" />

          <text x="20" y="212" fill="#B3C0D1" font-size="10.5">图例：实线表示原理级专线通道概念；虚线表示公网中转/直连路径。具体品牌的真实物理路径未公开核实时不作推断。</text>
          <text x="804" y="212" fill="#B3C0D1" opacity="0.45" font-size="10" text-anchor="end">clash梯子王</text>
        </svg>
      </div>
    </template>

    <!-- CHART 4: Guangsuyun 2026-08-19 3-ISP & AI/Streaming Matrix -->
    <template v-else-if="chart === 'gsy-unlock-matrix'">
      <header class="obs-head">
        <div>
          <span class="obs-tag">光速云实测快照矩阵 · 2026-08-19 批次</span>
          <h3>光速云三网 2Gbps 测速与 AI / 流媒体脚本检测摘录</h3>
        </div>
        <div class="obs-meta">来源：用户提供 5 张 MiaoKo 原始截图 · 保留失败与限区记录</div>
      </header>

      <div class="obs-table-wrap">
        <table class="obs-table">
          <thead>
            <tr>
              <th>节点地区</th>
              <th>长沙电信 @2Gbps</th>
              <th>广西移动 @2Gbps</th>
              <th>河北联通 @2Gbps</th>
              <th>Netflix</th>
              <th>Disney+</th>
              <th>OpenAI</th>
              <th>Gemini</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="r in gsyUnlockRows" :key="r.region">
              <td><strong>{{ r.region }}</strong></td>
              <td class="num">{{ r.telecom }}</td>
              <td class="num">{{ r.cmcc }}</td>
              <td class="num">{{ r.unicom }}</td>
              <td><span class="obs-pill ok">{{ r.netflix }}</span></td>
              <td><span class="obs-pill" :class="r.disney.includes('失败') ? 'fail' : 'ok'">{{ r.disney }}</span></td>
              <td><span class="obs-pill" :class="r.openai.includes('仅') ? 'warn' : 'ok'">{{ r.openai }}</span></td>
              <td><span class="obs-pill" :class="r.gemini === '失败' ? 'fail' : 'ok'">{{ r.gemini }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p class="obs-note">
        重要局限：本表严格摘录自 2026-08-19 批次原始截图（长沙电信/广西移动/河北联通 62 节点 Shadowsocks 测试）。如实记录香港 OpenAI 仅 APP、美/日/港/台 Gemini 失败、德国01 异常低速等原始结果；不代表永久解锁或长期稳定性。
      </p>
    </template>
  </section>
</template>

<style scoped>
.obs-frame {
  background: var(--obs-bg);
  color: var(--obs-text);
  border: 1px solid var(--obs-border);
  border-radius: var(--ctw-radius-lg);
  padding: 16px 18px;
  margin: 18px 0 22px;
}
.obs-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
}
.obs-tag {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  color: var(--obs-warn);
  background: rgba(231, 185, 107, 0.14);
  border: 1px solid rgba(231, 185, 107, 0.35);
  padding: 2px 8px;
  border-radius: 4px;
  margin-bottom: 6px;
}
.obs-head h3 {
  margin: 0 !important;
  color: var(--obs-text) !important;
  font-size: 1.04rem !important;
}
.obs-meta {
  font-size: 0.76rem;
  color: var(--obs-muted);
}
.obs-svg-scroll {
  overflow-x: auto;
  border-radius: var(--ctw-radius-sm);
}
.obs-svg-scroll svg {
  display: block;
  max-width: 100%;
  height: auto;
}
.obs-note {
  margin: 10px 0 0 !important;
  font-size: 0.78rem;
  color: var(--obs-muted) !important;
  line-height: 1.5;
}
.obs-cov-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}
.obs-cov-card {
  background: var(--obs-panel);
  border: 1px solid var(--obs-border);
  border-radius: var(--ctw-radius-sm);
  padding: 12px 13px;
}
.obs-cov-top {
  display: flex;
  justify-content: space-between;
  font-size: 0.86rem;
  margin-bottom: 7px;
}
.obs-bar-track {
  height: 8px;
  background: var(--obs-grid);
  border-radius: 99px;
  overflow: hidden;
  margin-bottom: 6px;
}
.obs-bar-fill {
  height: 100%;
  border-radius: 99px;
}
.obs-cov-card small {
  font-size: 0.75rem;
  color: var(--obs-muted);
}
.obs-table-wrap {
  overflow-x: auto;
}
.obs-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.8rem;
  min-width: 680px;
  display: table !important;
  margin: 0 !important;
}
.obs-table th {
  background: var(--obs-panel) !important;
  color: var(--obs-muted) !important;
  border-bottom: 1px solid var(--obs-border) !important;
  padding: 8px 9px !important;
}
.obs-table td {
  background: var(--obs-panel-2);
  color: var(--obs-text);
  border-bottom: 1px solid var(--obs-border) !important;
  padding: 8px 9px !important;
}
.obs-pill {
  display: inline-block;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.73rem;
  font-weight: 700;
  white-space: nowrap;
}
.obs-pill.ok { background: rgba(84, 198, 160, 0.16); color: #54C6A0; }
.obs-pill.warn { background: rgba(231, 185, 107, 0.16); color: #E7B96B; }
.obs-pill.fail { background: rgba(240, 139, 148, 0.16); color: #F08B94; }
@media (max-width: 720px) {
  .obs-cov-grid {
    grid-template-columns: 1fr;
  }
}
</style>

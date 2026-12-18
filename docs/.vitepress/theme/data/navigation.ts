export interface NavChild {
  label: string
  href: string
  desc?: string
}

export interface NavItem {
  label: string
  href: string
  matchPrefix: string
  children?: NavChild[]
}

export const PRIMARY_NAV: NavItem[] = [
  { label: '首页', href: '/', matchPrefix: '/' },
  {
    label: '机场推荐',
    href: '/ranking/',
    matchPrefix: '/ranking/',
    children: [
      { label: '综合机场排行榜', href: '/ranking/', desc: '34家真实品牌纵向对照' },
      { label: '性价比与低价机场', href: '/ranking/budget/', desc: '月付20元内与年付入门筛选' },
      { label: '专线与高速机场', href: '/ranking/iepl-iplc/', desc: 'IEPL/IPLC 线路与带宽核查' },
      { label: '年付与不限时套餐', href: '/ranking/yearly-onetime/', desc: '低门槛年付及按量备用方案' },
      { label: '大流量与老牌机场', href: '/ranking/high-traffic/', desc: '2020–2023老牌及500GB+档位' }
    ]
  },
  {
    label: 'Clash梯子',
    href: '/clash/',
    matchPrefix: '/clash/',
    children: [
      { label: 'Clash 梯子推荐榜', href: '/clash/', desc: 'Mihomo/Clash 订阅兼容专题' },
      { label: 'Clash 订阅与分流教程', href: '/guides/clash-subscription/', desc: '导入、规则组与 TUN 模式' },
      { label: 'Clash 客户端大全', href: '/clients/', desc: 'Clash Verge Rev / FlClash / Stash' }
    ]
  },
  {
    label: '品牌评测',
    href: '/brands/',
    matchPrefix: '/brands/',
    children: [
      { label: '光速云深度评测（主推）', href: '/brands/guangsuyun/', desc: '万字级综合评测与6张实测图' },
      { label: '34 家品牌总库', href: '/brands/', desc: '完整档案、原值链接与筛选' },
      { label: '光速云套餐与优惠码', href: '/brands/guangsuyun/plans-coupon/', desc: 'AMM 优惠码与四档基线拆解' },
      { label: '光速云同类横向对比', href: '/brands/guangsuyun/vs-competitors/', desc: '对照暮光加速、星岛梦与微风网络' }
    ]
  },
  {
    label: '套餐价格',
    href: '/plans/',
    matchPrefix: '/plans/',
    children: [
      { label: '全库 251 条套餐数据库', href: '/plans/', desc: '统一周期、实付金额与每GB单价' },
      { label: '单位流量成本研究', href: '/plans/cost-analysis/', desc: '月付、年付与一次性口径拆解' }
    ]
  },
  {
    label: '性能研究',
    href: '/performance/',
    matchPrefix: '/performance/',
    children: [
      { label: '24 张原始实测证据库', href: '/performance/', desc: '覆盖18家品牌，保留异常值与局限' },
      { label: '光速云三网测速与解锁实测', href: '/performance/guangsuyun-lab/', desc: '电信/移动/联通与70节点流媒体快照' },
      { label: '测速方法与口径说明', href: '/performance/methodology/', desc: '为什么不把单日截图当长期排名' }
    ]
  },
  {
    label: '客户端',
    href: '/clients/',
    matchPrefix: '/clients/',
    children: [
      { label: '28 款客户端兼容矩阵', href: '/clients/', desc: 'Windows/macOS/Android/iOS/Linux/路由器' },
      { label: 'Windows 客户端推荐', href: '/clients/platform-windows/', desc: 'Clash Verge Rev / v2rayN / FlClash' },
      { label: 'macOS 客户端推荐', href: '/clients/platform-macos/', desc: 'Clash Verge Rev / ClashX Meta / Mihomo' },
      { label: 'Android 与 iOS 客户端', href: '/clients/platform-mobile/', desc: 'Shadowrocket / Stash / v2rayNG / Karing' },
      { label: 'Linux 与路由器客户端', href: '/clients/platform-router-linux/', desc: 'OpenClash / Nikki / sing-box' }
    ]
  },
  {
    label: '使用场景',
    href: '/scenarios/',
    matchPrefix: '/scenarios/',
    children: [
      { label: '使用场景总览', href: '/scenarios/', desc: '新手、学生、办公、多设备选型' },
      { label: 'AI 办公与 31 款 AI 工具', href: '/scenarios/ai-office/', desc: 'ChatGPT / Claude / Gemini 地区与工具库' },
      { label: '流媒体与跨境电商', href: '/scenarios/streaming-crossborder/', desc: 'Netflix / Disney+ / TikTok 解锁条件' }
    ]
  },
  {
    label: '网络百科',
    href: '/knowledge/',
    matchPrefix: '/knowledge/',
    children: [
      { label: '网络线路与协议百科', href: '/knowledge/', desc: 'IEPL / IPLC / BGP / VLESS / Hysteria 2' },
      { label: '使用教程中心', href: '/guides/', desc: '新手入门、订阅导入与分流规则' },
      { label: '故障诊断中心', href: '/troubleshooting/', desc: '节点超时、订阅失败与 DNS 排查' }
    ]
  },
  {
    label: '风险情报',
    href: '/risks/',
    matchPrefix: '/risks/',
    children: [
      { label: '机场避坑与风险情报', href: '/risks/', desc: '跑路预警、退款核查与隐私边界' },
      { label: 'VPN 与机场代理区别', href: '/risks/vpn-vs-proxy/', desc: '架构、加密、分流与适用场景对照' }
    ]
  },
  {
    label: '决策工具',
    href: '/tools/',
    matchPrefix: '/tools/',
    children: [
      { label: '12 款消费决策工具台', href: '/tools/', desc: '品牌对比、预算筛选、流量与排障' }
    ]
  },
  {
    label: '实用资源',
    href: '/resources/',
    matchPrefix: '/resources/',
    children: [
      { label: '36 项合法免费资源库', href: '/resources/', desc: '网络检测、免费AI、开源软件与建站' }
    ]
  }
]

export const SIDEBAR_TOPIC_GROUPS = [
  {
    title: '榜单与套餐专题',
    links: [
      { label: '综合机场推荐榜', href: '/ranking/' },
      { label: 'Clash 梯子推荐', href: '/clash/' },
      { label: '性价比与低价机场', href: '/ranking/budget/' },
      { label: '高速与 IEPL/IPLC 专线', href: '/ranking/iepl-iplc/' },
      { label: '大流量与老牌机场', href: '/ranking/high-traffic/' },
      { label: '年付与不限时流量', href: '/ranking/yearly-onetime/' },
      { label: '全库 251 条套餐检索', href: '/plans/' },
      { label: 'AI 办公使用场景', href: '/scenarios/ai-office/' }
    ]
  },
  {
    title: '六大平台客户端',
    links: [
      { label: 'Windows 客户端', href: '/clients/platform-windows/' },
      { label: 'macOS 客户端', href: '/clients/platform-macos/' },
      { label: 'Android / iOS 移动端', href: '/clients/platform-mobile/' },
      { label: 'Linux 与路由器', href: '/clients/platform-router-linux/' },
      { label: '全部 28 款客户端矩阵', href: '/clients/' }
    ]
  },
  {
    title: '实测、教程与排障',
    links: [
      { label: '24 张原始实测证据', href: '/performance/' },
      { label: '网络线路与协议百科', href: '/knowledge/' },
      { label: '使用教程中心', href: '/guides/' },
      { label: '故障诊断与排障', href: '/troubleshooting/' },
      { label: '购买风险与避坑情报', href: '/risks/' },
      { label: '12 款免费决策工具', href: '/tools/' }
    ]
  }
]

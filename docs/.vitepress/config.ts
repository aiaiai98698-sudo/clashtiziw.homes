import { defineConfig, type HeadConfig } from 'vitepress'

const SITE_URL = 'https://clashtiziw.homes'
const SITE_NAME = 'clash梯子王'
const INDEXABLE = process.env.INDEXABLE !== 'false'

const VERIFY_HEAD: HeadConfig[] = []
if (process.env.SITE_VERIFY_GOOGLE) {
  VERIFY_HEAD.push(['meta', { name: 'google-site-verification', content: process.env.SITE_VERIFY_GOOGLE }])
}
if (process.env.SITE_VERIFY_BING) {
  VERIFY_HEAD.push(['meta', { name: 'msvalidate.01', content: process.env.SITE_VERIFY_BING }])
}
if (process.env.SITE_VERIFY_BAIDU) {
  VERIFY_HEAD.push(['meta', { name: 'baidu-site-verification', content: process.env.SITE_VERIFY_BAIDU }])
}
if (process.env.SITE_VERIFY_SHENMA) {
  VERIFY_HEAD.push(['meta', { name: 'shenma-site-verification', content: process.env.SITE_VERIFY_SHENMA }])
}

function toCanonicalPath(relativePath: string): string {
  if (relativePath === 'index.md') return '/'
  if (relativePath === '404.md') return '/404.html'
  const cleaned = relativePath.replace(/\/index\.md$/, '/').replace(/\.md$/, '/')
  return cleaned.startsWith('/') ? cleaned : `/${cleaned}`
}

function buildBreadcrumbs(canonicalPath: string, title: string): Array<{ name: string; url: string }> {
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
  const crumbs = [{ name: '首页', url: `${SITE_URL}/` }]
  if (canonicalPath === '/' || canonicalPath === '/404.html') return crumbs
  const parts = canonicalPath.split('/').filter(Boolean)
  let acc = ''
  parts.forEach((seg, idx) => {
    acc += `/${seg}`
    const isLast = idx === parts.length - 1
    crumbs.push({
      name: isLast ? title : (map[seg] || seg),
      url: `${SITE_URL}${acc}/`
    })
  })
  return crumbs
}

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: `:title｜${SITE_NAME}`,
  description: 'clash梯子王（clashtiziw.homes）— 紧凑型网络订阅榜单研究工作台，收录34家机场真实套餐与原始实测证据、光速云深度评测、28款Clash及代理客户端百科与12款免费消费决策工具。',
  appearance: false,
  lastUpdated: false,
  sitemap: undefined,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    ['meta', { name: 'theme-color', content: '#263B80' }],
    ['meta', { name: 'format-detection', content: 'telephone=no' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: `${SITE_NAME} RSS`, href: `${SITE_URL}/rss.xml` }],
    ...VERIFY_HEAD
  ],
  markdown: {
    lineNumbers: false,
    anchor: {
      level: [2, 3]
    },
    config(md) {
      const defaultRender = md.renderer.rules.link_open || ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))
      md.renderer.rules.link_open = (tokens, idx, options, env, self) => {
        const href = tokens[idx].attrGet('href') || ''
        if (/^https?:\/\//i.test(href) && !href.startsWith(SITE_URL)) {
          tokens[idx].attrSet('target', '_blank')
          const existingRel = tokens[idx].attrGet('rel') || ''
          if (!existingRel.includes('noopener')) {
            tokens[idx].attrSet('rel', existingRel ? `${existingRel} noopener noreferrer` : 'noopener noreferrer')
          }
        }
        return defaultRender(tokens, idx, options, env, self)
      }
    }
  },
  transformHead({ pageData }) {
    const heads: HeadConfig[] = []
    const fm = pageData.frontmatter || {}
    const rel = pageData.relativePath
    const canonicalPath = toCanonicalPath(rel)
    const canonicalUrl = `${SITE_URL}${canonicalPath}`
    const isNoIndexPage = rel === '404.md' || canonicalPath === '/search/' || fm.noindex === true
    const robotsValue = !INDEXABLE || isNoIndexPage ? 'noindex, nofollow' : 'index, follow'

    const pageTitle = fm.seoTitle || pageData.title || SITE_NAME
    const pageDesc = fm.description || pageData.description || 'clash梯子王 — 原创网络订阅榜单研究工作台、机场评测与 Clash 客户端知识库。'
    const ogImage = fm.ogImage
      ? (String(fm.ogImage).startsWith('http') ? String(fm.ogImage) : `${SITE_URL}${fm.ogImage}`)
      : `${SITE_URL}/og-default.png`
    const ogImageType = ogImage.endsWith('.png') ? 'image/png' : ogImage.endsWith('.webp') ? 'image/webp' : 'image/jpeg'
    const datePublished = String(fm.datePublished || '2026-12-17').slice(0, 10)
    const dateModified = String(fm.dateModified || fm.reviewedAt || '2026-12-17').slice(0, 10)

    heads.push(['meta', { name: 'robots', content: robotsValue }])
    if (!isNoIndexPage) {
      heads.push(['link', { rel: 'canonical', href: canonicalUrl }])
    }

    heads.push(['meta', { property: 'og:site_name', content: SITE_NAME }])
    heads.push(['meta', { property: 'og:locale', content: 'zh_CN' }])
    heads.push(['meta', { property: 'og:type', content: fm.schemaType === 'Article' || fm.schemaType === 'TechArticle' ? 'article' : 'website' }])
    heads.push(['meta', { property: 'og:title', content: pageTitle }])
    heads.push(['meta', { property: 'og:description', content: pageDesc }])
    heads.push(['meta', { property: 'og:url', content: canonicalUrl }])
    heads.push(['meta', { property: 'og:image', content: ogImage }])
    heads.push(['meta', { property: 'og:image:type', content: ogImageType }])
    heads.push(['meta', { property: 'og:image:width', content: '1200' }])
    heads.push(['meta', { property: 'og:image:height', content: '630' }])
    heads.push(['meta', { property: 'og:image:alt', content: pageTitle }])
    heads.push(['meta', { name: 'twitter:card', content: 'summary_large_image' }])
    heads.push(['meta', { name: 'twitter:title', content: pageTitle }])
    heads.push(['meta', { name: 'twitter:description', content: pageDesc }])
    heads.push(['meta', { name: 'twitter:image', content: ogImage }])

    if (!isNoIndexPage) {
      const crumbs = buildBreadcrumbs(canonicalPath, fm.breadcrumbLabel || pageData.title || SITE_NAME)
      const graph: Record<string, unknown>[] = [
        {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          url: `${SITE_URL}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/brand/logo.svg`,
            width: 40,
            height: 40
          },
          sameAs: ['https://t.me/XXFF555333']
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: `${SITE_URL}/`,
          name: SITE_NAME,
          inLanguage: 'zh-CN',
          publisher: { '@id': `${SITE_URL}/#organization` },
          potentialAction: {
            '@type': 'SearchAction',
            target: `${SITE_URL}/search/?q={search_term_string}`,
            'query-input': 'required name=search_term_string'
          }
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: crumbs.map((c, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: c.name,
            item: c.url
          }))
        }
      ]

      const st = fm.schemaType || 'WebPage'
      if (st === 'Article' || st === 'TechArticle') {
        graph.push({
          '@type': st,
          '@id': `${canonicalUrl}#article`,
          headline: pageTitle,
          description: pageDesc,
          inLanguage: 'zh-CN',
          datePublished,
          dateModified,
          mainEntityOfPage: { '@id': canonicalUrl },
          author: { '@id': `${SITE_URL}/#organization` },
          publisher: { '@id': `${SITE_URL}/#organization` },
          image: ogImage
        })
      } else if (st === 'SoftwareApplication') {
        graph.push({
          '@type': 'SoftwareApplication',
          '@id': `${canonicalUrl}#software`,
          name: fm.softwareName || pageData.title,
          applicationCategory: 'NetworkingApplication',
          operatingSystem: fm.operatingSystem || 'Windows, macOS, Linux, Android, iOS',
          url: canonicalUrl,
          description: pageDesc
        })
      } else if (st === 'WebApplication') {
        graph.push({
          '@type': 'WebApplication',
          '@id': `${canonicalUrl}#webapp`,
          name: pageTitle,
          applicationCategory: 'UtilitiesApplication',
          operatingSystem: 'All',
          url: canonicalUrl,
          description: pageDesc
        })
      } else if (st === 'Dataset') {
        graph.push({
          '@type': 'Dataset',
          '@id': `${canonicalUrl}#dataset`,
          name: pageTitle,
          description: pageDesc,
          inLanguage: 'zh-CN',
          url: canonicalUrl,
          dateModified,
          creator: { '@id': `${SITE_URL}/#organization` }
        })
      } else {
        graph.push({
          '@type': st,
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: pageTitle,
          description: pageDesc,
          inLanguage: 'zh-CN',
          dateModified,
          isPartOf: { '@id': `${SITE_URL}/#website` }
        })
      }

      if (Array.isArray(fm.faqItems) && fm.faqItems.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: fm.faqItems.map((item: { q: string; a: string }) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a
            }
          }))
        })
      }

      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
      ])
    }

    return heads
  }
})

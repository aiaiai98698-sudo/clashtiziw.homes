<script setup lang="ts">
import { ref, computed } from 'vue'
import evidenceList from '../data/evidence.json'

const props = withDefaults(defineProps<{
  brandId?: string
  limit?: number
}>(), {
  limit: 0
})

const selectedBrand = ref(props.brandId || 'all')
const selectedCat = ref('all')
const lightboxItem = ref<typeof evidenceList[0] | null>(null)

const brandOptions = computed(() => {
  const seen = new Map<string, string>()
  for (const e of evidenceList) {
    if (!seen.has(e.brandId)) seen.set(e.brandId, e.brandName)
  }
  return Array.from(seen.entries()).map(([id, name]) => ({ id, name }))
})

const filtered = computed(() => {
  let list = evidenceList.filter((e) => {
    if (props.brandId && e.brandId !== props.brandId) return false
    if (!props.brandId && selectedBrand.value !== 'all' && e.brandId !== selectedBrand.value) return false
    if (selectedCat.value !== 'all' && e.category !== selectedCat.value) return false
    return true
  })
  if (props.limit && props.limit > 0) {
    list = list.slice(0, props.limit)
  }
  return list
})
</script>

<template>
  <div class="ctw-ev-wrap">
    <div v-if="!brandId && !limit" class="ctw-ev-filters">
      <select v-model="selectedBrand" class="ctw-ev-select" aria-label="按品牌筛选证据截图">
        <option value="all">全部 18 家含实测截图品牌（共 {{ evidenceList.length }} 张）</option>
        <option v-for="opt in brandOptions" :key="opt.id" :value="opt.id">{{ opt.name }}</option>
      </select>
      <select v-model="selectedCat" class="ctw-ev-select" aria-label="按检测类型筛选">
        <option value="all">全部检测类型</option>
        <option value="speedtest">节点测速实测截图</option>
        <option value="speed_and_unlock">三网测速与 AI/流媒体综合图</option>
        <option value="unlock">流媒体与 AI 解锁专项检测</option>
      </select>
    </div>

    <div class="ctw-ev-grid">
      <figure
        v-for="ev in filtered"
        :key="ev.evidenceId"
        :id="`ev-${ev.brandId}`"
        class="ctw-ev-card"
      >
        <div class="ctw-ev-head">
          <div>
            <span class="ctw-badge ctw-badge-ok">{{ ev.dataStatus }}</span>
            <span class="ctw-badge ctw-badge-indigo">{{ ev.protocolDisplayed }}</span>
            <span class="ctw-badge ctw-badge-neutral">{{ ev.testedDate }}</span>
          </div>
          <h3>{{ ev.title }}</h3>
        </div>

        <div class="ctw-ev-meta">
          <div><strong>测试时间：</strong>{{ ev.testedAtDisplay }}</div>
          <div><strong>测试环境：</strong>{{ ev.backend }}</div>
          <div><strong>测试工具：</strong>{{ ev.toolFamily }}</div>
        </div>

        <button
          type="button"
          class="ctw-ev-img-btn"
          :aria-label="`放大查看 ${ev.title} 原始原件`"
          @click="lightboxItem = ev"
        >
          <img
            :src="(ev as any).thumbPath || ev.imagePath"
            :alt="ev.alt"
            :width="(ev as any).thumbWidth || ev.width"
            :height="(ev as any).thumbHeight || ev.height"
            loading="lazy"
            decoding="async"
            class="ctw-ev-img"
          />
          <span class="ctw-ev-zoom-tip">点击查看未压缩原件（{{ ev.width }} × {{ ev.height }}）</span>
        </button>

        <figcaption class="ctw-ev-caption">
          <p v-if="ev.highlights" class="ctw-ev-hl"><strong>截图观察要点：</strong>{{ ev.highlights }}</p>
          <p class="ctw-ev-cap-text">{{ ev.caption }}</p>
          <div class="ctw-ev-links">
            <a :href="`/brands/${ev.brandId}/`">查看 {{ ev.brandName }} 品牌档案 →</a>
          </div>
        </figcaption>
      </figure>
    </div>

    <div
      v-if="lightboxItem"
      class="ctw-lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="lightboxItem.title"
      @click.self="lightboxItem = null"
    >
      <div class="ctw-lightbox-inner">
        <div class="ctw-lightbox-bar">
          <strong>{{ lightboxItem.title }}（{{ lightboxItem.testedAtDisplay }}）</strong>
          <button type="button" class="ctw-btn ctw-btn-outline" @click="lightboxItem = null">关闭 ✕</button>
        </div>
        <div class="ctw-lightbox-scroll">
          <img
            :src="lightboxItem.imagePath"
            :alt="lightboxItem.alt"
            :width="lightboxItem.width"
            :height="lightboxItem.height"
          />
        </div>
        <p class="ctw-lightbox-cap">{{ lightboxItem.caption }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ctw-ev-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
  padding: 12px 14px;
  background: var(--ctw-panel);
  border: 1px solid var(--ctw-border);
  border-radius: var(--ctw-radius-md);
}
.ctw-ev-select {
  height: 36px;
  padding: 0 10px;
  border: 1px solid var(--ctw-border-strong);
  border-radius: var(--ctw-radius-sm);
  background: var(--ctw-surface);
  color: var(--ctw-text);
  font-size: 0.84rem;
}
.ctw-ev-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.ctw-ev-card {
  margin: 0;
  background: var(--obs-bg);
  color: var(--obs-text);
  border: 1px solid var(--obs-border);
  border-radius: var(--ctw-radius-md);
  padding: 14px 15px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.ctw-ev-head h3 {
  margin: 7px 0 0 !important;
  font-size: 0.96rem !important;
  color: var(--obs-text) !important;
}
.ctw-ev-head > div {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}
.ctw-ev-meta {
  font-size: 0.77rem;
  color: var(--obs-muted);
  background: var(--obs-panel);
  padding: 8px 10px;
  border-radius: var(--ctw-radius-sm);
  border: 1px solid var(--obs-border);
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.ctw-ev-img-btn {
  position: relative;
  padding: 0;
  border: 1px solid var(--obs-border);
  border-radius: var(--ctw-radius-sm);
  overflow: hidden;
  background: var(--obs-panel-2);
  cursor: zoom-in;
  display: block;
  width: 100%;
}
.ctw-ev-img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 360px;
  object-fit: cover;
  object-position: top;
}
.ctw-ev-zoom-tip {
  position: absolute;
  right: 8px;
  bottom: 8px;
  background: rgba(16, 24, 39, 0.88);
  color: #F1F5F9;
  font-size: 0.72rem;
  padding: 3px 8px;
  border-radius: 4px;
  border: 1px solid var(--obs-border);
}
.ctw-ev-caption {
  font-size: 0.79rem;
  color: var(--obs-muted);
  line-height: 1.55;
}
.ctw-ev-hl {
  margin: 0 0 6px !important;
  color: var(--obs-text) !important;
}
.ctw-ev-cap-text {
  margin: 0 0 8px !important;
  color: var(--obs-muted) !important;
}
.ctw-ev-links a {
  color: var(--obs-ok);
  font-weight: 600;
}
.ctw-lightbox {
  position: fixed;
  inset: 0;
  background: rgba(10, 16, 30, 0.84);
  z-index: 120;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 18px;
}
.ctw-lightbox-inner {
  background: var(--obs-panel);
  color: var(--obs-text);
  border: 1px solid var(--obs-border);
  border-radius: var(--ctw-radius-lg);
  width: min(1040px, 96vw);
  max-height: 92vh;
  display: flex;
  flex-direction: column;
  padding: 14px;
  gap: 10px;
}
.ctw-lightbox-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.ctw-lightbox-scroll {
  overflow: auto;
  flex: 1;
  background: var(--obs-bg);
  border-radius: var(--ctw-radius-sm);
  padding: 8px;
}
.ctw-lightbox-scroll img {
  display: block;
  margin: 0 auto;
  max-width: 100%;
  height: auto;
}
.ctw-lightbox-cap {
  margin: 0 !important;
  font-size: 0.8rem;
  color: var(--obs-muted) !important;
}
@media (max-width: 820px) {
  .ctw-ev-grid {
    grid-template-columns: 1fr;
  }
}
</style>

import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import './styles/tokens.css'
import './styles/workbench.css'

import AffiliateButton from '../../../components/AffiliateButton.vue'
import PagefindSearch from '../../../components/PagefindSearch.vue'
import GuangsuyunPanel from '../../../components/GuangsuyunPanel.vue'
import RankingDirectory from '../../../components/RankingDirectory.vue'
import PlansDatabase from '../../../components/PlansDatabase.vue'
import EvidenceGallery from '../../../components/EvidenceGallery.vue'
import ClientMatrix from '../../../components/ClientMatrix.vue'
import DataObservatoryCharts from '../../../components/DataObservatoryCharts.vue'
import DecisionToolsSuite from '../../../components/DecisionToolsSuite.vue'
import FaqBlock from '../../../components/FaqBlock.vue'
import AiToolsDirectory from '../../../components/AiToolsDirectory.vue'
import FreeResourcesDirectory from '../../../components/FreeResourcesDirectory.vue'
import InPageToc from '../../../components/InPageToc.vue'

export default {
  Layout,
  enhanceApp({ app }) {
    app.component('AffiliateButton', AffiliateButton)
    app.component('PagefindSearch', PagefindSearch)
    app.component('GuangsuyunPanel', GuangsuyunPanel)
    app.component('RankingDirectory', RankingDirectory)
    app.component('PlansDatabase', PlansDatabase)
    app.component('EvidenceGallery', EvidenceGallery)
    app.component('ClientMatrix', ClientMatrix)
    app.component('DataObservatoryCharts', DataObservatoryCharts)
    app.component('DecisionToolsSuite', DecisionToolsSuite)
    app.component('FaqBlock', FaqBlock)
    app.component('AiToolsDirectory', AiToolsDirectory)
    app.component('FreeResourcesDirectory', FreeResourcesDirectory)
    app.component('InPageToc', InPageToc)
  }
} satisfies Theme

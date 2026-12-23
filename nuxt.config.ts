import { CH01_CONCEPT_MAP } from './data/chapterConcepts/ch01'
import { CH02_CONCEPT_MAP } from './data/chapterConcepts/ch02'
import { CH03_CONCEPT_MAP } from './data/chapterConcepts/ch03'
import { CH04_CONCEPT_MAP } from './data/chapterConcepts/ch04'
import { CH05_CONCEPT_MAP } from './data/chapterConcepts/ch05'
import { CH06_CONCEPT_MAP } from './data/chapterConcepts/ch06'
import { CH07_CONCEPT_MAP } from './data/chapterConcepts/ch07'
import { CH08_CONCEPT_MAP } from './data/chapterConcepts/ch08'
import { CH09_CONCEPT_MAP } from './data/chapterConcepts/ch09'
import { CH10_CONCEPT_MAP } from './data/chapterConcepts/ch10'
import { CH11_CONCEPT_MAP } from './data/chapterConcepts/ch11'
import { CH12_CONCEPT_MAP } from './data/chapterConcepts/ch12'
import { CH13_CONCEPT_MAP } from './data/chapterConcepts/ch13'
import { CH14_CONCEPT_MAP } from './data/chapterConcepts/ch14'
import { CH15_CONCEPT_MAP } from './data/chapterConcepts/ch15'
import { CH16_CONCEPT_MAP } from './data/chapterConcepts/ch16'
import { CH17_CONCEPT_MAP } from './data/chapterConcepts/ch17'
import { CH18_CONCEPT_MAP } from './data/chapterConcepts/ch18'
import { CH19_CONCEPT_MAP } from './data/chapterConcepts/ch19'
import { CH20_CONCEPT_MAP } from './data/chapterConcepts/ch20'
import { CH21_CONCEPT_MAP } from './data/chapterConcepts/ch21'
import { CH22_CONCEPT_MAP } from './data/chapterConcepts/ch22'
import { CH23_CONCEPT_MAP } from './data/chapterConcepts/ch23'

const refactoredConceptMaps = [
  CH01_CONCEPT_MAP,
  CH02_CONCEPT_MAP,
  CH03_CONCEPT_MAP,
  CH04_CONCEPT_MAP,
  CH05_CONCEPT_MAP,
  CH06_CONCEPT_MAP,
  CH07_CONCEPT_MAP,
  CH08_CONCEPT_MAP,
  CH09_CONCEPT_MAP,
  CH10_CONCEPT_MAP,
  CH11_CONCEPT_MAP,
  CH12_CONCEPT_MAP,
  CH13_CONCEPT_MAP,
  CH14_CONCEPT_MAP,
  CH15_CONCEPT_MAP,
  CH16_CONCEPT_MAP,
  CH17_CONCEPT_MAP,
  CH18_CONCEPT_MAP,
  CH19_CONCEPT_MAP,
  CH20_CONCEPT_MAP,
  CH21_CONCEPT_MAP,
  CH22_CONCEPT_MAP,
  CH23_CONCEPT_MAP
]

const refactoredPrerenderRoutes = refactoredConceptMaps.flatMap((map) => [
  `/chapters/${map.chapterNumber}`,
  ...map.concepts.flatMap((c) => [
    `/chapters/${map.chapterNumber}/${c.slug}`,
    `/chapters/${map.chapterNumber}/${c.slug}/practice`
  ]),
  `/chapters/${map.chapterNumber}/review`
])

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  $development: {
    experimental: {
      // Avoid the #app-manifest pre-transform error during Vite dev startup.
      // Keep the production manifest enabled for prerendered pages.
      appManifest: false
    }
  },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],
  colorMode: {
    preference: 'system',
    fallback: 'light'
  },
  icon: {
    clientBundle: {
      scan: true
    }
  },
  app: {
    head: {
      title: '互動式普通化學 | Interactive General Chemistry',
      htmlAttrs: {
        lang: 'zh-Hant'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '參考《Chemistry: The Central Science》打造的互動式普通化學教學平台，透過動態分子模擬、實驗室圖表與即時計算深入理解核心化學原理。'
        }
      ]
    }
  },
  nitro: {
    prerender: {
      routes: [
        '/',
        ...refactoredPrerenderRoutes
      ]
    },
    rollupConfig: {
      plugins: [
        {
          name: 'fix-nitro-windows-import-meta-url',
          generateBundle(_options: unknown, bundle: Record<string, { type: string; code?: string }>) {
            for (const chunk of Object.values(bundle)) {
              if (chunk.type === 'chunk' && typeof chunk.code === 'string' && chunk.code.includes('url:"file:///_entry.js"')) {
                chunk.code = chunk.code.replaceAll('url:"file:///_entry.js"', 'url:import.meta.url')
              }
            }
          }
        }
      ]
    }
  }
})

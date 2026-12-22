<script setup lang="ts">
import { CH14_CONCEPT_MAP } from '~/data/chapterConcepts/ch14'

useHead({
  title: 'Chapter 14：化學動力學 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH14_CONCEPT_MAP" />
</template>

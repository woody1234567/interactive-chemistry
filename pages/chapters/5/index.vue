<script setup lang="ts">
import { CH05_CONCEPT_MAP } from '~/data/chapterConcepts/ch05'

useHead({
  title: 'Chapter 5：熱化學 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH05_CONCEPT_MAP" />
</template>

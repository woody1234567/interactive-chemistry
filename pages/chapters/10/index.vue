<script setup lang="ts">
import { CH10_CONCEPT_MAP } from '~/data/chapterConcepts/ch10'

useHead({
  title: 'Chapter 10：氣體 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH10_CONCEPT_MAP" />
</template>

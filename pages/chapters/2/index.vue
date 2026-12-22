<script setup lang="ts">
import { CH02_CONCEPT_MAP } from '~/data/chapterConcepts/ch02'

useHead({
  title: 'Chapter 2：原子、分子與離子 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH02_CONCEPT_MAP" />
</template>

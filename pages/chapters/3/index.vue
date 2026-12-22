<script setup lang="ts">
import { CH03_CONCEPT_MAP } from '~/data/chapterConcepts/ch03'

useHead({
  title: 'Chapter 3：化學反應與化學計量 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH03_CONCEPT_MAP" />
</template>

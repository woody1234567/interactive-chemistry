<script setup lang="ts">
import { CH24_CONCEPT_MAP } from '~/data/chapterConcepts/ch24'

useHead({
  title: 'Chapter 24：生命化學：有機與生物化學 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH24_CONCEPT_MAP" />
</template>

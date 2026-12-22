<script setup lang="ts">
import { CH18_CONCEPT_MAP } from '~/data/chapterConcepts/ch18'

useHead({
  title: 'Chapter 18：環境化學 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH18_CONCEPT_MAP" />
</template>

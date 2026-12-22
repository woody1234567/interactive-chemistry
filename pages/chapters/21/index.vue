<script setup lang="ts">
import { CH21_CONCEPT_MAP } from '~/data/chapterConcepts/ch21'

useHead({
  title: 'Chapter 21：核化學 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH21_CONCEPT_MAP" />
</template>

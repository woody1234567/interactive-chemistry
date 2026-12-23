<script setup lang="ts">
import { CH22_CONCEPT_MAP } from '~/data/chapterConcepts/ch22'

useHead({
  title: 'Chapter 22：非金屬化學 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH22_CONCEPT_MAP" />
</template>

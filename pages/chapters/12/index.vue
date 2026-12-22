<script setup lang="ts">
import { CH12_CONCEPT_MAP } from '~/data/chapterConcepts/ch12'

useHead({
  title: 'Chapter 12：固體與現代材料 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH12_CONCEPT_MAP" />
</template>

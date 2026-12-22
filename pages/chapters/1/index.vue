<script setup lang="ts">
import { CH01_CONCEPT_MAP } from '~/data/chapterConcepts/ch01'

useHead({
  title: 'Chapter 1：緒論：物質、能量與測量 | 互動式普通化學'
})
</script>

<template>
  <ChapterTocShell :concept-map="CH01_CONCEPT_MAP" />
</template>

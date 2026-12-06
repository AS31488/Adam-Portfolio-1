<script setup lang="ts">
import { ref } from 'vue';
import type { Project } from '@/types/project';

defineProps<{
  project: Project;
}>();

const showNotes = ref(false);
</script>

<template>
  <article
    class="group flex flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-shadow duration-300 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
  >
    <div class="relative aspect-video w-full overflow-hidden bg-neutral-100 dark:bg-neutral-800">
      <img
        :src="project.image"
        :alt="project.title"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span
        class="absolute top-3 left-3 rounded-md bg-neutral-950/80 px-2.5 py-1 font-mono text-xs font-medium text-white backdrop-blur-sm"
      >
        {{ project.index }}
      </span>
    </div>

    <div class="flex flex-1 flex-col p-6">
      <div class="mb-2 flex items-center justify-between gap-2 text-xs font-medium text-neutral-500 dark:text-neutral-400">
        <span>{{ project.role }}</span>
        <span class="font-mono">{{ project.year }}</span>
      </div>

      <h3 class="text-xl font-semibold tracking-tight text-neutral-900 dark:text-white">
        {{ project.title }}
      </h3>
      <p class="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        {{ project.tagline }}
      </p>

      <ul class="mt-4 space-y-1.5 text-sm text-neutral-600 dark:text-neutral-300">
        <li
          v-for="(item, idx) in project.highlights"
          :key="idx"
          class="flex items-start gap-2"
        >
          <span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400 dark:bg-neutral-500" />
          <span>{{ item }}</span>
        </li>
      </ul>

      <div class="mt-5 flex flex-wrap gap-1.5">
        <span
          v-for="tech in project.stack"
          :key="tech"
          class="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300"
        >
          {{ tech }}
        </span>
      </div>

      <div class="mt-4 border-t border-neutral-100 pt-3 dark:border-neutral-800">
        <button
          type="button"
          @click="showNotes = !showNotes"
          class="text-xs font-medium text-neutral-500 underline-offset-4 hover:text-neutral-900 hover:underline dark:text-neutral-400 dark:hover:text-white"
        >
          {{ showNotes ? 'Hide liner notes' : 'Read liner notes' }}
        </button>
        <p
          v-if="showNotes"
          class="mt-2 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400"
        >
          {{ project.linerNotes }}
        </p>
      </div>

      <div class="mt-auto flex items-center gap-3 pt-5">
        <a
          :href="project.liveUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex flex-1 items-center justify-center rounded-lg bg-neutral-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
        >
          Live Demo
        </a>
        <a
          :href="project.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex flex-1 items-center justify-center rounded-lg border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800"
        >
          GitHub
        </a>
      </div>
    </div>
  </article>
</template>
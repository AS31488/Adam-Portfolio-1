<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { projects } from '@/types/project';
import ProjectCard from '@/components/ProjectCard.vue';

// --- Dark / Light Mode ---
const isDark = ref(false);

function applyTheme(dark: boolean) {
  isDark.value = dark;
  document.documentElement.classList.toggle('dark', dark);
  localStorage.setItem('theme', dark ? 'dark' : 'light');
}

function toggleTheme() {
  applyTheme(!isDark.value);
}

onMounted(() => {
  const saved = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved ? saved === 'dark' : prefersDark);
});

// --- Tech Stack Filtering ---
const selectedTech = ref<string>('All');

const techFilters = computed(() => {
  const uniqueTech = new Set(projects.flatMap((project) => project.stack));
  return ['All', ...uniqueTech];
});

const filteredProjects = computed(() => {
  if (selectedTech.value === 'All') {
    return projects;
  }
  return projects.filter((project) => project.stack.includes(selectedTech.value));
});
</script>

<template>
  <div class="min-h-screen bg-neutral-50 text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
    <!-- Sticky Navigation Bar -->
    <header
      class="sticky top-0 z-50 border-b border-neutral-200/80 bg-neutral-50/85 backdrop-blur-md dark:border-neutral-800/80 dark:bg-neutral-950/85">
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" class="font-mono text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
          ADAM HOPKINS
        </a>

        <nav aria-label="Primary"
          class="flex items-center gap-3 text-sm font-medium text-neutral-600 sm:gap-6 dark:text-neutral-400">
          <a href="https://https://github.com/href="https://github.com/AS31488"/https://https://github.com/href="https://github.com/AS31488"/href="https://github.com/AS31488"" target="_blank" rel="noopener noreferrer"
            class="transition-colors hover:text-neutral-900 dark:hover:text-white">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/linkedin.com/in/adamhopkins3382" target="_blank" rel="noopener noreferrer"
            class="hidden transition-colors hover:text-neutral-900 sm:inline dark:hover:text-white">
            LinkedIn
          </a>
          <a href="mailto:your-email@example.com"
            class="rounded-lg bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
            Contact
          </a>
          <button type="button" @click="toggleTheme"
            :aria-label="isDark ? 'Switch to light mode' : 'Switch to dark mode'"
            class="cursor-pointer rounded-lg border border-neutral-200 p-2 text-neutral-600 transition-colors hover:bg-neutral-100 hover:text-neutral-900 dark:border-neutral-800 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-white">
            <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M12 3v1m0 16v1m8.66-13.66l-.71.71M4.05 19.95l-.71.71M21 12h-1M4 12H3m16.66 7.66l-.71-.71M4.05 4.05l-.71-.71M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
            </svg>
          </button>
        </nav>
      </div>
    </header>

    <main class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <!-- Editorial Hero Section -->
      <section class="border-b border-neutral-200 py-16 sm:py-24 dark:border-neutral-800">
        <p class="font-mono text-xs font-medium uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
          Baltimore, MD · Front-End &amp; Full-Stack Developer
        </p>

        <h1
          class="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl dark:text-white">
          Building fast, editorial web applications with modern JavaScript.
        </h1>

        <p class="mt-6 max-w-2xl text-base leading-relaxed text-neutral-600 sm:text-lg dark:text-neutral-400">
          I design and engineer responsive interfaces, API-driven databases, and interactive tools using React, Next.js,
          Vue, and Node.js—focused on clean architecture and thoughtful UX.
        </p>

        <div class="mt-8 flex flex-wrap items-center gap-3">
          <a href="#work"
            class="inline-flex items-center justify-center rounded-lg bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200">
            View Selected Work
          </a>
          <a href="mailto:your-email@example.com"
            class="inline-flex items-center justify-center rounded-lg border border-neutral-300 px-5 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800">
            Get in Touch
          </a>
        </div>
      </section>

      <!-- Projects Section -->
      <section id="work" class="scroll-mt-20 py-20 sm:py-28">
        <div class="mb-8 flex items-baseline justify-between border-b border-neutral-200 pb-5 dark:border-neutral-800">
          <h2 class="text-2xl font-semibold tracking-tight text-neutral-900 sm:text-3xl dark:text-white">
            Selected Work
          </h2>
          <span class="font-mono text-xs text-neutral-500 dark:text-neutral-400">
            {{ filteredProjects.length }} of {{ projects.length }}
          </span>
        </div>

        <!-- Tech Stack Filter Buttons -->
        <div role="group" aria-label="Filter projects by technology" class="mb-12 flex flex-wrap gap-2.5">
          <button v-for="tech in techFilters" :key="tech" type="button" :aria-pressed="selectedTech === tech"
            @click="selectedTech = tech" :class="[
              'cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors',
              selectedTech === tech
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                : 'border border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:border-neutral-600 dark:hover:text-white',
            ]">
            {{ tech }}
          </button>
        </div>

        <!-- Filtered Grid -->
        <div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          <ProjectCard v-for="project in filteredProjects" :key="project.id" :project="project" />
        </div>
      </section>
    </main>

    <!-- Minimal Footer -->
    <footer class="border-t border-neutral-200 py-8 dark:border-neutral-800">
      <div
        class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-neutral-500 sm:flex-row sm:px-6 lg:px-8 dark:text-neutral-400">
        <p>© {{ new Date().getFullYear() }} Adam Hopkins. Built with Vue 3 &amp; Tailwind CSS.</p>
        <p class="font-mono">Baltimore, Maryland</p>
      </div>
    </footer>
  </div>
</template>
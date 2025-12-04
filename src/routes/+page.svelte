<script lang="ts">
  import { onMount, onDestroy } from 'svelte';
  import { browser } from '$app/environment';
  import Header from '../components/Header.svelte';
  import ChaptersGrid from '../components/ChaptersGrid.svelte';
  import ShlokArea from '../components/ShlokArea.svelte';
  import { fetchChapterList } from '$lib/api';

  let chapters: Array<{ id: number; title?: string }> = [];
  let activeChapter: number | null = null;

  // return-to-top visibility
  let showReturn = false;

  // avoid duplicate fetches (HMR safe)
  let _isLoaded = false;

  function onScroll() {
    if (!browser) return;          
    showReturn = window.scrollY >= 200;
  }

  onMount(async () => {
    if (!_isLoaded) {
      _isLoaded = true;
      try {
        chapters = await fetchChapterList();
      } catch (e) {
        console.error('Failed to fetch chapters', e);
      }
    }

    if (!browser) return;          

    // attach scroll listener for return-to-top button
    window.addEventListener('scroll', onScroll);

    // call once to set initial state
    onScroll();
  });

  onDestroy(() => {
    if (!browser) return;           
    window.removeEventListener('scroll', onScroll);
  });

  function handleSelect(e: CustomEvent<number>) {
    activeChapter = e.detail;

    if (!browser) return;           

    setTimeout(() => {
      window.scrollTo({ top: 260, behavior: 'smooth' });
    }, 60);
  }

  function handleBack() {
    activeChapter = null;

    if (!browser) return;

    setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 40);
  }

  function scrollTop() {
    if (!browser) return;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
</script>

<Header title="BHAGAVAD GITA" bg="/images/gita_banner.png" logo="/images/logo.png" showBook={true} />

<main class="min-h-screen">
  {#if activeChapter === null}
    <ChaptersGrid {chapters} on:select={handleSelect} />
  {:else}
    <ShlokArea chapter={activeChapter} on:back={handleBack} />
  {/if}
</main>

{#if showReturn}
  <button
    id="return-to-top"
    class="fixed bottom-6 right-6 p-3 rounded-full shadow-lg bg-white"
    aria-label="return to top"
    on:click={scrollTop}
  >
    ↑
  </button>
{/if}

<style>
  button#return-to-top { font-weight: 600; }
</style>

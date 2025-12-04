<script lang="ts">
  import { createEventDispatcher, onMount, onDestroy } from 'svelte';
  export let open = false;
  export let lyrics: string = '';
  export let audio: string = '';
  export let fontSize: number = 17;
  export let projector: boolean = false;
  const dispatch = createEventDispatcher();

  let audioEl: HTMLAudioElement | null = null;

  // prevent background scroll while any modal visible
  $: {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
  }

  // Close and reset audio
  function close() {
    if (audioEl) {
      audioEl.pause();
      audioEl.currentTime = 0;
    }
    dispatch('close');
  }

  // Toggle projector -- keep audio playing
  function toggleProjector() {
    projector = !projector;
  }

  function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape' && open) close();
  }

  onMount(() => {
    window.addEventListener('keydown', onKey);
  });

  onDestroy(() => {
    window.removeEventListener('keydown', onKey);
    document.body.style.overflow = '';
  });
</script>

{#if open}
  <button
    on:click={close}
    class="fixed top-4 right-6 z-[70] text-2xl font-bold text-[#1f2937] opacity-90"
    aria-label="Close"
  >
    ✕
  </button>

  <div class="fixed inset-0 z-40 bg-black/40" on:click={close}></div>

  <div class="fixed inset-0 z-50 flex items-start justify-center p-6 pointer-events-none">
    <div
      class="pointer-events-auto relative w-full max-w-5xl bg-[#f7ccb3] rounded-2xl shadow-2xl mt-12"
      style="overflow: visible;"
      role="dialog"
      aria-modal="true"
      on:click|stopPropagation
    >
      <!-- Font slider (top-left) and projector button (top-right inside modal) -->
      <div class="px-8 pt-6 pb-2 flex items-start justify-between">
        <div class="w-1/2 max-w-[480px]">
          <label class="block text-sm text-[#334155] mb-2">Font Size:</label>
          <div class="flex items-center gap-4">
            <span class="text-sm text-[#334155] w-8 text-right">12px</span>
            <input
              type="range"
              min="12"
              max="65"
              bind:value={fontSize}
              class="flex-1"
              aria-label="Font size"
            />
            <span class="text-sm text-[#334155] w-10 text-left">65px</span>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <button
            on:click={toggleProjector}
            class="px-3 py-2 rounded-md bg-transparent border border-transparent hover:bg-black/5"
            title={projector ? 'Exit Projector' : 'Projector'}
            aria-pressed={projector}
          >
            <!-- projector icon -->
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#0b0b0b" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="7" width="16" height="10" rx="2" ry="2" />
              <path d="M22 7v10" />
              <circle cx="8.5" cy="12" r="2" />
            </svg>
          </button>
        </div>
      </div>

      <!-- content area -->
      <div class="px-12 pb-6">
        <div class="max-w-[840px] mx-auto text-center">
          <div
            class="lyrics-area mx-auto mb-6"
            style="font-size: {fontSize}px; line-height:1.6; max-height:60vh; overflow:auto; color: #05323a;"
          >
            {@html lyrics}
          </div>

          <!-- large rounded audio control at bottom of modal -->
          <div class="mt-6 px-2">
            <audio bind:this={audioEl} controls src={audio} class="w-full rounded-full" />
          </div>
        </div>
      </div>

      <!-- subtle bottom rounded space -->
      <div class="absolute left-4 right-4 bottom-4 h-4 pointer-events-none"></div>
    </div>
  </div>

  <!-- projector mode: wide peach panel anchored near top (like screenshot) -->
  {#if projector}
    <div class="fixed inset-0 z-60 flex items-start justify-center pointer-events-none">
      <div
        class="pointer-events-auto relative w-full max-w-[1200px] bg-[#f7ccb3] rounded-2xl shadow-2xl mt-6 mx-6"
        style="height:calc(100vh - 80px); overflow:auto;"
        on:click|stopPropagation
      >
        <!-- inside projector: top controls + content -->
        <div class="p-6">
          <div class="flex items-start justify-between">
            <!-- Font Slider duplicated at projector top-left (keeps user in context) -->
            <div class="w-1/2 max-w-[520px]">
              <label class="block text-sm text-[#334155] mb-2">Font Size: {fontSize}px</label>
              <div class="flex items-center gap-4">
                <span class="text-sm text-[#334155] w-8 text-right">12px</span>
                <input
                  type="range"
                  min="12"
                  max="65"
                  bind:value={fontSize}
                  class="flex-1"
                  aria-label="Font size projector"
                />
                <span class="text-sm text-[#334155] w-10 text-left">65px</span>
              </div>
            </div>

            <div class="flex items-center gap-3">
              <button on:click={toggleProjector} class="px-3 py-2 rounded-md bg-transparent border border-transparent hover:bg-black/5">Close Projector</button>
            </div>
          </div>

          <!-- large centered lyrics area (projector) -->
          <div class="mt-6 max-w-[920px] mx-auto text-center" style="font-size: {fontSize}px; line-height:1.8; color:#0b3b3b;">
            {@html lyrics}
          </div>

          <!-- audio stuck to bottom inside projector -->
          <div class="fixed left-6 right-6 bottom-6 mx-auto max-w-[1200px]">
            <audio bind:this={audioEl} controls src={audio} class="w-full rounded-full" />
          </div>
        </div>
      </div>
    </div>
  {/if}
{/if}

<style>
  /* audio style: larger rounded bar */
  audio {
    height: 48px;
    background: rgba(255,255,255,0.98);
    border-radius: 999px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.22), inset 0 -2px 6px rgba(0,0,0,0.06);
    padding: 6px 12px;
  }

  /* small prose reset for inserted HTML */
  .lyrics-area :global(p) { margin: 0.6rem 0; }
  .lyrics-area :global(span) { white-space: pre-wrap; }
  .lyrics-area :global(.center) { display:block; text-align:center; }

  /* responsive tweaks */
  @media (max-width: 820px) {
    .lyrics-area { padding-left: 8px; padding-right: 8px; }
    audio { height: 44px; }
  }
</style>

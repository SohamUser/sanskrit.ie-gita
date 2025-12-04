<script lang="ts">
  import { createEventDispatcher, onDestroy } from 'svelte';
  import { fetchChapterVerses } from '$lib/api';
  import SongPopup from './SongPopup.svelte';

  export let chapter: number | null = null;
  const dispatch = createEventDispatcher();

  let loading = false;
  let verses: Array<{ shlok_no: number; lyrics: string; music?: string }> = [];
  let showPopup = false;
  let popupLyrics = '';
  let popupAudio = '';
  let popupFontSize = 17;
  let projector = false;

  let _lastLoaded: number | null = null;
  let _currentRequest = 0;

  $: hasChapter = chapter !== null;

  $: if (hasChapter && chapter !== _lastLoaded) {
    const req = ++_currentRequest;
    loadVerses(chapter as number, req);
  }

  async function loadVerses(chap: number, reqId?: number) {
    loading = true;
    verses = [];
    try {
      const res = await fetchChapterVerses(chap);
      if (reqId && reqId !== _currentRequest) return;
      _lastLoaded = chap;
      if (res && res.message === 'No Data found') {
        verses = [];
      } else if (res && Array.isArray(res.data)) {
        verses = res.data;
      } else if (Array.isArray(res)) {
        // backwards compat: if API returned just the array
        verses = res;
      } else {
        verses = [];
      }
    } catch (e) {
      console.error('loadVerses error', e);
      verses = [];
    } finally {
      loading = false;
    }
  }

  function openShlok(v: any) {
    popupLyrics = v.lyrics;
    popupAudio = v.music || '';
    popupFontSize = 17;
    projector = false;
    showPopup = true;
  }

  function closePopup() {
    showPopup = false;
    popupAudio = '';
    popupLyrics = '';
  }

  // Back button emits event so parent can set chapter = null
  function goBack() {
    // reset last loaded so next time you re-open it fetches again if needed
    _lastLoaded = null;
    dispatch('back');
  }

  onDestroy(() => {
    _currentRequest++;
  });
</script>

{#if !hasChapter}
  <div class="max-w-6xl mx-auto px-4 py-12">
    <p class="text-gray-600">Select a chapter to view verses</p>
  </div>
{:else}
  <div class="min-h-[60vh] max-w-6xl mx-auto px-6 py-8">
    <div class="mb-6">
      <button on:click={goBack} class="text-sm text-gray-600 hover:underline">&lt; Back</button>
      <h2 class="text-2xl font-bold text-center mt-3 mb-1 tracking-widest text-rose-700">CHAPTER {chapter}</h2>
      <div class="h-[2px] bg-rose-200 my-3 w-full"></div>
    </div>

    {#if loading}
      <div class="flex items-center justify-center py-20">
        <div class="loader border-t-4 border-rose-600 w-12 h-12 rounded-full animate-spin"></div>
      </div>
    {:else if verses.length === 0}
      <div class="py-12 text-center text-gray-500">Data Not Found</div>
    {:else}
      <!-- two rows look like your screenshot: use columns responsive -->
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 items-start">
        {#each verses as v (v.shlok_no)}
          <div
            class="scroll-card relative flex flex-col items-center cursor-pointer select-none"
            on:click={() => openShlok(v)}
            aria-label={"Open shlok " + v.shlok_no}
          >
            <div class="w-[160px] md:w-[200px] h-[240px] md:h-[300px] bg-scroll-pattern rounded-md overflow-hidden flex flex-col justify-between items-center p-4"
                 style="background-color:transparent; position:relative;">
              <!-- Scroll image as background -->
              <img src="/images/sletter.png" alt="shlok bg" class="w-full h-full object-cover rounded-md" draggable="false" />

              <!-- overlay for number (center) -->
              <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
                <p class="text-white text-xl md:text-2xl font-medium drop-shadow-lg">{v.shlok_no === 0 ? 'Whole\nChapter' : v.shlok_no}</p>
              </div>

              <!-- play button area: placed near bottom -->
              <div class="absolute left-0 right-0 bottom-6 flex justify-center pointer-events-none">
                <div class="play-ring w-14 h-14 rounded-full flex items-center justify-center bg-black/40 border border-white/30">
                  <img src="/images/play.png" alt="play" class="h-7 w-7" />
                </div>
              </div>
            </div>
          </div>
        {/each}
      </div>
    {/if}
  </div>

  <SongPopup
    bind:open={showPopup}
    lyrics={popupLyrics}
    audio={popupAudio}
    bind:fontSize={popupFontSize}
    bind:projector={projector}
    on:close={closePopup}
  />
{/if}

<style>
  .loader { border-radius: 9999px; border: 4px solid rgba(0,0,0,0.08); border-top-color: #db2777; }

  /* optional scroll-card styling to match screenshot */
  .scroll-card img { filter: saturate(.95) contrast(.95); }

  /* play ring */
  .play-ring {
    box-shadow: 0 6px 18px rgba(0,0,0,0.28), inset 0 -2px 6px rgba(0,0,0,0.12);
    backdrop-filter: blur(2px);
  }

  /* responsive text inside center number */
  .scroll-card p { white-space: pre-line; text-align:center; }

  /* small decorative background if you want a mosaic feel - optional */
  :global(body) {
    /* comment out if you already have background applied globally */
  }
</style>

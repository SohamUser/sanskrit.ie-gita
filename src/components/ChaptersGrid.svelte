<script lang="ts">
  import { createEventDispatcher, onMount } from 'svelte';
  export let chapters: Array<{ id: number; title?: string }> = [];
  const dispatch = createEventDispatcher();

  $: dedupedChapters = (() => {
    const seen = new Set<number>();
    const out: Array<{ id: number; title?: string }> = [];
    for (const c of chapters) {
      if (c && typeof c.id === 'number' && !seen.has(c.id)) {
        seen.add(c.id);
        out.push(c);
      }
    }
    return out;
  })();

  function handleClick(id: number) {
    dispatch('select', id);
  }

  onMount(() => {
  });
</script>

<div class=" mt-20 grid">
  <div class="grid grid-cols-3 md:grid-cols-6 gap-y-16 gap-x-12 justify-items-center">
    {#each dedupedChapters as c (c.id)}
      <button
        on:click={() => handleClick(c.id)}
        aria-label={"Open chapter " + c.id}
        title={c.title ?? `Chapter ${c.id}`}
        class="relative w-32 h-32 md:w-40 md:h-40 flex my-8 items-center justify-center outline-none group
               transition-transform duration-200 ease-out hover:translate-y-[-6px] focus:translate-y-[-6px]"
        tabindex="0"
      >
        <!-- Diamond container -->
        <div
          class="diamond relative w-full h-full rotate-45 overflow-hidden rounded-2xl border border-gray-300"
          style="box-shadow: 0 10px 30px rgba(0,0,0,0.18);"
        >
          <img
            src="/images/gita_book.jpg"
            alt={c.title ? `${c.title} background` : 'Chapter background'}
            class="absolute inset-0 w-full h-full object-cover -rotate-45 scale-[1.22] origin-center"
            draggable="false"
          />
        </div>

        <!-- horizontal number band -->
        <div class="absolute left-0 right-0 top-1/2 -translate-y-1/2 flex justify-center pointer-events-none">
          <div
            class="w-[70%] h-10 md:h-12 rounded-full flex items-center justify-center"
            style="background: rgba(40,40,40,0.65); box-shadow: 0 6px 15px rgba(0,0,0,0.25);"
          >
            <p class="text-white text-lg md:text-xl font-semibold select-none">{c.id}</p>
          </div>
        </div>
      </button>
    {/each}
  </div>
</div>

<style>
  .diamond::after {
    content: "";
    position: absolute;
    width: 28%;
    height: 28%;
    right: -8%;
    top: -8%;
    transform: rotate(45deg);
    border-radius: 6px;
    background: linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0.1));
    box-shadow: 0 2px 6px rgba(0,0,0,0.08);
    pointer-events: none;
  }

  :global(button:focus) {
    outline: 3px solid rgba(99,102,241,0.18);
    outline-offset: 4px;
  }
</style>

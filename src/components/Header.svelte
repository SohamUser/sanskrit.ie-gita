<script lang="ts">
    export let title = 'BHAGAVAD GITA';
    export let bg = '/images/gita_banner.png';  
    export let logo = '/images/logo.png';   
    export let showBook = true;             
  </script>
  
  <style>
    .title-tracking { letter-spacing: 0.08em; }
  </style>
  
  <header class="w-full">
    <div class="w-full bg-white">
      <div class="max-w-[1200px] mx-auto px-6 py-4 flex items-center justify-between">
        <div class="flex items-center gap-4">
          {#if logo}
            <img src={logo} alt="logo" class="h-10 w-auto" />
          {/if}
          <a href="/" class="text-sm font-medium text-gray-700 hover:text-gray-900">Home</a>
        </div>
  
        <nav class="hidden md:flex items-center gap-8 text-sm text-gray-700">
          <a class="hover:text-black" href="#">Āyurveda</a>
          <a class="hover:text-black" href="#">Yogasūtras</a>
          <a class="hover:text-black font-semibold" href="#">Bhagavad Gītā</a>
          <a class="hover:text-black" href="#">Upaniṣads</a>
          <a class="hover:text-black" href="#">Sanskrit</a>
          <a class="hover:text-black" href="#">Contact Us</a>
          <button aria-label="search" class="ml-4 p-2 rounded-full hover:bg-gray-100">
            <!-- simple magnifier icon (svg) -->
            <svg class="w-5 h-5 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="7"></circle>
              <path d="M21 21l-4.35-4.35"></path>
            </svg>
          </button>
        </nav>
  
        <!-- mobile menu placeholder -->
        <div class="md:hidden">
          <button class="p-2 rounded-md" aria-label="open menu">
            <svg class="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </div>
    </div>
  
    <!-- Hero / banner -->
    <div
      class="relative w-full overflow-hidden"
      role="banner"
      aria-label="Bhagavad Gita banner"
    >
      <!-- background image -->
      <div
        class="h-56 md:h-96 lg:h-[420px] bg-center bg-cover"
        style="background-image: url('{bg}'); filter: contrast(0.9);"
      >
        <div class="h-full w-full bg-gradient-to-b from-[rgba(255,255,255,0.6)] to-[rgba(255,255,255,0.15)]">
          <div class="max-w-[1200px] mx-auto h-full flex items-center justify-center px-6">
            <div class="text-center w-full">
              <h1
                class="text-[7em] md:text-[84px] lg:text-[110px] font-serif text-[#3E4939] drop-shadow-[0_8px_10px_rgba(0,0,0,0.25)] title-tracking"
                style="font-family: 'Cinzel',serif; font-weight:400;"
              >
                {title}
              </h1>
  
              <div class="mt-4 mx-auto w-full max-w-[900px]">
                <div class="h-10 md:h-14 backdrop-blur-sm bg-white/30 rounded-md"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <div class="max-w-[1200px] mx-auto px-6 -mt-12 md:-mt-20">
        <div class="relative">
          {#if showBook}
            <img src="/images/gita_open.png" alt="open book" class="mx-auto h-24 md:h-32 drop-shadow-lg" />
          {/if}
  
          <div class="mt-4 text-center">
            <h2 class="text-xl md:text-2xl tracking-wider text-rose-700 font-semibold">GITA CHAPTERS</h2>
            <div class="mx-auto mt-2 w-28 h-[3px] bg-rose-700 rounded"></div>
          </div>
        </div>
      </div>
    </div>
  </header>
  
<script lang="ts">
  import "../app.css";
  import { base } from '$app/paths';
  import { fly, fade, slide } from 'svelte/transition';
  
  const currentYear = new Date().getFullYear();
  let isDropdownOpen = false;
 
  function toggleTheme() {
    const current = document.body.dataset.bsTheme;
    document.body.dataset.bsTheme = current === 'dark' ? 'light' : 'dark';
  }
 
  function toggleDropdown() { isDropdownOpen = !isDropdownOpen; }
  function closeDropdown() { isDropdownOpen = false; }
  
  function clickOutside(node: HTMLElement) {
    const handleClick = (event: MouseEvent) => {
      if (node && !node.contains(event.target as Node)) {
        node.dispatchEvent(new CustomEvent('click_outside'));
      }
    };
    document.addEventListener('click', handleClick, true);
    return {
      destroy() { document.removeEventListener('click', handleClick, true); }
    };
  }
</script>
 
<header class="fixed-top px-3 py-3" style="z-index: 1050;">
  <nav class="container glass-card rounded-pill px-4 py-2 d-flex justify-content-between align-items-center">
    <div class="d-flex align-items-center gap-2 gap-md-3">
      <a href="{base}/" class="d-flex align-items-center text-decoration-none logo-group">
        <img src="{base}/AxelLab-Logo.ico" alt="Logo" class="navbar-logo" />
        <span class="brand-text d-none d-sm-inline ms-2">AxelBase</span>
      </a>
 
      <div class="position-relative" use:clickOutside on:click_outside={closeDropdown}>
        <button 
          class="bmac-button d-flex align-items-center gap-2 text-white border-0 px-3 px-md-4 py-2 rounded-pill shadow-sm"
          on:click={toggleDropdown}
          aria-label="Support options"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
            <path d="M2,21V19H20V21H2M20,8V5H4V8H20M20,10H4V13C4,14.38 4.5,15.63 5.31,16.58L11.64,19H12.36L18.69,16.58C19.5,15.63 20,14.38 20,13V10M16,2H8V4H16V2Z" />
          </svg>
          <span class="d-none d-md-inline fw-semibold">Buy me a Coffee</span>
          <span class="d-md-none fw-semibold">Coffee</span>
        </button>
 
        {#if isDropdownOpen}
          <div class="bmac-dropdown glass-card mt-2" transition:fly={{ y: 15, duration: 300 }}>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$3</span> One Coffee
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$5</span> Two Coffees
            </a>
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown}>
              <span class="amount">$10</span> Three Coffees
            </a>
 
            <a href="https://buymeacoffee.com/axelbase" target="_blank" rel="noopener" on:click={closeDropdown} class="custom-amount">
              Custom Amount
            </a>
 
            <a
              href="bitcoin:bc1q3p0e6vt492m4w4fpz5m2cl4zcfuqqkgaj6myc9?label=AxelBase&message=Buy%20me%20a%20coffee"
              on:click={closeDropdown}
              class="custom-amount crypto-link"
            >
              Buy via Crypto (Bitcoin)
            </a>
          </div>
        {/if}
      </div>
 
      <button class="btn-theme" on:click={toggleTheme} aria-label="Toggle Theme">
        <i class="bi bi-brightness-high-fill sun-icon"></i>
        <i class="bi bi-moon-stars-fill moon-icon"></i>
      </button>
    </div>
 
    <ul class="d-none d-lg-flex align-items-center gap-4 m-0 list-unstyled">
      <li><a class="nav-link-fancy" href="{base}/">Home</a></li>
      <li><a class="nav-link-fancy" href="{base}/#about">About</a></li>
      <li><a class="nav-link-fancy" href="{base}/#how-to">How to use</a></li>
      <li><a class="nav-link-fancy" href="{base}/#faq">FAQ</a></li>
      <li><a class="btn btn-primary" href="{base}/blog">Blog</a></li>
    </ul>
  </nav>
</header>
 
<main class="container" style="padding-top: 100px; padding-bottom: 100px;">
  <slot />
</main>
 
<footer class="releative p-3" style="z-index: 1000; pointer-events: none;">
  <div class="container glass-card rounded-pill px-4 py-2 d-flex flex-column flex-md-row justify-content-between align-items-center shadow-sm" style="pointer-events: auto;">
    <p class="m-0 small text-muted">© {currentYear} AxelBase Color Picker and Converter</p>
    <div class="d-flex gap-3 small">
      <a href="{base}/privacy" class="text-decoration-none text-muted hover-accent">Privacy</a>
      <a href="{base}/terms" class="text-decoration-none text-muted hover-accent">Terms</a>
    </div>
  </div>
</footer>
 
<style>
  .navbar-logo { height: 35px; transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275); }
  .logo-group:hover .navbar-logo { transform: rotate(15deg) scale(1.2); }
  .brand-text { font-weight: 700; color: var(--color-accent); font-size: 1.2rem; }
 
  .nav-link-fancy { text-decoration: none; color: var(--color-text-main); font-weight: 600; font-size: 0.95rem; transition: color 0.3s; }
  .nav-link-fancy:hover { color: var(--color-accent); }
 
  /* BMAC Style Overrides */
  .bmac-button {
    background: var(--color-accent);
    font-size: 0.9rem;
    transition: all 0.3s ease;
  }
  .bmac-button:hover {
    filter: brightness(1.1);
    transform: translateY(-1px);
    box-shadow: 0 5px 15px rgba(220, 157, 0, 0.4);
  }
 
  .bmac-dropdown {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%);
    width: 240px;
    overflow: hidden;
    z-index: 1100;
  }
 
  .bmac-dropdown a {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 12px 20px;
    color: var(--color-text-main);
    text-decoration: none;
    font-size: 0.95rem;
    transition: all 0.2s ease;
  }
 
  .bmac-dropdown a:hover {
    background: rgba(220, 157, 0, 0.1);
    color: var(--color-accent);
    padding-left: 28px;
  }
 
  .bmac-dropdown .amount {
    font-weight: 700;
    color: var(--color-accent);
    font-size: 1.1rem;
  }
 
  .bmac-dropdown .custom-amount {
    font-weight: 600;
    color: var(--color-accent);
    border-top: 1px solid var(--glass-border);
    justify-content: center !important;
  }

  .crypto-link { font-size: 0.85rem !important; }
 
  .btn-theme { background: var(--glass-bg); border: 1px solid var(--glass-border); width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: var(--color-accent); transition: all 0.3s; }
  .btn-theme:hover { transform: rotate(20deg) scale(1.1); }
  
  .moon-icon { display: none; }
  :global([data-bs-theme="dark"]) .sun-icon { display: none; }
  :global([data-bs-theme="dark"]) .moon-icon { display: block; }
 
  .hover-accent:hover { color: var(--color-accent) !important; }
</style>
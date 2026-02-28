<script lang="ts">
  import { base } from '$app/paths';
  import { fade } from 'svelte/transition';
  import { onMount } from 'svelte';

  let scrollProgress = 0;

  onMount(() => {
    const updateScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      scrollProgress = (winScroll / height) * 100;
    };
    window.addEventListener('scroll', updateScroll);
    return () => window.removeEventListener('scroll', updateScroll);
  });
</script>

<svelte:head>
  <title>Practical Use Cases in Web Design | AxelBase Blog</title>
  <meta name="description" content="Real-world examples of how quick HEX, RGB, and HSL conversions speed up common design and development tasks." />
</svelte:head>

<div class="progress-container fixed-top" style="height: 4px; z-index: 1060; top: 0;">
  <div class="progress-bar" style="width: {scrollProgress}%; height: 100%; background: var(--color-accent); transition: width 0.1s ease;"></div>
</div>

<div class="container py-5 mt-5">
  <div class="row justify-content-center">
    <div class="col-lg-8" in:fade={{ duration: 800 }}>
      
      <nav class="mb-4" aria-label="breadcrumb">
        <ol class="breadcrumb glass-card px-3 py-2 rounded-pill d-inline-flex">
          <li class="breadcrumb-item"><a href="{base}/blog" class="text-decoration-none text-muted">Blog</a></li>
          <li class="breadcrumb-item active text-accent fw-bold" aria-current="page">Practical Uses</li>
        </ol>
      </nav>

      <header class="mb-5">
        <h1 class="display-4 fw-bold mb-3">Practical Use Cases in Web Design & Dev</h1>
        <div class="d-flex align-items-center gap-3 text-muted">
          <div class="post-avatar">AB</div>
          <div>
            <p class="mb-0 fw-bold text-main">AxelBase Team</p>
            <small>Published: March 5, 2026 • 6 min read</small>
          </div>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-custom">
        <p class="lead">
          This color utility shines in everyday scenarios where speed and accuracy matter. It’s a focused helper 
          for tasks that would otherwise involve complex software or clunky browser extensions.
        </p>

        <h2 class="text-accent mt-5 mb-3">Quick CSS Color Tweaks</h2>
        <p>
          When writing or editing stylesheets, you often need to adjust an existing color slightly. Paste a HEX code, 
          switch to <strong>HSL</strong>, nudge the lightness for a hover state, and copy the result back. It’s significantly 
          faster than opening a full design program for a simple 5% brightness adjustment.
        </p>

        [Image showing a CSS code block with HSL variables for light and dark modes]

        <h2 class="text-accent mt-5 mb-3">Creating Consistent Themes</h2>
        <p>
          Building dark modes requires related but distinct colors. By starting with your primary hue in HSL, 
          you can create lighter and darker variants while keeping the <strong>Saturation</strong> consistent. 
          This ensures visual harmony across your entire UI.
        </p>
        
        <div class="tip-box my-4">
          <h5 class="fw-bold"><i class="bi bi-palette-fill me-2"></i>Design Tip</h5>
          <p class="mb-0 small">
            For professional-looking dark modes, don't just use pure black. Use HSL to create a very dark, 
            low-saturation version of your brand color for the background.
          </p>
        </div>

        <h2 class="text-accent mt-5 mb-3">Improving Accessibility</h2>
        <p>
          Text readability depends on contrast. Use the preview swatch to judge legibility before running 
          official checkers. Small HSL tweaks can help you find a text color that meets <strong>WCAG contrast ratios</strong> 
          without losing the brand's aesthetic.
        </p>

        <h2 class="text-accent mt-5 mb-3">Learning Color Theory</h2>
        <p>
          For students, seeing how changes in HSL affect RGB values builds deep intuition. Adjusting saturation 
          and watching the Red, Green, and Blue channels move in sync reinforces abstract concepts with real-time 
          visual proof.
        </p>

        <div class="cta-box text-center mt-5 p-5 rounded-4">
          <h3 class="fw-bold text-main">Ready to experiment?</h3>
          <p class="text-muted mb-4">Put these concepts into practice with the AxelBase Color Utility.</p>
          <a href="{base}/" class="btn btn-accent btn-lg rounded-pill px-5 fw-bold">
            Open Color Picker
          </a>
        </div>

        <p class="italic-note mt-5 text-center text-muted">
          Thank you for following this series. We hope these insights help you build more beautiful, accessible webs.
        </p>
      </article>

      <div class="text-center mt-5">
        <a href="{base}/blog" class="btn btn-outline-accent rounded-pill px-4">
          <i class="bi bi-arrow-left me-2"></i> Back to Blog
        </a>
      </div>

    </div>
  </div>
</div>

<style>
  .text-accent { color: var(--color-accent) !important; }
  .text-main { color: var(--color-text-main); }
  
  .post-avatar {
    width: 45px;
    height: 45px;
    background: var(--color-accent);
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    font-size: 0.9rem;
  }

  .prose-custom {
    line-height: 1.8;
    font-size: 1.1rem;
    color: var(--color-text-main);
  }

  .tip-box {
    background: rgba(220, 157, 0, 0.08);
    border-left: 4px solid var(--color-accent);
    padding: 1.5rem;
    border-radius: 0 12px 12px 0;
  }

  .cta-box {
    background: var(--color-bg-secondary);
    border: 1px solid var(--color-border);
    backdrop-filter: blur(10px);
  }

  .btn-accent {
    background: var(--color-accent);
    color: white;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .btn-accent:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(220, 157, 0, 0.3);
    color: white;
  }

  .btn-outline-accent {
    border: 2px solid var(--color-accent);
    color: var(--color-accent);
    font-weight: 600;
  }

  .btn-outline-accent:hover {
    background: var(--color-accent);
    color: white;
  }

  .italic-note {
    font-style: italic;
    font-size: 0.95rem;
  }
</style>
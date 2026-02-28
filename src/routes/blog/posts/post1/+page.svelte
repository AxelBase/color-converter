<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';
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
  <title>Introducing the Color Picker & Converter | AxelBase Blog</title>
  <meta name="description" content="Learn about this simple, fully browser-based color picker and converter." />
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
          <li class="breadcrumb-item active text-accent fw-bold" aria-current="page">Introduction</li>
        </ol>
      </nav>

      <header class="mb-5">
        <h1 class="display-4 fw-bold mb-3">Introducing the Color Picker & Converter</h1>
        <div class="d-flex align-items-center gap-3 text-muted">
          <div class="post-avatar">AB</div>
          <div>
            <p class="mb-0 fw-bold text-main">AxelBase Team</p>
            <small>Published: February 20, 2026 • 4 min read</small>
          </div>
        </div>
      </header>

      

      <article class="glass-card p-4 p-md-5 prose-custom">
        <p class="lead">
          This color picker and converter is a lightweight, completely client-side web utility built to help anyone quickly 
          select colors and switch between the three most common web color formats: <strong>HEX, RGB, and HSL</strong>.
        </p>

        <p>
          Everything happens directly in your browser. No data is ever sent to a server, no account is needed, 
          and the tool loads fast even on slower connections.
        </p>

        <p>
          The interface is intentionally minimal. You see one native browser color picker, three sets of input fields, 
          and a large preview square that instantly reflects your current color. When you click the color wheel or 
          type a value in any field, the other two formats update automatically.
        </p>

        <h2 class="text-accent mt-5 mb-3">Why Three Formats Matter</h2>
        <p>
          Understanding the strengths of different models allows you to choose the best fit for your workflow:
        </p>
        
        <ul class="feature-list">
          <li><strong>HEX:</strong> The standard for CSS; compact and efficient.</li>
          <li><strong>RGB:</strong> Ideal for understanding additive light mixing (Red, Green, Blue).</li>
          <li><strong>HSL:</strong> The most human-friendly model, focusing on Hue, Saturation, and Lightness.</li>
        </ul>

        

        <h2 class="text-accent mt-5 mb-3">Who Benefits Most</h2>
        <p>
          Front-end developers who frequently switch between formats during prototyping save time. UI designers 
          who need consistent colors across light and dark modes appreciate the quick preview. 
          Even non-technical users find the straightforward interface helpful for matching colors.
        </p>

        <div class="tip-box mt-5">
          <h5 class="fw-bold"><i class="bi bi-lightbulb-fill me-2"></i>Quick Start</h5>
          <p class="mb-0 small">
            Open the tool, click the color square to open the native picker, or type a HEX code directly. 
            Watch the RGB and HSL fields update live.
          </p>
        </div>

        <p class="italic-note mt-5 text-center text-muted">
          More articles in this series will explain the technical details behind each format 
          and share practical tips for everyday use.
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

  .prose-custom p { margin-bottom: 1.5rem; }

  .feature-list {
    list-style: none;
    padding-left: 0;
  }

  .feature-list li {
    padding: 0.5rem 0;
    display: flex;
    align-items: start;
  }

  .feature-list li::before {
    content: "→";
    color: var(--color-accent);
    font-weight: bold;
    margin-right: 15px;
  }

  .tip-box {
    background: rgba(220, 157, 0, 0.08);
    border-left: 4px solid var(--color-accent);
    padding: 1.5rem;
    border-radius: 0 12px 12px 0;
  }

  .btn-outline-accent {
    border: 2px solid var(--color-accent);
    color: var(--color-accent);
    font-weight: 600;
    transition: all 0.3s ease;
  }

  .btn-outline-accent:hover {
    background: var(--color-accent);
    color: white;
    transform: translateX(-5px);
  }

  .italic-note {
    font-style: italic;
    font-size: 0.95rem;
  }

  :global(.breadcrumb-item + .breadcrumb-item::before) {
    color: var(--color-text-muted);
  }
</style>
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
  <title>Understanding HEX, RGB, and HSL Color Models | AxelBase Blog</title>
  <meta name="description" content="A straightforward explanation of HEX, RGB, and HSL color formats and why they matter in modern web design." />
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
          <li class="breadcrumb-item active text-accent fw-bold" aria-current="page">Color Models</li>
        </ol>
      </nav>

      <header class="mb-5">
        <h1 class="display-4 fw-bold mb-3">Understanding HEX, RGB, and HSL Color Models</h1>
        <div class="d-flex align-items-center gap-3 text-muted">
          <div class="post-avatar">AB</div>
          <div>
            <p class="mb-0 fw-bold text-main">AxelBase Team</p>
            <small>Published: February 22, 2026 • 5 min read</small>
          </div>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-custom">
        <p class="lead">
          Color on the web is described using a handful of standard formats. While they all represent the same visual 
          output, they use different "languages" that suit different creative and technical situations.
        </p>

        <p>
          Knowing how these formats work helps you choose the right one for any task—whether you are tweaking a CSS 
          variable or adjusting a brand palette in a design tool.
        </p>

        <h2 class="text-accent mt-5 mb-3">HEX Format</h2>
        <p>
          HEX is short for <strong>hexadecimal</strong>. It starts with a number sign followed by six characters. 
          Each pair of characters stands for one color channel: Red, Green, and Blue.
        </p>
        <p>
          The values run from <code>00</code> to <code>FF</code>. This compact notation is the industry standard 
          for CSS files because it is short, easy to copy, and universally supported.
        </p>

        <h2 class="text-accent mt-5 mb-3">RGB Format</h2>
        
        <p>
          RGB stands for <strong>Red, Green, and Blue</strong>. It lists three numbers between 0 and 255, 
          representing the intensity of each primary light source on your screen. 
        </p>
        <p>
          Screens use <em>additive mixing</em>. Since screens start as black voids, full intensity in all three 
          channels produces pure white. RGB is the most intuitive format when you need to adjust the brightness 
          of a specific channel manually.
        </p>

        <h2 class="text-accent mt-5 mb-3">HSL Format</h2>
        
        <p>
          HSL stands for <strong>Hue, Saturation, and Lightness</strong>. This is widely considered the most 
          human-friendly model:
        </p>
        <ul class="feature-list">
          <li><strong>Hue:</strong> An angle from 0° to 360° on the color wheel (0° is Red, 120° is Green, 240° is Blue).</li>
          <li><strong>Saturation:</strong> From 0% (grayscale) to 100% (vivid color).</li>
          <li><strong>Lightness:</strong> From 0% (black) to 100% (white), with 50% being the "pure" color.</li>
        </ul>
        <p>
          HSL is a superpower for designers. It allows you to create variations of a single color (like hover states 
          or shadows) by simply adjusting the <strong>Lightness</strong> value while keeping the <strong>Hue</strong> identical.
        </p>

        <div class="tip-box mt-5">
          <h5 class="fw-bold"><i class="bi bi-info-circle-fill me-2"></i>Summary</h5>
          <p class="mb-0 small">
            <strong>HEX</strong> for code. <strong>RGB</strong> for technical light adjustments. 
            <strong>HSL</strong> for creative palette building. 
            A good converter lets you move freely among them so you can focus on the design, not the math.
          </p>
        </div>

        <p class="italic-note mt-5 text-center text-muted">
          Next articles will cover practical ways to use each format in real projects.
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

  code {
    background: rgba(220, 157, 0, 0.1);
    color: var(--color-accent);
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
    font-family: monospace;
  }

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
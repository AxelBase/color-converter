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
  <title>Real-Time Bidirectional Color Conversions Explained | AxelBase Blog</title>
  <meta name="description" content="Dive into how instant, accurate conversions between HEX, RGB, and HSL work in our browser-based utility." />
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
          <li class="breadcrumb-item active text-accent fw-bold" aria-current="page">Conversions</li>
        </ol>
      </nav>

      <header class="mb-5">
        <h1 class="display-4 fw-bold mb-3">Real-Time Bidirectional Conversions Explained</h1>
        <div class="d-flex align-items-center gap-3 text-muted">
          <div class="post-avatar">AB</div>
          <div>
            <p class="mb-0 fw-bold text-main">AxelBase Team</p>
            <small>Published: February 27, 2026 • 5 min read</small>
          </div>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-custom">
        <p class="lead">
          One of the core strengths of this color utility is its ability to convert colors between HEX, RGB, and HSL 
          formats instantly and in both directions.
        </p>

        <h2 class="text-accent mt-5 mb-3">The Conversion Hub</h2>
        <p>
          All conversions ultimately rely on <strong>RGB</strong> as the common middle ground. Because every screen 
          renders colors using Red, Green, and Blue channels, it serves as the most reliable anchor for mathematical 
          translation.
        </p>

        

        <p>
          When you select a color, the tool parses the HEX string into separate channel values. From those numbers, 
          it calculates the Hue, Saturation, and Lightness. If you edit the HSL fields, the process reverses. 
          This central role of RGB ensures that a color doesn't "drift" or lose its integrity as you switch views.
        </p>

        <h2 class="text-accent mt-5 mb-3">Why Real-Time Matters</h2>
        <p>
          Waiting for a button press or page refresh breaks the creative flow. With instant updates, you can drag 
          the hue slider in HSL and watch the preview shift smoothly while seeing the HEX and RGB values change live.
        </p>
        
        <div class="tip-box my-4">
          <h5 class="fw-bold"><i class="bi bi-lightning-charge-fill me-2"></i>Immediate Feedback</h5>
          <p class="mb-0 small">
            Increasing lightness in HSL brightens the preview without altering the base hue. By watching the RGB 
            values rise together in real-time, you build a much deeper intuition about color behavior.
          </p>
        </div>

        <h2 class="text-accent mt-5 mb-3">Accuracy and Rounding</h2>
        <p>
          Conversions use standard mathematical formulas refined over decades. Hue is calculated as an angle ($0^\circ$ to $360^\circ$), 
          while saturation and lightness are percentages ($0\%$ to $100\%$). 
        </p>
        <p>
          To prevent unexpected jumps or "flickering" values, we perform calculations using high-precision floats 
          and only apply rounding at the final display step. This keeps the results predictable and professional.
        </p>

        <h2 class="text-accent mt-5 mb-3">Benefits in Practice</h2>
        <p>
          Designers experimenting with tints and shades can start in HSL to find the perfect variation, then 
          instantly copy the HEX code for their CSS or the RGB values for tools like Photoshop. Because everything 
          happens client-side, there is zero latency, making the experience feel truly immediate.
        </p>

        <p class="italic-note mt-5 text-center text-muted">
          The next articles will cover how validation keeps inputs safe and how preview techniques help evaluate colors effectively.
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
</style>
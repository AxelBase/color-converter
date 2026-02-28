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
  <title>Using the Native Browser Color Picker Effectively | AxelBase Blog</title>
  <meta name="description" content="Tips and insights on getting the most out of the built-in browser color picker for HEX, RGB, and HSL conversions." />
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
          <li class="breadcrumb-item active text-accent fw-bold" aria-current="page">Native Pickers</li>
        </ol>
      </nav>

      <header class="mb-5">
        <h1 class="display-4 fw-bold mb-3">Using the Native Browser Color Picker Effectively</h1>
        <div class="d-flex align-items-center gap-3 text-muted">
          <div class="post-avatar">AB</div>
          <div>
            <p class="mb-0 fw-bold text-main">AxelBase Team</p>
            <small>Published: February 25, 2026 • 4 min read</small>
          </div>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-custom">
        <p class="lead">
          The color picker in this utility relies on the native HTML <code>input type="color"</code> provided by your browser. 
          This component has improved significantly, offering device-aware color selection while keeping your workflow private.
        </p>

        <h2 class="text-accent mt-5 mb-3">How the Native Picker Works</h2>
        
        <p>
          When you click the large color square, the browser opens its built-in dialog. Desktop systems usually show a color 
          spectrum or sliders, while mobile devices provide touch-optimized grids. 
        </p>
        <p>
          One key strength is that the selected value is always returned as a valid <strong>six-digit HEX code</strong>. 
          This eliminates parsing errors, allowing the AxelBase tool to compute RGB and HSL values with 100% accuracy.
        </p>

        <h2 class="text-accent mt-5 mb-3">Tips for Better Selection</h2>
        
        <ul class="feature-list">
          <li>
            <strong>Use the Eye Dropper:</strong> 
            Modern versions of Chrome, Edge, and Firefox include an eye dropper tool inside the picker. This allows you to sample any pixel visible on your screen.
            
          </li>
          <li>
            <strong>Adjust Lightness First:</strong> 
            After picking a hue, use the lightness slider to create shades or tints. This is more predictable than clicking randomly in the color field.
          </li>
          <li>
            <strong>System Sync:</strong> 
            The native picker respects your operating system's color profile (like sRGB or P3), ensuring that what you see in the tool matches what you see in Photoshop or Figma.
          </li>
        </ul>

        <h2 class="text-accent mt-5 mb-3">Limitations & Workarounds</h2>
        <p>
          The native picker does not support <strong>alpha channels</strong> (transparency). It always returns an opaque color. 
          If you need an RGBA or HSLA result, you can use the AxelBase output as your base and manually add the transparency value in your CSS.
        </p>

        <div class="tip-box mt-5">
          <h5 class="fw-bold"><i class="bi bi-gear-wide-connected me-2"></i>Browser Variance</h5>
          <p class="mb-0 small">
            The appearance of the picker varies between Chrome on Windows and Safari on macOS. However, the 
            <em>value</em> returned is identical, ensuring your conversions remain consistent across all devices.
          </p>
        </div>

        <p class="italic-note mt-5 text-center text-muted">
          Upcoming posts will explore validation, previews, and real-world applications in more depth.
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
    padding: 0.8rem 0;
    display: block;
  }

  .feature-list li strong {
    color: var(--color-text-main);
    display: block;
    margin-bottom: 0.25rem;
  }

  .feature-list li::before {
    content: "•";
    color: var(--color-accent);
    font-weight: bold;
    margin-right: 10px;
    float: left;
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
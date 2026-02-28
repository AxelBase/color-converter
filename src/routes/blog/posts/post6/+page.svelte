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
  <title>Preview Swatches and Visual Feedback | AxelBase Blog</title>
  <meta name="description" content="Learn how real-time preview swatches bridge the gap between color code and human perception." />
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
          <li class="breadcrumb-item active text-accent fw-bold" aria-current="page">Visual Feedback</li>
        </ol>
      </nav>

      <header class="mb-5">
        <h1 class="display-4 fw-bold mb-3">Preview Swatches & Visual Feedback</h1>
        <div class="d-flex align-items-center gap-3 text-muted">
          <div class="post-avatar">AB</div>
          <div>
            <p class="mb-0 fw-bold text-main">AxelBase Team</p>
            <small>Published: March 3, 2026 • 4 min read</small>
          </div>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-custom">
        <p class="lead">
          A color value on its own tells you very little about how it will actually look in context. Numbers describe the 
          data, but the <strong>preview swatch</strong> describes the experience.
        </p>

        <h2 class="text-accent mt-5 mb-3">Bridge the Gap</h2>
        <p>
          Human perception is highly subjective. Factors like screen brightness, ambient light, and surrounding colors 
          can make a "perfect" technical color look dull or overwhelming in practice. By using a large, centered preview swatch, 
          you can immediately judge whether a color feels right for its intended purpose.
        </p>

        

        <h2 class="text-accent mt-5 mb-3">Real-Time Dynamics</h2>
        <p>
          The AxelBase preview swatch uses the current HEX value as its background color. Because updates happen in 
          real-time as you drag HSL sliders or type RGB values, the interface creates a smooth "animation" that 
          makes color adjustment feel natural and tactile.
        </p>
        
        <div class="tip-box my-4">
          <h5 class="fw-bold"><i class="bi bi-eye-fill me-2"></i>Evaluating Accessibility</h5>
          <p class="mb-0 small">
            A color might look great in isolation but fail contrast requirements against text. Use the preview swatch 
            to mentally project how the color will sit behind white or black text before committing to it in your code.
          </p>
        </div>

        <h2 class="text-accent mt-5 mb-3">Psychological Feedback</h2>
        <p>
          Colors carry emotional weight. Quickly switching between warm and cool hues in the preview allows you 
          to observe the "vibe" shift instantly. 
        </p>
        
        <ul class="feature-list">
          <li><strong>Warm Hues:</strong> Invoke energy or urgency (Reds, Oranges).</li>
          <li><strong>Cool Hues:</strong> Invoke calm or stability (Blues, Greens).</li>
          <li><strong>Saturation:</strong> Controls the "loudness" of the message.</li>
        </ul>

        

        <h2 class="text-accent mt-5 mb-3">Environmental Tips</h2>
        <p>
          Remember that the tool's own background can influence your perception. For the most accurate evaluation, 
          ensure your screen is calibrated and try to view the swatch in a neutral environment. Combining tangible 
          visuals with instant data conversion ensures you spend less time guessing and more time designing.
        </p>

        <p class="italic-note mt-5 text-center text-muted">
          The final article in this series explores practical scenarios where this tool saves time in real projects.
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

  .feature-list {
    list-style: none;
    padding-left: 0;
  }

  .feature-list li::before {
    content: "•";
    color: var(--color-accent);
    font-weight: bold;
    margin-right: 10px;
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
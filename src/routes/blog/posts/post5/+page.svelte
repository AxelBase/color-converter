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
  <title>Input Validation and Error Handling | AxelBase Blog</title>
  <meta name="description" content="Why input validation is essential for color pickers and how it prevents frustration in HEX, RGB, and HSL." />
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
          <li class="breadcrumb-item active text-accent fw-bold" aria-current="page">Validation</li>
        </ol>
      </nav>

      <header class="mb-5">
        <h1 class="display-4 fw-bold mb-3">Input Validation & Error Handling</h1>
        <div class="d-flex align-items-center gap-3 text-muted">
          <div class="post-avatar">AB</div>
          <div>
            <p class="mb-0 fw-bold text-main">AxelBase Team</p>
            <small>Published: March 1, 2026 • 5 min read</small>
          </div>
        </div>
      </header>

      <article class="glass-card p-4 p-md-5 prose-custom">
        <p class="lead">
          Allowing free input is convenient, but without proper validation, small mistakes can lead to broken results. 
          Our utility checks every value you enter to ensure it falls within acceptable ranges.
        </p>

        

        <h2 class="text-accent mt-5 mb-3">The Rules of the Range</h2>
        <p>
          Each color model has its own "physical" limits. Validation ensures that the math behind the scenes 
          doesn't try to calculate a color that doesn't exist.
        </p>

        <div class="table-responsive my-4">
          <table class="table glass-table">
            <thead>
              <tr>
                <th>Format</th>
                <th>Valid Range</th>
                <th>Common Error</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>HEX</strong></td>
                <td>0-9, A-F (6 chars)</td>
                <td>Invalid characters (e.g., #G12345)</td>
              </tr>
              <tr>
                <td><strong>RGB</strong></td>
                <td>0 to 255 per channel</td>
                <td>Out of range (e.g., Red: 300)</td>
              </tr>
              <tr>
                <td><strong>HSL</strong></td>
                <td>H: 0-360°, S/L: 0-100%</td>
                <td>Non-numeric saturation</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 class="text-accent mt-5 mb-3">How Errors Are Communicated</h2>
        <p>
          When an invalid value is detected, the interface provides immediate feedback. Rather than crashing 
          or showing a black square, the tool maintains the <strong>last known good color</strong>. 
        </p>
        
        <div class="tip-box my-4">
          <h5 class="fw-bold"><i class="bi bi-shield-lock-fill me-2"></i>Forgiving Design</h5>
          <p class="mb-0 small">
            This approach lets you experiment without fear. If you type a typo like <code>FF000</code> instead 
            of <code>FF0000</code>, the tool waits for the sixth character before updating, keeping your 
            workflow fluid and frustration-free.
          </p>
        </div>

        <h2 class="text-accent mt-5 mb-3">Why This Matters</h2>
        <p>
          Validation turns potential frustration into immediate guidance. For beginners, it acts as a tutorial 
          on how color models work. For pros, it's a safety net during fast copy-pasting. By handling invalid 
          states gracefully, we keep the focus where it belongs: on color exploration.
        </p>

        <p class="italic-note mt-5 text-center text-muted">
          The following post will explain how visual previews make color decisions more intuitive.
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

  .glass-table {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    overflow: hidden;
    color: var(--color-text-main);
  }

  .glass-table th {
    background: rgba(220, 157, 0, 0.15);
    color: var(--color-accent);
    border: none;
  }

  .glass-table td {
    border-color: rgba(255, 255, 255, 0.1);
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
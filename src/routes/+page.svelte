<script lang="ts">
  import {
    hexStore, rgbStore, hslStore, previewStore, errorStore,
    setFromHex, setFromRgb, setFromHsl
  } from '$lib/color-utils';
  import { fade, fly, slide } from 'svelte/transition';
    import { base } from '$app/paths';

  let colorPicker = '#DC9D00';

  // Synchronize the color picker when the store changes from manual input
  $: colorPicker = $hexStore;
</script>

<svelte:head>
  <title>Color Picker & Converter • Free HEX ↔ RGB ↔ HSL Tool</title>
  <meta name="description" content="Instant, privacy-first color picker and converter. Select with native browser picker and convert between HEX, RGB, HSL in real time — no tracking, no data leaves your device." />
  <meta name="keywords" content="color picker, hex to rgb, rgb to hsl, color converter, hex converter, hsl picker, free color tool, client-side color utility" />
  <meta name="robots" content="index, follow" />

  <!-- Open Graph -->
  <meta property="og:title" content="Color Picker & Converter • Free HEX ↔ RGB ↔ HSL Tool" />
  <meta property="og:description" content="Instant, privacy-first color picker and converter. Select with native browser picker and convert between HEX, RGB, HSL in real time — no tracking, no data leaves your device." />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="{base}/" />
  <meta property="og:image" content="{base}/AxelLab-Logo1.jpg" /> <!-- add a 1200×630 preview image if you have one -->
  <meta property="og:site_name" content="Color Picker & Converter" />

  <!-- Twitter / X Cards -->
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="Color Picker & Converter • Free HEX ↔ RGB ↔ HSL Tool" />
  <meta name="twitter:description" content="Instant, privacy-first color picker and converter. Select with native browser picker and convert between HEX, RGB, HSL in real time — no tracking, no data leaves your device." />
  <meta name="twitter:image" content="{base}/AxelLab-Logo1.jpg" />

  <!-- Canonical -->
  <link rel="canonical" href="{base}/" />
</svelte:head>

<div class="row justify-content-center pt-4">
  <div class="col-xl-9 col-lg-10" in:fade={{ duration: 1000 }}>
    
    <div class="text-center mb-5" in:fly={{ y: -30, duration: 800, delay: 200 }}>
      <br/>
      <h1 class="display-4 fw-bold text-gradient mb-2">Color Converter</h1>
      <p class="lead text-muted">The smoothest, privacy-first color converter in the garden.</p>
    </div>

    <div class="position-relative" in:fly={{ y: 50, duration: 800, delay: 400 }}>
      
      {#if $errorStore}
        <div class="alert alert-danger glass-card border-0 mb-4 text-center fw-bold" transition:slide>
          <i class="bi bi-exclamation-triangle-fill me-2"></i> {$errorStore}
        </div>
      {/if}

      <div class="glass-card p-4 mb-4 text-center">
        <h5 class="fw-bold mb-3 opacity-75">Live Color Bubble</h5>
        <div class="picker-container mx-auto mb-4">
          <input
            type="color"
            bind:value={colorPicker}
            on:input={() => setFromHex(colorPicker)}
            class="picker-bubble"
          />
        </div>
        
        <div class="d-flex justify-content-center align-items-center gap-4">
          <div class="swatch-large-wrapper">
            <div class="swatch-large" style="background-color: {$previewStore}"></div>
          </div>
          <div class="text-start">
              <h2 class="mb-0 fw-bold font-monospace">{$hexStore}</h2>
              <small class="text-muted fw-semibold text-uppercase tracking-wider">Current Selection</small>
          </div>
        </div>
      </div>

      <div class="row g-4 mb-5">
        <div class="col-md-6">
          <div class="glass-card p-4 h-100 card-hover-effect">
            <h6 class="fw-bold text-uppercase small opacity-75 mb-3">HEX Format</h6>
            <div class="input-group glass-input-group">
              <span class="input-group-text bg-transparent border-0 fs-4 fw-bold">#</span>
              <input 
                type="text"
                class="form-control form-control-lg border-0 bg-transparent shadow-none font-monospace" 
                value={$hexStore.replace('#','')} 
                maxlength="6" 
                on:input={(e) => setFromHex('#' + (e.currentTarget as HTMLInputElement).value)} 
              />
            </div>
          </div>
        </div>

        <div class="col-md-6">
          <div class="glass-card p-4 h-100 card-hover-effect">
            <h6 class="fw-bold text-uppercase small opacity-75 mb-3">RGB Channels</h6>
            <div class="d-flex gap-2">
              <div class="flex-grow-1">
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label class="tiny-label">R</label>
                <input type="number" class="form-control text-center" value={$rgbStore.r} min="0" max="255" on:input={(e) => setFromRgb(Number((e.currentTarget as HTMLInputElement).value), $rgbStore.g, $rgbStore.b)} />
              </div>
              <div class="flex-grow-1">
                <!-- svelte-ignore a11y_label_has_associated_control -->
                <label class="tiny-label">G</label>
                <input type="number" class="form-control text-center" value={$rgbStore.g} min="0" max="255" on:input={(e) => setFromRgb($rgbStore.r, Number((e.currentTarget as HTMLInputElement).value), $rgbStore.b)} />
              </div>
              <!-- svelte-ignore a11y_label_has_associated_control -->
              <div class="flex-grow-1">
                <label class="tiny-label">B</label>
                <input type="number" class="form-control text-center" value={$rgbStore.b} min="0" max="255" on:input={(e) => setFromRgb($rgbStore.r, $rgbStore.g, Number((e.currentTarget as HTMLInputElement).value))} />
              </div>
            </div>
          </div>
        </div>
      </div>

<section id="about" class="row justify-content-center mb-5 scroll-margin-offset">
  <div class="col-12">
    <div class="glass-card p-5">
      <h2 class="fw-bold mb-3 text-gradient">About This Color Utility</h2>
      <p class="text-muted fs-5 leading-relaxed">
        This Color Picker & Converter is a deliberately minimal, fully client-side web tool created for designers, developers, and anyone who needs fast, accurate color format switching between HEX, RGB, and HSL — without ever leaving the browser.
      </p>
      <p class="text-muted fs-5 leading-relaxed">
        Everything runs locally using modern JavaScript. When you pick a color or type a value, conversions happen instantly through pure math functions. No API calls, no telemetry, no server round-trips. Your current color exists only in browser memory during the session and vanishes the moment you refresh or close the tab. We believe color exploration should feel private and frictionless — exactly like using a physical swatch book, but with perfect numeric precision.
      </p>
      <p class="text-muted fs-5 leading-relaxed">
        The tool supports the three most common web color notations:
      </p>
      <ul class="text-muted fs-5 leading-relaxed ms-4">
        <li><strong>HEX</strong> — compact, CSS-native (#RRGGBB)</li>
        <li><strong>RGB</strong> — additive light values (0–255 per channel)</li>
        <li><strong>HSL</strong> — human-intuitive (hue 0–360°, saturation & lightness 0–100%)</li>
      </ul>
      <p class="text-muted fs-5 leading-relaxed">
        Real-time bidirectional conversion means you can start anywhere — click the native color picker, paste a HEX code from a design brief, tweak RGB sliders for precise channel control, or adjust HSL lightness to create harmonious shades — and every format updates simultaneously. Built-in validation prevents invalid inputs (wrong HEX length, out-of-range RGB/HSL numbers) and shows clear error messages so you never work with broken colors.
      </p>
      <p class="text-muted fs-5 leading-relaxed">
        A large live preview swatch sits prominently so you can judge brightness, contrast, and mood at a glance — far more reliably than staring at numbers alone. The entire interface is responsive, keyboard-accessible, and styled with Bootstrap for clean readability on any device.
      </p>
      <p class="text-muted fs-5 leading-relaxed">
        Privacy is non-negotiable. No cookies, no localStorage persistence, no analytics trackers, no third-party scripts beyond the Bootstrap CDN for layout. The project is open-source (MIT license), statically hosted on GitHub Pages, and intentionally kept small so it loads in under two seconds even on slower connections.
      </p>
      <p class="text-muted fs-5 leading-relaxed">
        Whether you're prototyping a UI component, matching a brand color, improving text contrast for accessibility, generating theme variants, or simply exploring color theory, this tool aims to disappear into the background — giving you speed and accuracy without distraction, tracking, or cost.
      </p>
      <p class="text-muted fs-5 leading-relaxed fw-light fst-italic mt-4">
        Built for creators who value control, simplicity, and complete data sovereignty.
      </p>
    </div>
  </div>
</section>

<section id="how-to" class="row justify-content-center mb-5 scroll-margin-offset">
  <div class="col-12">
    <h2 class="fw-bold mb-4 text-center">How to Use the Color Picker & Converter</h2>
    <div class="row g-4">
      <div class="col-md-4">
        <div class="glass-card p-4 text-center h-100 card-hover-effect">
          <div class="step-number mb-3">1</div>
          <div class="fs-1 mb-2">🎨</div>
          <h6 class="fw-bold">Start with the Native Picker</h6>
          <p class="m-0 text-muted small mb-3">
            Click the large color square to open your browser’s built-in color picker. This gives you a familiar wheel, sliders, and eye-dropper (supported in most modern browsers). Select any color — the tool instantly reads the HEX value and fills all fields.
          </p>
          <p class="m-0 text-muted small">
            <em>Pro tip:</em> Use the eye-dropper to sample colors directly from other open tabs, images, or your desktop.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="glass-card p-4 text-center h-100 card-hover-effect">
          <div class="step-number mb-3">2</div>
          <div class="fs-1 mb-2">⌨️</div>
          <h6 class="fw-bold">Enter or Edit Any Format</h6>
          <p class="m-0 text-muted small mb-3">
            Type directly into the HEX (with or without #), RGB (0–255 per channel), or HSL (H 0–360, S/L 0–100) fields. As you type or change a number, the tool validates the input in real time. Valid values update every other field and the preview swatch instantly.
          </p>
          <p class="m-0 text-muted small">
            If you enter something invalid (wrong HEX length, decimal in RGB, negative saturation), a clear error message appears and the tool keeps the last valid color — so you never lose your place.
          </p>
        </div>
      </div>

      <div class="col-md-4">
        <div class="glass-card p-4 text-center h-100 card-hover-effect">
          <div class="step-number mb-3">3</div>
          <div class="fs-1 mb-2">✨</div>
          <h6 class="fw-bold">Watch & Copy</h6>
          <p class="m-0 text-muted small mb-3">
            The large preview square reflects your color exactly as it will appear in CSS. Use it to judge brightness, contrast, or emotional tone. When you’re happy, click any field to select its value and copy it (Ctrl+C / Cmd+C) for your stylesheet, design tool, or brand guideline.
          </p>
          <p class="m-0 text-muted small">
            <em>Workflow examples:</em> Start in HSL to create tints/shades → copy HEX for CSS → paste RGB into Figma/Photoshop.
          </p>
        </div>
      </div>

      <div class="col-12 mt-4">
        <div class="glass-card p-4 text-center">
          <p class="text-muted fs-5">
            <strong>Extra tips:</strong> Use keyboard navigation (Tab + arrow keys) to move between fields quickly. On mobile, the native picker adapts to touch. Everything is stateless — refresh the page to start fresh. No sign-up, no limits, no ads.
          </p>
        </div>
      </div>
    </div>
  </div>
</section>

<section id="faq" class="row justify-content-center mb-5 scroll-margin-offset">
  <div class="col-12">
    <div class="glass-card p-4">
      <h2 class="fw-bold mb-4 ps-2">Frequently Asked Questions</h2>
      <div class="d-flex flex-column gap-3">

        <details class="bubbly-details">
          <summary class="accordion-button-custom glass-card p-3 fw-bold cursor-pointer d-flex justify-content-between align-items-center">
            Does this tool save or store my colors?
            <i class="bi bi-chevron-down ms-2"></i>
          </summary>
          <div class="p-3 text-muted" transition:slide>
            No. All processing is 100% client-side and stateless. Your current color lives only in browser memory during the session. Refreshing or closing the tab clears everything. We do not use cookies, localStorage, or any persistent mechanism.
          </div>
        </details>

        <details class="bubbly-details">
          <summary class="accordion-button-custom glass-card p-3 fw-bold cursor-pointer d-flex justify-content-between align-items-center">
            Is there any tracking or analytics?
            <i class="bi bi-chevron-down ms-2"></i>
          </summary>
          <div class="p-3 text-muted" transition:slide>
            None whatsoever. No Google Analytics, no Plausible, no Matomo, no pixels, no server logs. The only network requests are the initial page load and Bootstrap CDN assets — no user-specific data is sent anywhere.
          </div>
        </details>

        <details class="bubbly-details">
          <summary class="accordion-button-custom glass-card p-3 fw-bold cursor-pointer d-flex justify-content-between align-items-center">
            Can I use it offline?
            <i class="bi bi-chevron-down ms-2"></i>
          </summary>
          <div class="p-3 text-muted" transition:slide>
            Yes — after the first load, the tool works fully offline. All JavaScript, CSS, and logic are static. Perfect for travel, spotty connections, or privacy-conscious environments.
          </div>
        </details>

        <details class="bubbly-details">
          <summary class="accordion-button-custom glass-card p-3 fw-bold cursor-pointer d-flex justify-content-between align-items-center">
            Why no alpha / transparency support?
            <i class="bi bi-chevron-down ms-2"></i>
          </summary>
          <div class="p-3 text-muted" transition:slide>
            The native HTML <code>&lt;input type="color"&gt;</code> does not support alpha channels. We chose to focus on the 95% use-case of opaque colors (backgrounds, text, borders). If you need transparency, add an alpha value manually after copying HEX or RGB (e.g. rgba(…)).
          </div>
        </details>

        <details class="bubbly-details">
          <summary class="accordion-button-custom glass-card p-3 fw-bold cursor-pointer d-flex justify-content-between align-items-center">
            How accurate are the conversions?
            <i class="bi bi-chevron-down ms-2"></i>
          </summary>
          <div class="p-3 text-muted" transition:slide>
            Conversions use well-established, standard algorithms (RGB ↔ HSL math from color science). Rounding is applied only at display; round-trip accuracy is within 1 unit in RGB space — visually indistinguishable.
          </div>
        </details>

        <details class="bubbly-details">
          <summary class="accordion-button-custom glass-card p-3 fw-bold cursor-pointer d-flex justify-content-between align-items-center">
            Can I self-host or fork the project?
            <i class="bi bi-chevron-down ms-2"></i>
          </summary>
          <div class="p-3 text-muted" transition:slide>
            Yes — the source is MIT-licensed on GitHub. Feel free to clone, modify, or deploy your own version. Attribution is appreciated but not required.
          </div>
        </details>

        <details class="bubbly-details">
          <summary class="accordion-button-custom glass-card p-3 fw-bold cursor-pointer d-flex justify-content-between align-items-center">
            Why only HEX, RGB, and HSL?
            <i class="bi bi-chevron-down ms-2"></i>
          </summary>
          <div class="p-3 text-muted" transition:slide>
            These three cover the vast majority of web/CSS usage. HEX for compactness, RGB for channel precision, HSL for intuitive adjustments. Adding more formats (CMYK, OKLCH, etc.) would increase complexity without proportional benefit for most users.
          </div>
        </details>

      </div>
    </div>
  </div>
</section>

    </div>
  </div>
</div>

<style>
  /* --- Layout & Spacing --- */
  .scroll-margin-offset {
    scroll-margin-top: 140px;
  }

  /* --- Text Effects --- */
  .text-gradient {
    background: linear-gradient(135deg, var(--color-accent), #ffca28);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  /* --- Interactive Components --- */
  .picker-container {
    width: 100px;
    height: 100px;
    position: relative;
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }
  
  .picker-container:hover {
    transform: scale(1.1) rotate(5deg);
  }

  .picker-bubble {
    width: 100%;
    height: 100%;
    border: none;
    background: none;
    cursor: pointer;
    border-radius: 50%;
    padding: 0;
    overflow: hidden;
  }

  .swatch-large-wrapper {
    perspective: 1000px;
  }

  .swatch-large {
    width: 80px;
    height: 80px;
    border-radius: 20px;
    box-shadow: 0 10px 25px rgba(0,0,0,0.15);
    border: 4px solid white;
    transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  }

 .swatch-large:hover {
    transform: rotateY(10deg) rotateX(10deg) scale(1.05);
  }

  /* --- Input Styling --- */
  .tiny-label {
    font-size: 0.7rem;
    font-weight: 800;
    text-transform: uppercase;
    opacity: 0.6;
    display: block;
    margin-bottom: 4px;
    text-align: center;
  }

  .glass-input-group {
    background: rgba(255, 255, 255, 0.1);
    border-radius: 12px;
    padding: 2px;
  }

  /* --- Steps & Icons --- */
  .step-number {
    background: linear-gradient(135deg, var(--color-accent), #ffca28);
    color: white;
    width: 35px;
    height: 35px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 800;
    font-size: 0.9rem;
    margin: 0 auto;
    box-shadow: 0 4px 12px rgba(220, 157, 0, 0.3);
  }

  /* --- Custom Accordion --- */
  .bubbly-details summary {
    list-style: none;
    transition: all 0.3s ease;
    border: 1px solid transparent;
  }

  .bubbly-details summary::-webkit-details-marker {
    display: none;
  }

  .bubbly-details[open] summary {
    background: rgba(220, 157, 0, 0.1);
    border-color: var(--color-accent);
    color: var(--color-accent);
  }

  .bubbly-details summary:hover {
    background: rgba(220, 157, 0, 0.05);
    transform: translateX(5px);
  }

  .cursor-pointer {
    cursor: pointer;
  }
</style>
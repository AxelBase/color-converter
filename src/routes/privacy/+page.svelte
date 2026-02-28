<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Privacy Policy | Color Picker & Converter</title>
  <meta name="description" content="Read how this fully client-side color picker and converter protects your privacy with no data collection of any kind." />
  <meta property="og:title" content="Privacy Policy | Color Picker & Converter" />
  <meta property="og:description" content="Read how this fully client-side color picker and converter protects your privacy with no data collection of any kind." />
  <meta property="og:url" content="{base}/privacy" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Privacy Policy</p>
  </div>

  <article class="prose">
    <h1>Privacy Policy</h1>

    <p class="post-meta">Effective Date: February 28, 2026</p>

    <h2>1. Introduction</h2>
    <p>Welcome to the <strong>Color Picker & Converter</strong>, a simple, static, browser-based utility for selecting colors and converting between HEX, RGB, and HSL formats. This tool is developed and hosted as a static site with a strict <strong>privacy-first</strong> philosophy. Because every operation happens <strong>exclusively in your browser</strong>, <strong>we collect, store, transmit, or process zero personal data or user content</strong>. This Privacy Policy exists to clearly document that commitment and provide full transparency.</p>

    <h2>2. Information We Do Not Collect</h2>
    <p>We do not collect any information from you, including:</p>
    <ul>
      <li><strong>Personal Identifiable Information (PII)</strong> — names, email addresses, IP addresses, or any identifiers.</li>
      <li><strong>Technical or Usage Data</strong> — browser type/version, device details, screen resolution, operating system, or location.</li>
      <li><strong>Color Selections or Inputs</strong> — any HEX, RGB, HSL values you enter, pick, or convert are handled only locally and never leave your device.</li>
      <li><strong>Analytics, Tracking, or Logs</strong> — we do not use Google Analytics, Matomo, Plausible, PostHog, cookies, localStorage for tracking, pixels, beacons, or any telemetry.</li>
    </ul>
    <p>All processing (color picking, conversions, validation, preview rendering) occurs <strong>client-side using JavaScript</strong>. Nothing is sent to any server — ours or third-party.</p>

    <h2>3. How the Tool Operates</h2>
    <p>When you use the utility:</p>
    <ul>
      <li>You interact with a native HTML color input and text/number fields.</li>
      <li>All conversions and validations run in real-time via pure JavaScript functions.</li>
      <li>The preview swatch is styled directly with inline CSS using the current color value.</li>
      <li>Any temporary values (current color) exist only in memory or Svelte reactive state during your session.</li>
      <li>Closing or refreshing the page clears everything — <strong>no persistent storage</strong> is used.</li>
    </ul>

    <h2>4. Third-Party Services & CDNs</h2>
    <p>The site loads Bootstrap CSS and JS from a public CDN (jsDelivr) for styling and layout. These requests do not include any personal data and are standard static asset fetches. No third-party scripts perform tracking, analytics, or advertising. No external APIs are called at runtime.</p>

    <h2>5. Cookies & Similar Technologies</h2>
    <p>This site <strong>does not use cookies</strong>, web storage for tracking, or any similar technologies. Your visit is completely <strong>stateless</strong> from our perspective.</p>

    <h2>6. Data Security</h2>
    <p>Since we collect nothing, there is no data to secure on our end. We recommend using a modern, updated browser and avoiding public Wi-Fi when handling sensitive design work — but this is general internet safety advice, not specific to our tool.</p>

    <h2>7. Children's Privacy</h2>
    <p>The tool is not directed at children under 13. We do not knowingly collect data from anyone under 13 because we collect no data at all.</p>

    <h2>8. Changes to This Policy</h2>
    <p>We may revise this Privacy Policy occasionally. Any updates will appear here with a new effective date. Because the tool remains fully static and client-side, major changes to data practices are extremely unlikely.</p>

    <h2>9. Contact</h2>
    <p>For questions about this policy, contact the maintainer via the project's GitHub repository (linked in the footer).</p>

    <p class="italic-note">By using this Color Picker & Converter you acknowledge that <strong>no personal data is collected</strong>. Your colors stay yours — always.</p>
  </article>
</div>

<style>
  .post-layout {
    max-width: 800px;
    padding-top: 2rem;
    padding-bottom: 4rem;
  }

  .breadcrumbs {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1.5rem;
    font-size: 0.9rem;
    color: var(--text-secondary);
  }
  .breadcrumbs a {
    color: var(--accent-secondary);
  }
  .breadcrumbs a:hover {
    text-decoration: underline;
  }
  .breadcrumbs p {
    margin: 0;
  }

  .prose {
    line-height: 1.8;
  }

  .prose .post-meta {
    color: var(--text-secondary);
    font-size: 0.9rem;
    margin-bottom: 2rem;
    border-bottom: 1px solid var(--border-color);
    padding-bottom: 1rem;
  }

  .prose h1, .prose h2 {
    color: var(--accent-secondary);
  }

  .prose h1 {
    font-size: 2.5rem;
    margin-bottom: 0.5rem;
  }

  .prose h2 {
    margin-top: 2.5rem;
    border-bottom: 1px solid var(--secondary-bg);
    padding-bottom: 0.5rem;
  }

  .prose p {
    color: var(--text-primary);
  }

  .prose ul {
    padding-left: 1.5rem;
    color: var(--text-primary);
  }

  .prose ul li {
    margin-bottom: 0.5rem;
  }

  .prose .italic-note {
    font-style: italic;
    color: var(--text-secondary);
    text-align: center;
    margin-top: 3rem;
  }
</style>
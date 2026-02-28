<script lang="ts">
  import { base } from '$app/paths';
</script>

<svelte:head>
  <title>Terms and Conditions | Color Picker & Converter</title>
  <meta name="description" content="Terms of use for this free, open-source, client-side color picker and converter tool." />
  <meta property="og:title" content="Terms and Conditions | Color Picker & Converter" />
  <meta property="og:description" content="Terms of use for this free, open-source, client-side color picker and converter tool." />
  <meta property="og:url" content="{base}/terms" />
  <meta property="og:type" content="website" />
  <meta name="twitter:card" content="summary" />
</svelte:head>

<div class="container fade-in post-layout">
  <div class="breadcrumbs">
    <a href="{base}/">Home</a>
    <span>/</span>
    <p>Terms and Conditions</p>
  </div>

  <article class="prose">
    <h1>Terms and Conditions</h1>

    <p class="post-meta">Effective Date: February 28, 2026</p>

    <h2>1. Acceptance of Terms</h2>
    <p>By accessing or using the <strong>Color Picker & Converter</strong> (the "Tool"), you agree to be bound by these Terms and Conditions. If you do not agree, please do not use the Tool. These terms may be updated occasionally; continued use constitutes acceptance of changes.</p>

    <h2>2. Description of Service</h2>
    <p>The Tool is a free, static, open-source web utility that lets you select colors using a browser-native picker and convert between <strong>HEX</strong>, <strong>RGB</strong>, and <strong>HSL</strong> formats. All functionality runs <strong>entirely in your browser</strong> using JavaScript and Svelte. No account, login, or data submission is required or possible.</p>

    <h2>3. License & Permitted Use</h2>
    <p>The Tool is provided under the <strong>MIT License</strong> (or equivalent permissive license — see repository for exact text). You may:</p>
    <ul>
      <li>Use the Tool freely for personal, educational, or commercial purposes.</li>
      <li>Copy, modify, distribute, or host your own version of the code.</li>
      <li>Embed or integrate the Tool (or parts of it) into other projects, subject to the license terms.</li>
    </ul>
    <p>You may <strong>not</strong> use the Tool to:</p>
    <ul>
      <li>Engage in illegal activities.</li>
      <li>Misrepresent the Tool as your own original creation without proper attribution (if distributing modified versions).</li>
      <li>Remove or alter copyright/license notices in the source code.</li>
    </ul>

    <h2>4. No Warranty</h2>
    <p>The Tool is provided <strong>"as is"</strong> without warranty of any kind, express or implied, including but not limited to accuracy of color conversions, fitness for a particular purpose, or non-infringement. Color results are based on standard mathematical formulas and browser rendering; slight variations may occur due to screen calibration, browser engine, or color profile differences. We do not guarantee suitability for color-critical professional work (e.g., print production or medical imaging).</p>

    <h2>5. Limitation of Liability</h2>
    <p>To the fullest extent permitted by law, the developer(s) and host(s) shall not be liable for any direct, indirect, incidental, consequential, special, or punitive damages arising from use of or inability to use the Tool, even if advised of the possibility of such damages. This includes — but is not limited to — loss of data, profits, or business opportunities.</p>

    <h2>6. Intellectual Property</h2>
    <p>All original code, design, and content (excluding third-party libraries such as Bootstrap) remain the property of the author(s). Third-party libraries are used under their respective licenses. The name "Color Picker & Converter" and associated branding may not be used to endorse or promote derived products without written permission.</p>

    <h2>7. Termination</h2>
    <p>We reserve the right to modify, suspend, or discontinue the Tool (or any part of it) at any time without notice or liability. Because it is static and open-source, you can always self-host an archived copy.</p>

    <h2>8. Governing Law</h2>
    <p>These Terms are governed by the laws of the jurisdiction where the primary maintainer resides, without regard to conflict of law principles. Disputes shall be resolved in the appropriate courts of that jurisdiction.</p>

    <h2>9. Contact & Attribution</h2>
    <p>For questions or issues, refer to the GitHub repository linked in the footer. If you fork or redistribute the Tool, please retain this page (or an equivalent notice) and provide appropriate credit to the original author(s).</p>

    <p class="italic-note">Thank you for using this open, privacy-respecting color utility. Enjoy creating with accurate and instant color conversions.</p>
  </article>
</div>

<style>
  /* Same style block as the Privacy page – copy it here for consistency */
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
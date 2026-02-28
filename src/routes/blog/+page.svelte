<script lang="ts">
  import { base } from '$app/paths';
  import { fade, fly } from 'svelte/transition';

  const posts = [
    {
      href: '/blog/posts/post1',
      title: 'Introducing the Color Picker & Converter',
      icon: 'bi-stars',
      description: 'Discover this lightweight, fully client-side tool for selecting colors and instantly converting between HEX, RGB, and HSL formats.'
    },
    {
      href: '/blog/posts/post2',
      title: 'Understanding HEX, RGB, and HSL Models',
      icon: 'bi-diagram-3',
      description: 'A clear explanation of how HEX represents values, RGB uses additive mixing, and HSL models colors intuitively by hue and saturation.'
    },
    {
      href: '/blog/posts/post3',
      title: 'Native Browser Color Pickers Effective Use',
      icon: 'bi-window-sidebar',
      description: 'How the HTML5 color input works in real-time, providing device-accurate previews and seamless format integration.'
    },
    {
      href: '/blog/posts/post4',
      title: 'Bidirectional Conversions Explained',
      icon: 'bi-arrow-left-right',
      description: 'Explore the math and logic behind instant transformations across formats accurately without loss.'
    },
    {
      href: '/blog/posts/post5',
      title: 'Input Validation and Error Handling',
      icon: 'bi-shield-check',
      description: 'Why validating HEX strings and RGB ranges matters to prevent invalid states while providing clear user feedback.'
    },
    {
      href: '/blog/posts/post6',
      title: 'Preview Swatches and Visual Feedback',
      icon: 'bi-eye',
      description: 'How dynamic previews bridge the gap between code and perception, helping designers judge contrast and harmony.'
    },
    {
      href: '/blog/posts/post7',
      title: 'Practical Use Cases in Web Design',
      icon: 'bi-laptop',
      description: 'Common scenarios where quick conversions speed up CSS styling, accessibility checks, and palette creation.'
    }
  ];
</script>

<svelte:head>
  <title>Blog | Color Picker & Converter Insights</title>
  <meta name="description" content="Guides and tips on HEX, RGB, and HSL color conversions." />
</svelte:head>

<div class="container py-5 mt-4">
  <header class="text-center mb-5" in:fade={{ duration: 800 }}>
    <h1 class="display-4 fw-bold mb-3">
      <span class="text-gradient">Insights</span> & Guides
    </h1>
    <p class="text-muted mx-auto" style="max-width: 700px; font-size: 1.1rem;">
      Deep dives into color theory, technical handling, and design workflows. 
      All optimized for a faster, more precise creative process.
    </p>
  </header>

  <div class="row g-4 justify-content-center">
    {#each posts as post, i}
      <div class="col-lg-4 col-md-6" in:fly={{ y: 30, duration: 600, delay: i * 100 }}>
        <a href="{base}{post.href}" class="post-card-link">
          <article class="glass-card p-4 h-100 d-flex flex-column">
            <div class="d-flex justify-content-between align-items-start mb-3">
              <div class="post-icon-box">
                <i class="bi {post.icon}"></i>
              </div>
              <div class="color-dot"></div>
            </div>

            <h3 class="h5 fw-bold mb-3 post-title">{post.title}</h3>
            <p class="text-muted small flex-grow-1 line-clamp">
              {post.description}
            </p>

            <div class="mt-4 d-flex align-items-center read-link">
              <span class="fw-bold small text-uppercase tracking-wider">Read Post</span>
              <i class="bi bi-arrow-right ms-2 transition-arrow"></i>
            </div>
          </article>
        </a>
      </div>
    {/each}
  </div>
</div>

<style>
  /* Reuse your existing text-gradient from the main page */
  .text-gradient {
    background: linear-gradient(135deg, var(--color-accent), #ffca28);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .post-card-link {
    text-decoration: none;
    color: inherit;
    display: block;
    height: 100%;
  }

  /* Post specific styling */
  .post-icon-box {
    width: 45px;
    height: 45px;
    background: rgba(220, 157, 0, 0.1);
    color: var(--color-accent);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
  }

  .color-dot {
    width: 12px;
    height: 12px;
    background: var(--color-accent);
    border-radius: 50%;
    box-shadow: 0 0 10px var(--color-accent);
  }

  .post-title {
    transition: color 0.3s ease;
    line-height: 1.4;
  }

  .post-card-link:hover .post-title {
    color: var(--color-accent);
  }

  .line-clamp {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .read-link {
    color: var(--color-accent);
    opacity: 0.8;
    transition: opacity 0.3s ease;
  }

  .post-card-link:hover .read-link {
    opacity: 1;
  }

  .transition-arrow {
    transition: transform 0.3s ease;
  }

  .post-card-link:hover .transition-arrow {
    transform: translateX(5px);
  }

  /* Ensure card hover matches the main page */
  .glass-card {
    transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275), box-shadow 0.3s ease;
  }

  .post-card-link:hover .glass-card {
    transform: translateY(-8px);
    box-shadow: 0 15px 35px rgba(220, 157, 0, 0.15);
  }
</style>
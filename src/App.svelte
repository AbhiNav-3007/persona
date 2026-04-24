<script>
  import { onMount } from 'svelte';
  import { fade, fly, scale } from 'svelte/transition';
  import { cubicOut } from 'svelte/easing';

  let isDemoOpen = false;
  let typedContent = '';
  let keystrokes = [];
  let isVerifying = false;
  let verificationResult = null;
  let mounted = false;

  let visible = {
    hero: false,
    solutions: false,
    intelligence: false,
    resources: false,
  };

  const navItems = [
    { name: 'Platform', href: '#platform' },
    { name: 'Solutions', href: '#solutions' },
    { name: 'Intelligence', href: '#intelligence' },
    { name: 'Resources', href: '#resources' },
  ];

  const capabilities = [
    {
      title: 'Continuous Auth',
      desc: 'Persistent verification throughout the entire session lifecycle via regional nodes.',
    },
    {
      title: 'Typing Biometrics',
      desc: 'High-density analysis of flight times and rhythmic input sequences.',
    },
    {
      title: 'Anomaly Detection',
      desc: 'Real-time flagging of deviations via edge computing with sub-ms overhead.',
    },
    {
      title: 'Adaptive Learning',
      desc: 'Self-updating behavioral engine that recalibrates to natural pattern drift.',
    },
  ];

  const stack = ['Rust Runtime', 'gRPC Protocol', 'Global Cache', 'TensorFlow'];

  $: readiness = Math.min(100, Math.round((keystrokes.length / 20) * 100));

  onMount(() => {
    mounted = true;
  });

  function observeInView(node, sectionName) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visible = { ...visible, [sectionName]: true };
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return {
      destroy() {
        observer.disconnect();
      },
    };
  }

  function openDemo() {
    isDemoOpen = true;
    setTimeout(() => {
      const input = document.getElementById('capture-input');
      if (input) input.focus();
    }, 0);
  }

  function closeDemo() {
    isDemoOpen = false;
  }

  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) closeDemo();
  }

  function handleKeydown() {
    keystrokes = [...keystrokes, performance.now()];
  }

  function startAnalysis() {
    if (keystrokes.length < 20 || isVerifying || verificationResult) return;
    isVerifying = true;

    setTimeout(() => {
      isVerifying = false;
      verificationResult = Math.random() > 0.2 ? 'success' : 'fail';
    }, 2500);
  }

  function resetDemo() {
    typedContent = '';
    keystrokes = [];
    isVerifying = false;
    verificationResult = null;
  }
</script>

<svelte:head>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;800&family=Space+Grotesk:wght@400;700;800&display=swap');
  </style>
</svelte:head>

<div class="page">
  <nav class="nav" class:nav-ready={mounted}>
    <div class="inner nav-inner">
      <div class="brand-row">
        <a href="/" class="brand">Persona</a>
        <div class="links">
          {#each navItems as item, i}
            <a href={item.href} style={`--delay:${i * 80}ms`}>{item.name}</a>
          {/each}
        </div>
      </div>
      <div class="actions">
        <a href="/login">Login</a>
        <button>Request Demo</button>
      </div>
    </div>
  </nav>

  <main>
    <section id="platform" class="hero section-border" use:observeInView={'hero'}>
      <div class="fingerprint-bg"></div>
      <div class="fingerprint-core"></div>
      <div class="scan-sweep"></div>

      <div class="inner hero-grid">
        <div class="hero-copy" class:visible={visible.hero}>
          <h1>Identity is <span>Behavioral DNA</span></h1>
          <p>
            Passwords, OTPs, and basic biometrics are static points of failure.
            <strong> Persona continuously verifies identity</strong> using unique physiological patterns.
          </p>
          <div class="cta-row">
            <button class="btn-primary" on:click={openDemo}>Initialize Scan</button>
            <button class="btn-secondary">View Protocol</button>
          </div>
        </div>

        <aside class="hero-side" class:visible={visible.hero}>
          <div class="diamond"><div class="diamond-inner">ID</div><span class="scan-line"></span></div>
          <p class="label">Event-Driven Grid</p>
          <p class="tiny">Orchestrating regional nodes with sub-ms overhead.</p>
        </aside>
      </div>
    </section>

    <section id="solutions" class="inner bento section" use:observeInView={'solutions'}>
      <article class="problem panel" class:visible={visible.solutions}>
        <p class="label">The Problem</p>
        <p class="big">
          Fragmented data silos causing <strong>latency bottlenecks</strong> in real-time edge processing.
        </p>
        <ul>
          <li>Phishable Passwords</li>
          <li>Interceptable OTPs</li>
          <li>Spoofable Biometrics</li>
        </ul>
      </article>

      <article class="solution card panel" class:visible={visible.solutions}>
        <p class="label accent">Operational Impact</p>
        <p class="big">
          A unified <strong class="accent">Behavioral Engine</strong> that establishes an unbreakable signature baseline.
        </p>
        <div class="stats">
          <div>
            <div class="metric">99.9%</div>
            <p class="label">Reduction in Sync Jitter</p>
          </div>
          <div>
            <div class="metric">11.4ms</div>
            <p class="label">Processing Latency</p>
          </div>
        </div>
      </article>
    </section>

    <section id="intelligence" class="section section-border" use:observeInView={'intelligence'}>
      <div class="inner">
        <div class="heading-row panel" class:visible={visible.intelligence}>
          <div>
            <p class="label accent">Infrastructure</p>
            <h2>Core Capabilities</h2>
          </div>
          <p class="copy">Establishing compute tasks across regional nodes with zero-trust orchestration.</p>
        </div>

        <div class="features">
          {#each capabilities as feature, i}
            <article
              class="feature"
              class:visible={visible.intelligence}
              style={`--stagger:${i * 100}ms`}
            >
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </article>
          {/each}
        </div>
      </div>
    </section>

    <section id="resources" class="section section-border" use:observeInView={'resources'}>
      <div class="inner resources panel" class:visible={visible.resources}>
        <div>
          <p class="label">System Core</p>
          <h3>Engineered for Scale.</h3>
        </div>

        <div class="stack-grid">
          {#each stack as tech, i}
            <div class="stack-item" style={`--stagger:${i * 120}ms`} class:visible={visible.resources}>
              <div class="ring"></div>
              <div class="dot"></div>
              <p>{tech}</p>
              <small>ACTIVE</small>
            </div>
          {/each}
        </div>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="inner footer-inner">
      <p>INGRESS -> PERSONA CORE -> NODE_01</p>
      <p>STATUS: SECURE // 10.0.42.1 // SHARD_01</p>
    </div>
  </footer>

  {#if isDemoOpen}
    <div
      class="modal-backdrop"
      on:click={closeOnBackdrop}
      role="button"
      tabindex="0"
      on:keydown={(e) => e.key === 'Escape' && closeDemo()}
      in:fade={{ duration: 220 }}
      out:fade={{ duration: 180 }}
    >
      <div class="modal" in:fly={{ y: 58, duration: 360, easing: cubicOut }} out:fly={{ y: 18, duration: 220 }}>
        <div class="modal-header">
          <div>
            <p class="label">Analysis Protocol v1.0.4</p>
            <h2>Capture Engine</h2>
          </div>
          <button class="btn-secondary" on:click={closeDemo}>Close</button>
        </div>

        <p class="copy">Calibrate profile through direct input sequence.</p>

        <div class="capture-wrap">
          <textarea
            id="capture-input"
            bind:value={typedContent}
            on:keydown={handleKeydown}
            disabled={isVerifying || verificationResult}
            placeholder="CAPTURING BIOMETRIC STREAM..."
          ></textarea>

          {#if isVerifying}
            <div class="overlay processing" in:fade={{ duration: 160 }} out:fade={{ duration: 120 }}>
              <p>Processing Neural Output...</p>
            </div>
          {/if}

          {#if verificationResult}
            <div class="overlay {verificationResult === 'success' ? 'ok' : 'bad'}" in:scale={{ duration: 240, start: 0.9 }}>
              <h3>{verificationResult === 'success' ? 'Access Granted' : 'Threat Detected'}</h3>
              <p>{verificationResult === 'success' ? 'Signature correlation: 98.4%' : 'Anomaly threshold exceeded'}</p>
              <button class="btn-secondary" on:click={resetDemo}>Restart</button>
            </div>
          {/if}
        </div>

        <div class="telemetry-row">
          <div class="telemetry">
            <span class="label">Input Density</span>
            <div class="meter"><span style={`width:${readiness}%`}></span></div>
            <small>{keystrokes.length}/20 samples</small>
          </div>

          <div class="verify-row">
            <div class="keystrokes">
              {#each keystrokes as _, i}
                <span style={`--h:${8 + (i % 8) * 2}px`}></span>
              {/each}
            </div>
            <button class="btn-primary" on:click={startAnalysis} disabled={keystrokes.length < 20 || isVerifying || verificationResult}>
              {#if isVerifying}
                Verifying...
              {:else if verificationResult}
                Locked
              {:else}
                Verify Identity
              {/if}
            </button>
          </div>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  :global(html) {
    scroll-behavior: smooth;
  }

  :global(body) {
    margin: 0;
    background: #050505;
    color: #fff;
    font-family: Inter, system-ui, sans-serif;
    overflow-x: hidden;
  }

  .page {
    min-height: 100vh;
    background: radial-gradient(circle at 70% -10%, #123f33 0%, #050505 35%), #050505;
  }

  .inner {
    width: min(1120px, calc(100% - 3rem));
    margin: 0 auto;
  }

  .panel {
    opacity: 0;
    transform: translateY(22px);
    transition: opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1), transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .panel.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .section {
    padding: 4.8rem 0;
  }

  .section-border {
    border-bottom: 1px solid #27272a;
  }

  .nav {
    position: sticky;
    top: 0;
    z-index: 40;
    border-bottom: 1px solid #27272a;
    background: rgba(5, 5, 5, 0.9);
    backdrop-filter: blur(10px);
    transform: translateY(-120%);
    transition: transform 0.68s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  .nav.nav-ready {
    transform: translateY(0);
  }

  .nav-inner {
    height: 4rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
  }

  .brand-row {
    display: flex;
    align-items: center;
    gap: 2.25rem;
  }

  .brand {
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 700;
    font-size: 1.15rem;
    text-transform: uppercase;
    color: #fff;
    text-decoration: none;
  }

  .links {
    display: flex;
    gap: 1.2rem;
  }

  .links a,
  .actions a {
    color: #a1a1aa;
    text-transform: uppercase;
    letter-spacing: 0.11em;
    font-size: 0.65rem;
    text-decoration: none;
    opacity: 0;
    transform: translateY(-8px);
    animation: nav-link-in 0.45s ease forwards;
    animation-delay: calc(0.3s + var(--delay));
  }

  .links a:hover,
  .actions a:hover {
    color: #fff;
  }

  .actions {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  .actions button,
  .btn-primary,
  .btn-secondary {
    cursor: pointer;
    border: 0;
    font-family: 'Space Grotesk', sans-serif;
    letter-spacing: 0.11em;
    text-transform: uppercase;
    font-size: 0.65rem;
    font-weight: 700;
    transition: all 0.2s ease;
  }

  .actions button,
  .btn-primary {
    background: #fff;
    color: #050505;
    padding: 0.75rem 1rem;
  }

  .actions button:hover,
  .btn-primary:hover {
    background: #34d399;
    transform: translateY(-1px);
    box-shadow: 0 0 0 1px rgba(52, 211, 153, 0.5), 0 8px 24px rgba(52, 211, 153, 0.24);
  }

  .btn-primary:active,
  .btn-secondary:active {
    transform: scale(0.98);
  }

  .btn-primary:disabled {
    background: #2b2b2d;
    color: #7c7c84;
    box-shadow: none;
    cursor: not-allowed;
  }

  .btn-secondary {
    background: transparent;
    color: #fff;
    border: 1px solid #27272a;
    padding: 0.75rem 1rem;
  }

  .btn-secondary:hover {
    background: rgba(255, 255, 255, 0.06);
    border-color: #3f3f46;
  }

  .hero {
    position: relative;
    overflow: hidden;
    padding: 4.8rem 0;
    isolation: isolate;
  }

  .fingerprint-bg {
    position: absolute;
    inset: -10% -15% 0;
    pointer-events: none;
    opacity: 0.42;
    background:
      radial-gradient(circle at 67% 34%, rgba(52, 211, 153, 0.22), transparent 35%),
      repeating-radial-gradient(circle at 67% 34%, transparent 0 19px, rgba(52, 211, 153, 0.08) 19px 22px);
    animation: bg-breathe 7s ease-in-out infinite;
  }

  .fingerprint-core {
    position: absolute;
    right: 12%;
    top: 15%;
    width: 300px;
    height: 300px;
    border-radius: 999px;
    background: radial-gradient(circle, rgba(52, 211, 153, 0.28), transparent 62%);
    filter: blur(16px);
    animation: core-pulse 4.8s ease-in-out infinite;
    pointer-events: none;
  }

  .scan-sweep {
    position: absolute;
    right: 7%;
    width: 460px;
    height: 460px;
    top: -40%;
    border-radius: 999px;
    background: linear-gradient(to bottom, transparent, rgba(52, 211, 153, 0.35), transparent);
    mix-blend-mode: screen;
    filter: blur(6px);
    animation: sweep 4.4s linear infinite;
    pointer-events: none;
  }

  .hero-grid {
    display: grid;
    grid-template-columns: 1fr 320px;
    gap: 2rem;
    align-items: end;
  }

  .hero-copy,
  .hero-side {
    opacity: 0;
    transform: translateY(42px);
    transition: opacity 0.75s cubic-bezier(0.22, 1, 0.36, 1), transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
  }

  .hero-copy.visible {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 0.1s;
  }

  .hero-side.visible {
    opacity: 1;
    transform: translateY(0);
    transition-delay: 0.24s;
  }

  h1,
  h2,
  h3 {
    margin: 0;
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: -0.03em;
  }

  h1 {
    font-size: clamp(2.5rem, 8vw, 6.5rem);
    line-height: 0.9;
    margin-bottom: 1.5rem;
  }

  h1 span {
    color: #6b7280;
  }

  .hero p {
    max-width: 44rem;
    color: #a1a1aa;
    line-height: 1.55;
    margin-bottom: 2rem;
  }

  .hero p strong,
  .accent {
    color: #34d399;
  }

  .cta-row {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
  }

  .hero-side {
    text-align: right;
  }

  .diamond {
    width: 4.5rem;
    height: 4.5rem;
    border: 1px solid #27272a;
    margin-left: auto;
    margin-bottom: 1rem;
    transform: rotate(45deg);
    display: grid;
    place-items: center;
    position: relative;
    overflow: hidden;
  }

  .diamond-inner {
    transform: rotate(-45deg);
    color: #34d399;
    font-family: 'Space Grotesk', sans-serif;
    letter-spacing: 0.18em;
    font-size: 0.7rem;
  }

  .scan-line {
    position: absolute;
    width: 140%;
    height: 2px;
    background: rgba(52, 211, 153, 0.95);
    box-shadow: 0 0 12px rgba(52, 211, 153, 0.75);
    animation: diamond-scan 2.5s linear infinite;
  }

  .label {
    margin: 0;
    color: #71717a;
    text-transform: uppercase;
    letter-spacing: 0.18em;
    font-size: 0.62rem;
    font-weight: 700;
  }

  .tiny {
    color: #71717a;
    margin-top: 0.5rem;
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.11em;
  }

  .bento {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  .problem {
    border-right: 1px solid #27272a;
    padding-right: 1.5rem;
  }

  .big {
    font-size: 1.35rem;
    line-height: 1.35;
    color: #d4d4d8;
  }

  .problem ul {
    list-style: none;
    padding: 0;
    margin-top: 1.5rem;
    display: grid;
    gap: 0.6rem;
  }

  .problem li {
    color: #f87171;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.7rem;
    font-weight: 700;
  }

  .card {
    border: 1px solid #27272a;
    border-radius: 1rem;
    padding: 1.5rem;
    background: rgba(24, 24, 27, 0.45);
  }

  .stats {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  .metric {
    font-size: clamp(2rem, 6vw, 3rem);
    font-family: 'Space Grotesk', sans-serif;
    font-weight: 800;
  }

  .heading-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    align-items: end;
    margin-bottom: 2rem;
  }

  .heading-row h2 {
    font-size: clamp(2rem, 5vw, 3.3rem);
  }

  .copy {
    color: #a1a1aa;
    line-height: 1.45;
  }

  .features {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
  }

  .feature {
    border-top: 1px solid #27272a;
    padding-top: 1rem;
    opacity: 0;
    transform: translateY(18px);
    transition: opacity 0.58s cubic-bezier(0.22, 1, 0.36, 1), transform 0.58s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, background 0.2s ease;
    transition-delay: var(--stagger);
  }

  .feature.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .feature:hover {
    border-color: #34d399;
    background: rgba(255, 255, 255, 0.03);
  }

  .feature h3 {
    font-size: 0.74rem;
    letter-spacing: 0.1em;
    margin-bottom: 0.65rem;
  }

  .feature p {
    margin: 0;
    color: #a1a1aa;
    font-size: 0.86rem;
    line-height: 1.4;
  }

  .resources {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 1.5rem;
    align-items: center;
  }

  .resources h3 {
    font-size: 2rem;
  }

  .stack-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(120px, 1fr));
    gap: 1rem;
  }

  .stack-item {
    border-radius: 999px;
    border: 1px solid #27272a;
    min-height: 120px;
    display: grid;
    place-content: center;
    text-align: center;
    background: #0f0f0f;
    position: relative;
    overflow: hidden;
    opacity: 0;
    transform: scale(0.9);
    transition: opacity 0.62s cubic-bezier(0.22, 1, 0.36, 1), transform 0.62s cubic-bezier(0.22, 1, 0.36, 1);
    transition-delay: var(--stagger);
  }

  .stack-item.visible {
    opacity: 1;
    transform: scale(1);
  }

  .stack-item:hover {
    border-color: #34d399;
    box-shadow: 0 0 26px rgba(52, 211, 153, 0.16);
  }

  .ring {
    position: absolute;
    inset: 8px;
    border: 1px solid rgba(52, 211, 153, 0.25);
    border-radius: 999px;
    transform: scale(1);
    animation: ring-pulse 2.4s ease-in-out infinite;
  }

  .stack-item p {
    margin: 0.35rem 0;
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    z-index: 1;
  }

  .stack-item small {
    color: #34d399;
    font-size: 0.58rem;
    letter-spacing: 0.15em;
    z-index: 1;
  }

  .dot {
    width: 0.4rem;
    height: 0.4rem;
    border-radius: 999px;
    background: #34d399;
    margin: 0 auto;
    animation: pulse-dot 1.6s ease-in-out infinite;
    z-index: 1;
  }

  .footer {
    border-top: 1px solid #27272a;
    padding: 1.5rem 0;
    background: #090909;
  }

  .footer-inner {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }

  .footer p {
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    font-size: 0.62rem;
    color: #71717a;
  }

  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(5, 5, 5, 0.93);
    display: grid;
    place-items: center;
    z-index: 60;
    padding: 1rem;
  }

  .modal {
    width: min(760px, 100%);
    border: 1px solid #27272a;
    background: #0a0a0a;
    padding: 1.5rem;
    display: grid;
    gap: 1rem;
    box-shadow: 0 26px 60px rgba(0, 0, 0, 0.42);
  }

  .modal-header {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    align-items: start;
  }

  .modal-header h2 {
    font-size: clamp(1.6rem, 5vw, 2.8rem);
  }

  .capture-wrap {
    position: relative;
  }

  textarea {
    width: 100%;
    min-height: 140px;
    resize: vertical;
    background: #111;
    color: #34d399;
    border: 1px solid #27272a;
    padding: 0.85rem;
    font-family: 'Space Grotesk', monospace;
    text-transform: uppercase;
    transition: border-color 0.2s ease, box-shadow 0.2s ease;
  }

  textarea:focus {
    outline: 0;
    border-color: #fff;
    box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.18);
  }

  .overlay {
    position: absolute;
    inset: 0;
    display: grid;
    place-content: center;
    gap: 0.75rem;
    text-align: center;
    background: rgba(10, 10, 10, 0.94);
  }

  .overlay.processing p {
    animation: processing-pulse 0.9s ease-in-out infinite;
    letter-spacing: 0.2em;
  }

  .overlay.ok h3 {
    color: #34d399;
  }

  .overlay.bad h3 {
    color: #ef4444;
  }

  .overlay h3 {
    font-size: clamp(1.1rem, 4vw, 2.4rem);
  }

  .overlay p {
    margin: 0;
    color: #a1a1aa;
    text-transform: uppercase;
    letter-spacing: 0.11em;
    font-size: 0.65rem;
  }

  .telemetry-row {
    display: grid;
    gap: 0.9rem;
  }

  .telemetry {
    display: grid;
    gap: 0.4rem;
  }

  .meter {
    width: 100%;
    height: 6px;
    border-radius: 999px;
    background: #1f1f22;
    overflow: hidden;
  }

  .meter span {
    display: block;
    height: 100%;
    background: linear-gradient(90deg, #10b981, #34d399);
    transition: width 0.16s ease;
  }

  .telemetry small {
    color: #8c8c95;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    font-size: 0.6rem;
  }

  .verify-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.9rem;
    border-top: 1px solid #27272a;
    padding-top: 1rem;
  }

  .keystrokes {
    display: flex;
    gap: 2px;
    overflow: hidden;
    max-width: 260px;
    min-height: 26px;
    align-items: end;
  }

  .keystrokes span {
    width: 1px;
    height: var(--h);
    background: #3f3f46;
    animation: pop-in 0.12s ease;
  }

  @keyframes nav-link-in {
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes sweep {
    0% {
      transform: translateY(-120%);
      opacity: 0;
    }
    12% {
      opacity: 0.8;
    }
    100% {
      transform: translateY(180%);
      opacity: 0;
    }
  }

  @keyframes bg-breathe {
    0%,
    100% {
      transform: scale(1);
      opacity: 0.38;
    }
    50% {
      transform: scale(1.06);
      opacity: 0.5;
    }
  }

  @keyframes core-pulse {
    0%,
    100% {
      transform: scale(0.86);
      opacity: 0.3;
    }
    50% {
      transform: scale(1.08);
      opacity: 0.6;
    }
  }

  @keyframes diamond-scan {
    0% {
      top: -30%;
    }
    100% {
      top: 130%;
    }
  }

  @keyframes pulse-dot {
    0%,
    100% {
      transform: scale(0.8);
      opacity: 0.7;
    }
    50% {
      transform: scale(1.2);
      opacity: 1;
    }
  }

  @keyframes ring-pulse {
    0%,
    100% {
      transform: scale(0.94);
      opacity: 0.45;
    }
    50% {
      transform: scale(1.06);
      opacity: 0.8;
    }
  }

  @keyframes processing-pulse {
    0%,
    100% {
      opacity: 0.45;
    }
    50% {
      opacity: 1;
    }
  }

  @keyframes pop-in {
    from {
      transform: translateY(5px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }

  @media (max-width: 980px) {
    .links,
    .actions a,
    .hero-side {
      display: none;
    }

    .hero-grid,
    .bento,
    .heading-row,
    .resources {
      grid-template-columns: 1fr;
    }

    .problem {
      border-right: 0;
      border-bottom: 1px solid #27272a;
      padding-right: 0;
      padding-bottom: 1rem;
    }

    .features {
      grid-template-columns: 1fr 1fr;
    }

    .stack-grid {
      grid-template-columns: 1fr 1fr;
    }

    .footer-inner {
      flex-direction: column;
    }
  }

  @media (max-width: 640px) {
    .inner {
      width: min(1120px, calc(100% - 1.5rem));
    }

    .features,
    .stats,
    .stack-grid {
      grid-template-columns: 1fr;
    }

    .verify-row {
      flex-direction: column;
      align-items: stretch;
    }

    .btn-primary,
    .btn-secondary {
      width: 100%;
    }

    .scan-sweep,
    .fingerprint-core {
      display: none;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
</style>



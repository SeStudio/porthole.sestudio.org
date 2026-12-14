<script>
  import { MediaQuery } from 'svelte/reactivity';

  const compact = new MediaQuery('(max-width: 640px)');
  let { t } = $props();
  const scene = $derived(t.demo.scene);
  let visible = $state(false);
  let paused = $state(false);

  /** @param {HTMLElement} node */
  function observe(node) {
    const observer = new IntersectionObserver(([entry]) => visible = entry.isIntersecting);
    observer.observe(node);
    return { destroy: () => observer.disconnect() };
  }

  /** @param {SVGSVGElement} svg */
  function fitLabels(svg) {
    $effect(() => {
      if (!scene) return;
      const labels = Array.from(svg.querySelectorAll('text[data-width]'));
      for (const label of labels) label.removeAttribute('textLength');
      const lengths = labels.map(label => /** @type {SVGTextElement} */ (label).getComputedTextLength());
      labels.forEach((label, i) => {
        const width = label.getAttribute('data-width');
        if (width && lengths[i] > Number(width)) {
          label.setAttribute('lengthAdjust', 'spacingAndGlyphs');
          label.setAttribute('textLength', width);
        }
      });
    });
  }
</script>

{#snippet title(player = 1, heading = '', hint = '')}
  <foreignObject width={compact.current ? 580 : 298} height={compact.current ? 148 : 300}>
    <div class="caption">
      <span class="badge" class:guest-badge={player === 2}>{scene.player} {player}</span>
      <strong>{heading}</strong>
      {#if hint}<span class="hint">{hint}</span>{/if}
    </div>
  </foreignObject>
{/snippet}

<section id="demo" class="section demo">
  <div class="container">
    <h2>{t.demo.heading}</h2>
    <p class="lead">{t.demo.body}</p>
    <figure use:observe class:paused={paused || !visible}>
      <svg use:fitLabels viewBox={compact.current ? '0 0 640 640' : '0 0 960 540'} role="img" aria-label={[t.demo.caption, scene.approve, scene.connect].join(' ')}>
        <defs>
          <linearGradient id="lobby-bg" x2=".6" y2="1">
            <stop stop-color="#293b5c" />
            <stop offset=".6" stop-color="#1b2028" />
            <stop offset="1" stop-color="#101215" />
          </linearGradient>
          <clipPath id="window"><rect width="580" height="411" rx="8" /></clipPath>
          <g id="avatar">
            <rect width="16" height="16" fill="#324e7e" rx="2" />
            <path d="M5 12v-1q0-2 3-2t3 2v1M10 6a2 2 0 1 1-4 0 2 2 0 1 1 4 0" fill="none" stroke="#d6e5ff" />
          </g>
          <g id="brand">
            <image href="/logos/mark-white.svg" width="16" height="16" />
          </g>
        </defs>

        <g class="host">
          <g class="host-title" transform="translate(33 120)">
            <g class="instructions">{@render title(1, t.hero.points[0], scene.copy)}</g>
            <g class="joined">{@render title(1, scene.done)}</g>
          </g>
          <g class="host-screen" transform="translate(351 65)" clip-path="url(#window)">
            <g class="lobby">
              <rect width="580" height="411" fill="url(#lobby-bg)" />
              <use href="#brand" x="21" y="17" />
              <circle cx="44" cy="25" r="3.3" fill="#40bc63" />
              <text x="53" y="28" data-width="51">{scene.status_hosting}</text>
              <g font-size="8">
                <rect x="109" y="17" width="80" height="17" rx="5" fill="#1c222b" />
                <text x="149" y="28" text-anchor="middle" data-width="73">☷  {scene.action_lobby_config}</text>
                <rect x="193" y="17" width="53" height="17" rx="5" class="blue" />
                <path d="M200 28q0-4 3-4t3 4m-1-6a2 2 0 1 1-4 0 2 2 0 1 1 4 0m3 1v4m-2-2h4" fill="none" stroke="white" stroke-width=".7" />
                <text x="213" y="28" data-width="30">{scene.action_friends}</text>
                <rect x="250" y="17" width="51" height="17" rx="5" fill="#df5252" />
                <text x="275" y="28" text-anchor="middle" data-width="45">↪  {scene.action_leave}</text>
                <rect x="381" y="28" width="86" height="19" rx="5" fill="#e76388" />
                <text x="424" y="41" text-anchor="middle" data-width="80">♡ {scene.action_support}</text>
                <path d="M483 29q2-1 2-4a3 3 0 0 1 6 0q0 3 2 4zM487 31h2" fill="none" stroke="white" stroke-width=".8" />
                <text x="516" y="30">?</text>
                <text x="543" y="30">⚙</text>
              </g>
              <g transform="translate(22 42)" font-size="9" font-family="monospace">
                <text y="12" class="mask">••••••••</text>
                <text y="12" class="reveal">UPUPDOWN</text>
                <rect x="48" width="16" height="16" rx="5" fill="#384660" />
                <rect x="68" width="16" height="16" rx="5" fill="#384660" />
                <rect x="68" width="16" height="16" rx="5" class="blue highlight" />
                <g stroke="#ecf1fa" stroke-width=".85" fill="none">
                  <path d="M51 8q5-7 10 0-5 7-10 0M58 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0" />
                  <path class="reveal" d="M51 3l10 10" />
                  <path class="copy" d="M74 6h6v6h-6zM72 10V4h6" />
                  <path class="copied" d="M72 8l3 3 5-6" />
                </g>
              </g>
              <g fill="#16191def">
                <rect x="9" y="74" width="260" height="250" rx="10" />
                <rect x="283" y="74" width="288" height="250" rx="10" />
                <rect x="9" y="344" width="562" height="58" rx="10" />
              </g>
              <text x="17" y="92">{scene.members_title} (<tspan class="count">1</tspan><tspan dx="-5.6" class="joined">2</tspan> / 8)</text>
              <use href="#avatar" x="28" y="106" />
              <text x="54" y="117" fill="#93b9ff">{scene.player} 1</text>
              <path d="M246 111l3 2 1-3 2 3 2-2-1 5h-6z" stroke="#ecac47" fill="none" />
              <text x="292" y="92" data-width="220">{scene.chat_title}</text>
              <g class="joined">
                <use href="#avatar" x="28" y="141" />
                <text x="54" y="152">{scene.player} 2</text>
                <text x="200" y="152" fill="#40bc63" data-width="58">{scene.latency}</text>
                {#each scene.lines as line, i}
                  <g transform="translate(296 {104 + i * 29})">
                    <use href="#avatar" />
                    <text x="25" y="5" fill="#93b9ff">{scene.player} {1 + i % 2}</text>
                    <text x="25" y="17">{line}</text>
                  </g>
                {/each}
              </g>
              <rect x="292" y="299" width="222" height="16" rx="5" class="input" />
              <text x="296" y="310" fill="#9299a6" data-width="202">{scene.chat_input}</text>
              <rect x="519" y="299" width="44" height="16" rx="5" class="blue" />
              <text x="541" y="310" text-anchor="middle" data-width="39">{scene.action_send}</text>
              <text x="17" y="360" data-width="220">{scene.ports_sharing}</text>
              <text x="22" y="380">TCP <tspan fill="#93b9ff">25565</tspan></text>
              <text x="22" y="391" font-size="8">127.0.0.1</text>
            </g>
          </g>
        </g>

        <g class="guest">
          <g class="guest-title" transform="translate(630 120)">
            <g class="joining">{@render title(2, scene.paste)}</g>
            <g class="offer">{@render title(2, scene.approve)}</g>
            <g class="address">{@render title(2, scene.connect)}</g>
          </g>
          <g class="guest-screen joining" transform="translate(29 65)" clip-path="url(#window)" font-size="13">
            <rect width="580" height="411" fill="#090a0d" />
            <g opacity=".36">
              <rect x="4" y="31" width="572" height="331" rx="16" fill="#15171b" />
              <text x="25" y="66" data-width="520">{scene.card_welcome}</text>
              <text x="25" y="95" fill="#b3bac4" data-width="520">{scene.welcome_intro}</text>
              <rect x="25" y="111" width="528" height="60" rx="8" class="blue" />
              <text x="40" y="141" font-size="22">+</text>
              <rect x="25" y="181" width="528" height="60" rx="8" fill="#202327" />
              <text x="40" y="211" font-size="20">↪</text>
              <text x="290" y="331" text-anchor="middle" data-width="512">{scene.home_recent_empty}</text>
            </g>
            <rect x="58" y="102" width="464" height="207" rx="14" fill="#191d22" />
            <text x="74" y="136" font-size="14" data-width="390">{scene.card_join}</text>
            <text x="486" y="136">×</text>
            <rect x="79" y="162" width="293" height="25" rx="7" class="input field" />
            <text x="84" y="179" fill="#8b93a1" class="placeholder" data-width="280">{scene.join_code}</text>
            <text x="84" y="179" class="pasted">UPUPDOWN</text>
            <rect x="380" y="162" width="87" height="25" rx="7" class="blue join" />
            <text x="423" y="179" text-anchor="middle" data-width="78">{scene.action_join}</text>
            <text x="477" y="179">?</text>
            <rect x="79" y="199" width="99" height="24" rx="8" class="blue" />
            <text x="128" y="215" text-anchor="middle" data-width="87">{scene.action_friends}</text>
            <rect x="185" y="199" width="168" height="24" rx="8" fill="#272b31" />
            <text x="269" y="215" text-anchor="middle" data-width="154">{scene.join_tab_browser}</text>
            <text x="79" y="247" fill="#bac1ce">{scene.action_friends}</text>
            <use href="#avatar" transform="translate(107 261) scale(1.55)" />
            <text x="141" y="271">{scene.player} 1</text>
            <text x="141" y="285" font-size="11" fill="#40bc63" data-width="239">{scene.discord_hosting}</text>
            <rect x="390" y="261" width="100" height="24" rx="8" class="blue" />
            <text x="440" y="277" text-anchor="middle" data-width="90">↪  {scene.action_join}</text>
          </g>
          <g class="guest-screen" transform="translate(29 65)" font-size="15">
            <g class="offer">
              <rect y="119" width="580" height="173" rx="8" fill="#16181c" />
              <rect x="8" y="126" width="167" height="32" rx="9" class="blue approve" />
              <text x="91" y="147" text-anchor="middle" data-width="151">✓ {scene.action_approve_all}</text>
              <rect x="183" y="126" width="202" height="32" rx="9" fill="#25292d" />
              <text x="284" y="147" text-anchor="middle" data-width="186">{scene.action_broadcast_all}</text>
              <rect x="393" y="126" width="179" height="32" rx="9" fill="#25292d" />
              <text x="482" y="147" text-anchor="middle" data-width="163">{scene.action_session_approvals}</text>
            </g>
            <g class="address">
              <rect y="96" width="580" height="219" rx="8" fill="#16181c" />
            </g>
            <g class="port">
              <rect width="300" height="120" rx="10" fill="#202327" />
              <text x="12" y="23"><tspan font-weight="700">TCP</tspan> 25565</text>
              <text x="12" y="42" font-size="13" fill="#b3bac4">Minecraft</text>
              <g class="address">
                <text x="12" y="68" fill="#40bc63" font-family="monospace">127.0.0.1:25565</text>
                <rect x="161" y="47" width="30" height="30" rx="7" fill="#303338" />
                <g fill="none" stroke="#e7e9ec" stroke-width="1.5">
                  <path class="duplicate" d="M173 58h10v11h-10zM170 66V55h10" />
                  <path class="confirmed" d="M169 62l5 5 9-10" />
                </g>
              </g>
              <rect x="12" y="83" width="129" height="29" rx="8" fill="#2c3034" />
              <text x="76" y="103" text-anchor="middle" data-width="115">{scene.action_remap}</text>
              <rect x="149" y="83" width="139" height="29" rx="8" fill="#2c3034" />
              <text class="offer" x="218" y="103" text-anchor="middle" data-width="125" fill="#40bc63">✓ {scene.action_approve}</text>
              <text class="address" x="218" y="103" text-anchor="middle" data-width="125" fill="#ff6868">× {scene.action_revoke}</text>
            </g>
          </g>
        </g>
        <g class="signature" transform="translate(28 500)">
          <use href="#brand" transform="scale(1.65)" />
          <text x="33" y="15" font-size="14" font-weight="600">Porthole</text>
        </g>
        <g class="pointer">
          <circle class="click" r="15" fill="none" stroke="#a2c6ff" stroke-width="2" />
          <path d="M0 0v15l4-4 3 6 3-1-3-6h6z" fill="white" stroke="#0a1018" />
        </g>
      </svg>
      <button onclick={() => paused = !paused} aria-label={t.how.motion} aria-pressed={!paused}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path fill="currentColor" d={paused ? 'm4 2 10 6-10 6z' : 'M4 3h3v10H4zm5 0h3v10H9z'} />
        </svg>
      </button>
    </figure>
    <p class="still">{scene.approve}. {scene.connect}.</p>
  </div>
</section>

<style>
  .demo { text-align: center; padding-bottom: 0; }
  .lead { margin-inline: auto; }
  figure {
    position: relative;
    margin: var(--space-4) auto 0;
    max-width: 920px;
    isolation: isolate;
    background: radial-gradient(ellipse, #293956, transparent 72%);
  }
  figure::before {
    content: '';
    position: absolute;
    inset: -10% 0;
    z-index: -1;
    background: url('/media/stars-main.webp') center / cover;
    mix-blend-mode: screen;
    mask-image: radial-gradient(ellipse, black 44%, transparent 72%);
    opacity: .7;
  }
  figure > svg { width: 100%; fill: #f0f3f7; font-size: 10px; text-align: start; }
  @media (max-width: 640px) {
    .host-title, .guest-title { transform: translate(30px, 8px); }
    .host-screen, .guest-screen { transform: translate(30px, 164px); }
    .signature { transform: translate(30px, 593px); }
    .pointer { translate: 0 99px; }
  }
  .caption {
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: center;
    gap: 14px;
    color: var(--text);
  }
  .badge {
    display: flex;
    align-items: center;
    gap: 6px;
    border-radius: 20px;
    border: 1px solid #ffffff40;
    padding: 2px 10px;
    background: #10161e;
    font: 600 12px/1.5 var(--font-sans);
  }
  .badge::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: #97bfe7;
  }
  .guest-badge::before { background: #83d3ba; }
  strong { font-size: 30px; line-height: 1.16; text-wrap: balance; overflow-wrap: anywhere; }
  strong::after {
    content: '';
    display: block;
    width: 57px;
    height: 3px;
    margin-top: 16px;
    background: var(--accent);
  }
  .hint { color: var(--muted); font-size: 16px; line-height: 1.3; }
  @media (max-width: 640px) {
    .caption { gap: 6px; }
    .badge { font-size: 17px; }
    strong { font-size: 27px; }
    strong::after { margin-top: 6px; }
    .hint { font-size: 19px; }
  }
  .blue { fill: var(--accent); }
  .input { fill: #11161c; stroke: #343e4c; }
  button {
    position: absolute;
    bottom: 1%;
    right: 1%;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 0;
    background: transparent;
    color: var(--muted);
    cursor: pointer;
  }
  button:hover { background: var(--panel); color: white; }

  .still { display: none; }
  .guest, .instructions, .mask, .highlight, .copied, .count, .pointer, .placeholder { opacity: 0; }
  @media (prefers-reduced-motion: reduce) {
    button { display: none; }
    .still { display: block; color: var(--muted); }
  }
  @media (prefers-reduced-motion: no-preference) {
    /* All scenes share one clock so pausing also freezes the pointer. */
    figure { --loop: 21s ease-in-out infinite; }
    .host { animation: host var(--loop); }
    .lobby { animation: zoom var(--loop); }
    .guest { animation: guest var(--loop); }
    .pointer { animation: point var(--loop); }
    .click { animation: click var(--loop); }
    .instructions, .count { animation: alone var(--loop); }
    .joined { animation: together var(--loop); }
    .mask { animation: mask var(--loop); }
    .reveal { animation: reveal var(--loop); }
    .copy { animation: copy var(--loop); }
    .highlight { animation: highlight var(--loop); }
    .copied { animation: copied var(--loop); }
    .field { animation: focus var(--loop); }
    .placeholder { animation: empty var(--loop); }
    .pasted { animation: paste var(--loop); }
    .joining { animation: joining var(--loop); }
    .offer { animation: offer var(--loop); }
    .approve { animation: approve var(--loop); }
    .port { animation: port var(--loop); }
    .address { animation: address var(--loop); }
    .duplicate { animation: duplicate var(--loop); }
    .confirmed { animation: confirmed var(--loop); }
    .join { animation: join var(--loop); }
    @media (max-width: 640px) {
      .pointer { animation-name: point-mobile; }
    }
    .paused * { animation-play-state: paused; }
  }

  @keyframes host {
    0%, 27%, 90%, 100% { transform: none; }
    32%, 82% { transform: translateX(-960px); }
  }
  @keyframes guest {
    0%, 27%, 90%, 100% { opacity: 1; transform: translateX(960px); }
    32%, 82% { opacity: 1; transform: none; }
  }
  @keyframes zoom {
    0%, 32%, 100% { transform: scale(1.88); }
    33%, 96% { transform: none; }
  }
  @keyframes alone { 0%, 32%, 100% { opacity: 1; } 33%, 96% { opacity: 0; } }
  @keyframes together { 0%, 32%, 100% { opacity: 0; } 33%, 96% { opacity: 1; } }
  @keyframes mask { 0%, 6%, 100% { opacity: 1; } 7%, 97% { opacity: 0; } }
  @keyframes reveal { 0%, 6%, 100% { opacity: 0; } 7%, 97% { opacity: 1; } }
  @keyframes copy { 0%, 18%, 34%, 100% { opacity: 1; } 19%, 33% { opacity: 0; } }
  @keyframes highlight { 0%, 18%, 100% { opacity: 1; } 19%, 97% { opacity: 0; } }
  @keyframes copied { 0%, 18%, 34%, 100% { opacity: 0; } 19%, 33% { opacity: 1; } }
  @keyframes focus { 0%, 36%, 50%, 100% { stroke: #343e4c; } 37%, 49% { stroke: var(--accent); } }
  @keyframes empty { 0%, 40%, 100% { opacity: 1; } 41%, 90% { opacity: 0; } }
  @keyframes paste { 0%, 40%, 100% { opacity: 0; } 41%, 90% { opacity: 1; } }
  @keyframes join { 0%, 48%, 51%, 100% { fill: var(--accent); } 50% { fill: #3062bb; } }
  @keyframes point {
    0%, 100% { opacity: 0; transform: translate(568px, 209px); }
    2% { opacity: 1; }
    6%, 9% { transform: translate(498px, 160px); }
    16%, 20% { transform: translate(535px, 160px); }
    27% { transform: translate(575px, 184px); }
    37%, 42% { transform: translate(258px, 239px); }
    48%, 51% { transform: translate(452px, 239px); }
    62%, 67% { transform: translate(120px, 207px); }
    75%, 82% { transform: translate(318px, 274px); }
    91%, 95% { opacity: 1; transform: translate(666px, 375px); }
    97% { opacity: 0; transform: translate(666px, 375px); }
  }
  @keyframes point-mobile {
    0%, 100% { opacity: 0; transform: translate(247px, 209px); }
    2% { opacity: 1; }
    6%, 9% { transform: translate(177px, 160px); }
    16%, 20% { transform: translate(214px, 160px); }
    27% { transform: translate(254px, 184px); }
    37%, 42% { transform: translate(259px, 239px); }
    48%, 51% { transform: translate(453px, 239px); }
    62%, 67% { transform: translate(121px, 207px); }
    75%, 82% { transform: translate(319px, 274px); }
    91%, 95% { opacity: 1; transform: translate(345px, 375px); }
    97% { opacity: 0; transform: translate(345px, 375px); }
  }
  @keyframes joining { 0%, 51%, 100% { opacity: 1; } 53%, 92% { opacity: 0; } }
  @keyframes offer { 0%, 52%, 67%, 100% { opacity: 0; } 54%, 65% { opacity: 1; } }
  @keyframes approve { 0%, 63%, 66%, 100% { fill: var(--accent); } 64% { fill: #3062bb; } }
  @keyframes port {
    0%, 52%, 100% { opacity: 0; transform: translate(8px, 165px); }
    54%, 65% { opacity: 1; transform: translate(8px, 165px); }
    69%, 90% { opacity: 1; transform: translate(12px, 111px) scale(1.575); }
    91% { opacity: 0; }
  }
  @keyframes address { 0%, 65%, 91%, 100% { opacity: 0; } 68%, 90% { opacity: 1; } }
  @keyframes duplicate { 0%, 76%, 100% { opacity: 1; } 77%, 91% { opacity: 0; } }
  @keyframes confirmed { 0%, 76%, 100% { opacity: 0; } 77%, 91% { opacity: 1; } }
  @keyframes click {
    0%, 6%, 18%, 36%, 48%, 63%, 76% { opacity: 0; transform: scale(.2); }
    7%, 19%, 37%, 49%, 64%, 77% { opacity: .8; }
    9%, 21%, 39%, 51%, 66%, 79%, 100% { opacity: 0; transform: scale(1); }
  }
</style>

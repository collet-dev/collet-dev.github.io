/* Collet Website Controller
 * Powers Light/Dark page theme, live 5-palette Sanzo Wada CellGrid switching,
 * instrument & look-plate navigation, optional 1x1 cell grid overlay, and clipboard buttons.
 */

(function () {
  'use strict';

  const THEME_KEY = 'collet-theme';
  const PALETTE_KEY = 'collet-plate-palette';

  /* --- Page Light / Dark Theme --- */
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function syncThemeButton() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const isDark = currentTheme() === 'dark';
    btn.textContent = isDark ? 'Light' : 'Dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light paper theme' : 'Switch to dark charcoal theme');
  }

  function togglePageTheme() {
    const next = currentTheme() === 'dark' ? 'light' : 'dark';
    if (next === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (_) {
      /* ignore storage restrictions */
    }
    syncThemeButton();
  }

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', togglePageTheme);
    syncThemeButton();
  }

  /* --- Clipboard Copy Buttons --- */
  function fallbackCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } finally {
      document.body.removeChild(ta);
    }
  }

  for (const btn of document.querySelectorAll('[data-copy-target]')) {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-copy-target');
      const src = targetId ? document.getElementById(targetId) : null;
      if (!src) return;
      const text = src.textContent || '';
      const done = () => {
        const orig = btn.getAttribute('data-copy-label') || 'Copy';
        btn.textContent = 'Copied';
        btn.classList.add('copied');
        window.setTimeout(() => {
          btn.textContent = orig;
          btn.classList.remove('copied');
        }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(() => {
          fallbackCopy(text);
          done();
        });
      } else {
        fallbackCopy(text);
        done();
      }
    });
  }

  /* --- True CellGrid Interactive Showcase --- */
  const viewportEl = document.getElementById('plate-viewport');
  if (!viewportEl || !window.COLLET_PALETTES || !window.COLLET_PLATES) {
    return;
  }

  const G = window.COLLET_PLATES.gauge;
  const S = window.COLLET_PLATES.seam;
  const R = window.COLLET_PLATES.stride;
  const L = window.COLLET_PLATES.reel;

  const INSTRUMENTS = {
    gauge: {
      name: 'gauge',
      plates: [
        {
          id: 'g1-broadsheet',
          label: 'G1 Broadsheet',
          title: 'G1 Broadsheet Instrument',
          caption: 'Two-folio CPU/memory horizon with stacked usr/sys/io bars, an 8-core equalizer, Podman grove tags, and whole-chord keycaps.',
          draw: () => G.drawGaugeG1('default'),
        },
        {
          id: 'g1-wide-32c',
          label: 'G1 32-Core Wide',
          title: 'G1 32-Core Three-Folio Broadsheet',
          caption: 'At ≥ 156 columns, Broadsheet breathes into three balanced folios (Compute · Memory & Swap · Groves/Disk/PSI) with a native 4×8 32-core equalizer.',
          draw: () => G.drawGaugeG1Wide32(),
        },
        {
          id: 'g2-dossier',
          label: 'G2 Split Dossier',
          title: 'G2 Split Atelier & Process Dossier',
          caption: 'F5 process genealogy tree paired with a live docked Dossier showing 60s CPU history, cgroup v2 path, PSS/RSS/Swap, and open FDs.',
          draw: () => G.drawGaugeG2('default'),
        },
        {
          id: 'g3a-groves',
          label: 'G3a Groves',
          title: 'G3a Grove Observatory (F)',
          caption: 'Collapsible Podman grove folios with live memory and core budget bars rolled up directly from cgroups v2.',
          draw: () => G.drawGaugeG3Groves(),
        },
        {
          id: 'g3b-ports',
          label: 'G3b F6 Ports',
          title: 'G3b Listening Ports (F6)',
          caption: 'Every listening TCP/UDP socket mapped straight to its owning grove and PID, highlighting wildcard 0.0.0.0 binds.',
          draw: () => G.drawGaugeG3Ports(),
        },
        {
          id: 'g3c-summary',
          label: 'G3c --summary',
          title: 'G3c One-Shot --summary',
          caption: 'Six-line scrollback-native readout for quick checks over SSH, WSL2, or inside scripts—no alt-screen flash.',
          draw: () => G.drawGaugeG3Summary(),
        },
        {
          id: 'g1-signal',
          label: 'G1 Signal Bar',
          title: 'G1 Safe pidfd Signal Bar (x)',
          caption: 'Three-step signal confirmation anchored to (pid, start_ticks) via Linux pidfd so recycled PIDs can never be hit by mistake.',
          draw: () => G.drawGaugeG1('signal'),
        },
      ],
      details: [
        {
          title: 'Native /proc, cgroups v2 & PSI',
          body: 'Reads Linux telemetry directly without polling wrappers. Groups Podman groves, services, and host tasks cleanly under one roof.',
        },
        {
          title: 'Race-free pidfd & F6 Ports',
          body: 'Trace listening ports to their owning grove, signal processes safely, and copy a PID (y) or its full command (Y) without parsing ss or ps.',
        },
        {
          title: 'TTY + --summary + --json',
          body: 'Use the full TUI interactively, print a 6-line summary in scrollback, or pipe schema-locked --json / --jsonl into jq or seam.',
        },
      ],
    },
    seam: {
      name: 'seam',
      plates: [
        {
          id: 's1-split',
          label: 'S1 Folio Split',
          title: 'S1 Wada Folio Split Diff',
          caption: 'Directory-grouped file rail alongside balanced split Histogram/Myers diffs with calm washes and surgical intraline highlights.',
          draw: () => S.drawSeamS1('default'),
        },
        {
          id: 's2-pick-hunk',
          label: 'S2 Pick-Hunk',
          title: 'S2 Unified & --pick-hunk Review',
          caption: 'Stage or skip individual hunks with Space (● staged / ○ skipped) and emit a clean unified patch straight to git apply --cached.',
          draw: () => S.drawSeamS2('default'),
        },
        {
          id: 's2-search',
          label: 'S2 Search Hits',
          title: 'S2 Live Incremental Search (/frac)',
          caption: 'Instant regex/literal search across virtualized diff viewports with distinct active-cursor flash and passive match washes.',
          draw: () => S.drawSeamS2('search'),
        },
        {
          id: 's3a-hex',
          label: 'S3a Hex',
          title: 'S3a Binary Hex Inspector (--hex)',
          caption: 'Silences 0x00 runs, collapses contiguous zero spans, and docks a live u8/u16le/u32le byte decoder at the cursor.',
          draw: () => S.drawSeamS3Hex(),
        },
        {
          id: 's3b-json',
          label: 'S3b JSON Tree',
          title: 'S3b Streaming JSONL Tree (gauge --jsonl | seam)',
          caption: 'Foldable tree viewer for structured JSON and JSONL streams with live JSONPath breadcrumbs and IEC byte-size hints.',
          draw: () => S.drawSeamS3Json(),
        },
        {
          id: 's3c-inline',
          label: 'S3c Inline Auto-Table',
          title: 'S3c Inline Auto-Table (--inline)',
          caption: 'Turns hyperfine benchmarks and DuckDB JSON into crisp scrollback-native tables with relative fractional bars.',
          draw: () => S.drawSeamS3Table(),
        },
        {
          id: 's4-cursor',
          label: 'S4 Vim Cursor',
          title: 'S4 Read-Only Cursor & Visual Selection (v)',
          caption: 'A real cursor with Vim motions, counts, and text objects in every view: v or V to select, yiw or yi" to copy, gf to open $EDITOR at path:line:col.',
          draw: () => S.drawSeamS1('visual'),
        },
      ],
      details: [
        {
          title: 'Sub-10 ms Pure Rust Diffing',
          body: 'Zero TypeScript or Zig runtime overhead. Opens git diffs, files, and Bash <(...) process substitutions instantaneously.',
        },
        {
          title: 'One Universal Inspection Sink',
          body: 'Pipe git diff, source files, binary blobs (--hex), JSONL logs, or hyperfine/duckdb tables straight into seam.',
        },
        {
          title: 'Vim Motions, Read-Only',
          body: 'Move with w, f, % and counts, copy text objects over OSC 52, click to place the cursor, stage hunks with --pick-hunk, or press gf to open your editor right there.',
        },
      ],
    },
    stride: {
      name: 'stride',
      plates: [
        {
          id: 'r1a-tab',
          label: 'R1a Kiln Stamp + Tab Popup',
          title: 'R1a Wada Kiln Stamp + Inline Tab Popup',
          caption: 'Copper hanko prompt stamp, 3-tone repo path, gripsack & grove chips, faint ghost suffix, and a scrollback-preserving Tab completion card.',
          draw: () => R.drawStrideR1InsertTab(),
        },
        {
          id: 'r1b-vi-normal',
          label: 'R1b Vi Normal Multiline',
          title: 'R1b Modal Vi Normal & 2D Multiline Editing',
          caption: 'Edit multiline commands freely across a quiet ┆ gutter with real Vi motions, block cursor, and zero Bash PS2 > lock-in.',
          draw: () => R.drawStrideR1Normal2D(),
        },
        {
          id: 'r1c-visual',
          label: 'R1c Visual + 48c',
          title: 'R1c Vi Visual Selection, Cinnabar 127 & 48-Col Fit',
          caption: 'Non-zero exit flips the kiln stamp to cinnabar and survives narrow 48-column splits while keeping cursor width exact.',
          draw: () => R.drawStrideR1VisualErr(),
        },
        {
          id: 'r1d-drawer',
          label: 'R1d Ctrl-R Drawer',
          title: 'R1d Inline Fuzzy History Drawer (Ctrl-R)',
          caption: 'Local SQLite WAL fuzzy search with cwd/exit-0 scope pills, secret redaction, and sub-4 ms ranking—no cloud daemon.',
          draw: () => R.drawStrideR1Drawer(),
        },
        {
          id: 'r2-hairline',
          label: 'R2 Minimal Hairline',
          title: 'R2 Minimal Hairline Style (STRIDE_STYLE=hairline)',
          caption: 'Prefer whisper restraint over a solid stamp? One environment toggle switches every turn to a calm full-width hairline rule.',
          draw: () => R.drawStrideR2Minimal(),
        },
      ],
      details: [
        {
          title: 'Sub-2 ms Prompt, Zero Keystroke Forks',
          body: 'Direct .git HEAD/index reads plus the libstride.so Bash 5.x builtin deliver instant ghost-text completions even on WSL2.',
        },
        {
          title: 'Local SQLite WAL & stride pick',
          body: 'Crash-safe history with automatic secret redaction, frecency z jumps, and an inline fuzzy picker (fd | stride pick) on /dev/tty.',
        },
        {
          title: 'Theme Bridge for Your Whole Shell',
          body: 'Run stride theme env once at shell startup to harmonize Collet, strop, rg, eza, bat, jq, and terminal ANSI slots at 0 ms cost.',
        },
      ],
    },
    reel: {
      name: 'reel',
      plates: [
        {
          id: 'l1-diff-runs',
          label: 'L1 Zero-Re-Run Diff',
          title: 'L1 Zero-Re-Run Diff — seam <(reel out -2) <(reel out -1)',
          caption: 'Diff your last two cargo test runs directly from the bounded tmpfs transcript ring without re-executing the suite—zero tmux scraping.',
          draw: () => L.drawReelL1DiffRuns(),
        },
        {
          id: 'l2-locs-pick',
          label: 'L2 Last Output → Locations',
          title: 'L2 Last Output → Locations → $EDITOR — reel locs | stride pick',
          caption: 'Project compiler and Lean 4 diagnostics from the previous command straight into stride pick (collet.loc.v1) and jump into $EDITOR with zero retyping.',
          draw: () => L.drawReelL2LocsPick(),
        },
        {
          id: 'l3-ring-browse',
          label: 'L3 Session Transcript Ring',
          title: 'L3 Session Transcript Ring — reel list --jsonl | stride pick | seam',
          caption: 'Browse every non-alt-screen command block in the 0700 tmpfs ring, inspect [alt] exclusions, and pipe any past output straight into seam.',
          draw: () => L.drawReelL3RingBrowse(),
        },
      ],
      details: [
        {
          title: 'Zero-Emulation OSC 133 Relay (v0.5.0)',
          body: 'Sits Above your shell as a byte-transparent PTY relay—no virtual screen buffer, no tmux requirement, and zero TUI of its own.',
        },
        {
          title: 'Bounded 0700 tmpfs Ring + AltScreen Skip',
          body: 'Captures raw SGR command blocks strictly inside a per-session 0700 tmpfs ring with FIFO eviction, automatically skipping alt-screen TUIs like gauge and seam.',
        },
        {
          title: 'Pure Unix Pipes into seam, stride & $EDITOR',
          body: 'Diff runs with seam <(reel out -2) <(reel out -1), extract locations via reel locs | stride pick, or replay any block into seam with 0 re-runs.',
        },
      ],
    },
  };

  let activeInst = 'gauge';
  const activePlateByInst = {
    gauge: 'g1-broadsheet',
    seam: 's1-split',
    stride: 'r1a-tab',
    reel: 'l1-diff-runs',
  };
  let activePaletteId = 'strop-copper';
  let showGrid = false;

  try {
    const savedPal = localStorage.getItem(PALETTE_KEY);
    if (savedPal && window.COLLET_PALETTES[savedPal]) {
      activePaletteId = savedPal;
    }
  } catch (_) {
    /* ignore */
  }

  const pillsEl = document.getElementById('plate-pills');
  const dimsEl = document.getElementById('plate-dims');
  const titleEl = document.getElementById('plate-title');
  const captionEl = document.getElementById('plate-caption');
  const wadaRefEl = document.getElementById('plate-wada-ref');
  const detailsEl = document.getElementById('inst-details');
  const gridBtn = document.getElementById('grid-toggle-btn');

  function renderDetails(inst) {
    if (!detailsEl) return;
    detailsEl.replaceChildren();
    for (const d of inst.details) {
      const card = document.createElement('article');
      card.className = 'detail-card';
      const h3 = document.createElement('h3');
      h3.textContent = d.title;
      const p = document.createElement('p');
      p.textContent = d.body;
      card.append(h3, p);
      detailsEl.append(card);
    }
  }

  function renderPlatePills(inst, activePlateId) {
    if (!pillsEl) return;
    pillsEl.replaceChildren();
    for (const plate of inst.plates) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'plate-pill';
      btn.textContent = plate.label;
      btn.setAttribute('aria-pressed', String(plate.id === activePlateId));
      btn.addEventListener('click', () => {
        activePlateByInst[activeInst] = plate.id;
        renderShowcase();
      });
      pillsEl.append(btn);
    }
  }

  function renderShowcase() {
    const inst = INSTRUMENTS[activeInst];
    const plateId = activePlateByInst[activeInst];
    const plate = inst.plates.find(p => p.id === plateId) || inst.plates[0];
    const palette = window.COLLET_PALETTES[activePaletteId] || window.COLLET_PALETTES['strop-copper'];

    for (const tab of document.querySelectorAll('[data-inst-tab]')) {
      const isSelected = tab.getAttribute('data-inst-tab') === activeInst;
      tab.setAttribute('aria-selected', String(isSelected));
    }

    for (const pbtn of document.querySelectorAll('[data-plate-palette]')) {
      const isSelected = pbtn.getAttribute('data-plate-palette') === palette.id;
      pbtn.setAttribute('aria-pressed', String(isSelected));
    }

    if (gridBtn) {
      gridBtn.setAttribute('aria-pressed', String(showGrid));
    }

    renderPlatePills(inst, plate.id);
    renderDetails(inst);

    const grid = plate.draw();
    const svg = grid.toSvg(palette, {
      showGrid,
      label: `${inst.name}: ${plate.title} (${palette.name})`,
    });
    viewportEl.replaceChildren(svg);

    if (dimsEl) dimsEl.textContent = `${grid.cols} × ${grid.rows} cells · ${palette.name}`;
    if (titleEl) titleEl.textContent = plate.title;
    if (captionEl) captionEl.textContent = plate.caption;
    if (wadaRefEl) wadaRefEl.textContent = palette.wadaRef;
  }

  for (const tab of document.querySelectorAll('[data-inst-tab]')) {
    tab.addEventListener('click', () => {
      const next = tab.getAttribute('data-inst-tab');
      if (next && INSTRUMENTS[next]) {
        activeInst = next;
        renderShowcase();
      }
    });
  }

  for (const pbtn of document.querySelectorAll('[data-plate-palette]')) {
    pbtn.addEventListener('click', () => {
      const next = pbtn.getAttribute('data-plate-palette');
      if (next && window.COLLET_PALETTES[next]) {
        activePaletteId = next;
        try {
          localStorage.setItem(PALETTE_KEY, next);
        } catch (_) {
          /* ignore */
        }
        renderShowcase();
      }
    });
  }

  if (gridBtn) {
    gridBtn.addEventListener('click', () => {
      showGrid = !showGrid;
      renderShowcase();
    });
  }

  document.addEventListener('keydown', ev => {
    if (ev.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(ev.target.tagName)) return;
    if (ev.metaKey || ev.ctrlKey || ev.altKey) return;
    if (ev.key === '1') {
      activeInst = 'gauge';
      renderShowcase();
    } else if (ev.key === '2') {
      activeInst = 'seam';
      renderShowcase();
    } else if (ev.key === '3') {
      activeInst = 'stride';
      renderShowcase();
    } else if (ev.key === '4') {
      activeInst = 'reel';
      renderShowcase();
    } else if (ev.key === 'g') {
      showGrid = !showGrid;
      renderShowcase();
    }
  });

  renderShowcase();
})();

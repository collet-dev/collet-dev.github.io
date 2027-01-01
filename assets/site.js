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
      // Copy what you type, not what it prints.
      const typed = src.cloneNode(true);
      for (const out of typed.querySelectorAll('.c-out')) out.remove();
      const text = typed.textContent.trimEnd();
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
          label: 'Overview',
          title: 'Overview',
          caption: 'One column per core, under CPU and memory totals. Cores and processes at 80% or more change color, and each process shows the container it belongs to.',
          draw: () => G.drawGaugeOverview(),
        },
        {
          id: 'g1-wide-32c',
          label: '32 cores, wide',
          title: '32 cores on a wide window',
          caption: 'Every core keeps its own column and number. The header opens into three panels: compute, memory and swap, then containers, disk and pressure.',
          draw: () => G.drawGaugeWide(),
        },
        {
          id: 'g2-dossier',
          label: 'Tree and detail',
          title: 'Process tree with a detail panel',
          caption: 'The process tree beside one process in full: a minute of CPU history, its cgroup, its memory and its open files.',
          draw: () => G.drawGaugeTree(),
        },
        {
          id: 'g3a-groves',
          label: 'Containers',
          title: 'Containers',
          caption: 'Processes grouped by Podman container, with their combined CPU and with memory measured against each container’s limit.',
          draw: () => G.drawGaugeContainers(),
        },
        {
          id: 'g3b-ports',
          label: 'Ports',
          title: 'Listening ports',
          caption: 'Every listening socket with the process and container that own it. Sockets open to the whole network stand out.',
          draw: () => G.drawGaugePorts(),
        },
        {
          id: 'g3c-summary',
          label: '--summary',
          title: 'gauge --summary',
          caption: 'Six lines printed into the scrollback, for a quick check over SSH or inside a script.',
          draw: () => G.drawGaugeSummary(),
        },
        {
          id: 'g1-signal',
          label: 'Send a signal',
          title: 'Sending a signal',
          caption: 'Asks before it sends, and identifies the process by its start time, so a recycled PID can never be hit by mistake.',
          draw: () => G.drawGaugeSignal(),
        },
      ],
      details: [
        {
          title: 'Reads Linux directly',
          body: 'Processes, cgroups v2, memory pressure and Podman containers, straight from the kernel.',
        },
        {
          title: 'From port to process',
          body: 'See what holds a port, then signal it or copy its PID without parsing ss or ps.',
        },
        {
          title: 'Screen, summary or JSON',
          body: 'The same data as a full screen, six printed lines, or --json for scripts.',
        },
      ],
    },
    seam: {
      name: 'seam',
      plates: [
        {
          id: 's1-split',
          label: 'Split diff',
          title: 'Split diff',
          caption: 'Changed files on the left, old and new side by side, with the exact words that changed marked.',
          draw: () => S.drawSeamS1('default'),
        },
        {
          id: 's2-pick-hunk',
          label: 'Pick hunks',
          title: 'Picking hunks',
          caption: 'Mark hunks with Space. seam prints them as a patch for git apply --cached and does not touch the repository itself.',
          draw: () => S.drawSeamS2('default'),
        },
        {
          id: 's2-search',
          label: 'Search',
          title: 'Search',
          caption: 'Matches are highlighted as you type, and the current one is marked differently from the rest.',
          draw: () => S.drawSeamS2('search'),
        },
        {
          id: 's3a-hex',
          label: 'Hex',
          title: 'seam --hex',
          caption: 'Zero bytes fade out, long runs of them collapse, and the bytes under the cursor are decoded as numbers.',
          draw: () => S.drawSeamS3Hex(),
        },
        {
          id: 's3b-json',
          label: 'JSON tree',
          title: 'JSON tree',
          caption: 'Structured output, such as gauge --jsonl, as a tree that folds and shows the path to where you are.',
          draw: () => S.drawSeamS3Json(),
        },
        {
          id: 's3c-inline',
          label: 'Inline table',
          title: 'seam --inline',
          caption: 'Benchmark and query results printed as a table into the scrollback. Shown here with hyperfine 1.x and DuckDB.',
          draw: () => S.drawSeamS3Table(),
        },
        {
          id: 's4-cursor',
          label: 'Cursor',
          title: 'Read-only cursor',
          caption: 'Vim motions, counts and text objects in every view. Select with v, copy with y, press gf to open your editor there.',
          draw: () => S.drawSeamS1('visual'),
        },
      ],
      details: [
        {
          title: 'Opens in under 10 ms',
          body: 'Fast enough to be the default pager for git, man and everything else.',
        },
        {
          title: 'One viewer for everything',
          body: 'Diffs, files, binaries, JSON, search results and tables share the same keys.',
        },
        {
          title: 'It never changes anything',
          body: 'seam reads and selects. Changing the repository is strop’s job.',
        },
      ],
    },
    stride: {
      name: 'stride',
      plates: [
        {
          id: 'r1a-tab',
          label: 'Prompt and Tab',
          title: 'Prompt and completion',
          caption: 'The prompt with its copper stamp, a suggestion in faint text, and a completion list that leaves the scrollback intact.',
          draw: () => R.drawStrideR1InsertTab(),
        },
        {
          id: 'r1b-vi-normal',
          label: 'Multiline editing',
          title: 'Multiline editing',
          caption: 'Move and edit across all lines of a long command with Vi keys, instead of being stuck on the last one.',
          draw: () => R.drawStrideR1Normal2D(),
        },
        {
          id: 'r1c-visual',
          label: 'Errors, narrow window',
          title: 'Errors, in a narrow window',
          caption: 'A failed command turns the stamp red. The layout still holds at 48 columns.',
          draw: () => R.drawStrideR1VisualErr(),
        },
        {
          id: 'r1d-drawer',
          label: 'History',
          title: 'History search',
          caption: 'Ctrl-R searches a local history file, filtered by directory or by success. Secrets are redacted and nothing leaves the machine.',
          draw: () => R.drawStrideR1Drawer(),
        },
        {
          id: 'r2-hairline',
          label: 'Plain prompt',
          title: 'Plain prompt',
          caption: 'Set STRIDE_STYLE=hairline for a thin rule in place of the stamp.',
          draw: () => R.drawStrideR2Minimal(),
        },
      ],
      details: [
        {
          title: 'Under 2 ms per prompt',
          body: 'Git state is read directly, without starting git for every prompt.',
        },
        {
          title: 'Your history stays local',
          body: 'A database on your machine, written so that a crash cannot corrupt it.',
        },
        {
          title: 'One picker',
          body: 'stride pick chooses from any list and returns the original record, not the text on screen.',
        },
      ],
    },
    reel: {
      name: 'reel',
      plates: [
        {
          id: 'l1-diff-runs',
          label: 'Diff two runs',
          title: 'Diff two runs',
          caption: 'seam <(reel out -2) <(reel out -1) compares the last two test runs without running them again.',
          draw: () => L.drawReelL1DiffRuns(),
        },
        {
          id: 'l2-locs-pick',
          label: 'Jump to an error',
          title: 'Jump to an error',
          caption: 'reel locs --jsonl | seame lists the file and line of every error the last command printed. Press Enter to open your editor there.',
          draw: () => L.drawReelL2Locs(),
        },
        {
          id: 'l3-ring-browse',
          label: 'Browse past output',
          title: 'Browse past output',
          caption: 'reel list shows recorded commands. Pick one and read its output again. Full-screen programs are skipped.',
          draw: () => L.drawReelL3RingBrowse(),
        },
      ],
      details: [
        {
          title: 'No screen of its own',
          body: 'It passes every byte through untouched, and you read recordings in seam.',
        },
        {
          title: 'Kept in memory only',
          body: 'Recordings are private to your user, limited in size, and gone when the session ends.',
        },
        {
          title: 'No multiplexer needed',
          body: 'It works in a bare terminal, or inside any multiplexer.',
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
  const stageEl = document.getElementById('showcase-stage');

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
        const pressed = pillsEl.querySelector('[aria-pressed="true"]');
        if (pressed) pressed.focus({ preventScroll: true });
      });
      pillsEl.append(btn);
    }
    // On narrow screens the row scrolls; keep the selected view in sight.
    const pressed = pillsEl.querySelector('[aria-pressed="true"]');
    if (pressed) {
      const row = pillsEl.getBoundingClientRect();
      const pill = pressed.getBoundingClientRect();
      pillsEl.scrollLeft += pill.left - row.left - (row.width - pill.width) / 2;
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
      tab.tabIndex = isSelected ? 0 : -1;
      if (isSelected && stageEl) stageEl.setAttribute('aria-labelledby', tab.id);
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

    if (dimsEl) dimsEl.textContent = `${grid.cols} × ${grid.rows} cells`;
    if (titleEl) titleEl.textContent = `${plate.title}.`;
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
    tab.addEventListener('keydown', ev => {
      const order = Object.keys(INSTRUMENTS);
      const at = order.indexOf(activeInst);
      const to = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: order.length - 1 }[ev.key];
      if (to === undefined) return;
      ev.preventDefault();
      activeInst = order[(to + order.length) % order.length];
      renderShowcase();
      document.getElementById(`tab-${activeInst}`).focus({ preventScroll: true });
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

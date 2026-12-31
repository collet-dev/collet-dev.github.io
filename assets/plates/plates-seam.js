/* seam look-plates — Sanzo Wada Printmaking Craft (Studies S1, S2, S3: Hex / JSON Tree / Inline Table) */

(function () {
  // Simple Rust token painter strictly obeying Wada Plate 263 (synType is Turquoise, NEVER copper!)
  function paintRustTokens(g, col, row, text, maxWidth, bg, emphRanges = [], wordBg = bg, searchTerm = null) {
    const clipped = text.length > maxWidth ? text.slice(0, Math.max(0, maxWidth - 1)) + '›' : text;
    const KW = new Set(['fn', 'let', 'mut', 'if', 'else', 'pub', 'const', 'for', 'in', 'return', 'match', 'while']);
    const TYPES = new Set(['CellGrid', 'SgrStyle', 'SemanticTokens', 'u16', 'u64', 'usize', 'Option', 'UnitBps']);

    // Build per-char style array
    const chars = Array.from(clipped);
    const fgs = new Array(chars.length).fill('ink');
    const bgs = new Array(chars.length).fill(bg);
    const bolds = new Array(chars.length).fill(false);
    const italics = new Array(chars.length).fill(false);
    const underlines = new Array(chars.length).fill(false);

    // Intraline emphasis ranges
    for (const [s, e] of emphRanges) {
      for (let i = s; i < Math.min(e, chars.length); i++) {
        bgs[i] = wordBg;
      }
    }

    // Comment check
    const cIdx = clipped.indexOf('//');
    const codePart = cIdx >= 0 ? clipped.slice(0, cIdx) : clipped;
    if (cIdx >= 0) {
      for (let i = cIdx; i < chars.length; i++) {
        fgs[i] = 'synComment';
        italics[i] = true;
      }
    }

    // Tokenize codePart
    const re = /"[^"]*"|\b\d[\d_]*\b|\b[A-Za-z_][A-Za-z0-9_]*\b|[()\[\]{}:;,=<>+\-*/.&|!]+/g;
    let m;
    while ((m = re.exec(codePart)) !== null) {
      const tok = m[0];
      let fg = 'ink';
      if (tok.startsWith('"')) fg = 'synString';
      else if (/^\d/.test(tok)) fg = 'synConst';
      else if (KW.has(tok)) fg = 'synKeyword';
      else if (TYPES.has(tok)) fg = 'synType';
      else if (/^[()\[\]{}:;,=<>+\-*/.&|!]+$/.test(tok)) fg = 'synOp';
      for (let i = m.index; i < m.index + tok.length && i < chars.length; i++) {
        fgs[i] = fg;
      }
    }

    // Search hits overlay
    if (searchTerm) {
      const lc = clipped.toLowerCase();
      const q = searchTerm.toLowerCase();
      let pos = 0;
      let hitIdx = 0;
      while ((pos = lc.indexOf(q, pos)) !== -1) {
        const active = hitIdx === 0 && row === 8;
        for (let i = pos; i < pos + q.length && i < chars.length; i++) {
          bgs[i] = active ? 'flash' : 'pair';
          fgs[i] = 'ink';
          bolds[i] = active;
          underlines[i] = active;
        }
        pos += q.length;
        hitIdx += 1;
      }
    }

    for (let i = 0; i < chars.length; i++) {
      g.setCell(col + i, row, chars[i], {
        fg: fgs[i],
        bg: bgs[i],
        bold: bolds[i],
        italic: italics[i],
        underline: underlines[i],
      });
    }
  }

  // Study S1 — Press Split (Strop-Grade Split Diff + Quiet Grouped File Rail)
  function drawSeamS1(variant = 'default') {
    const visual = variant === 'visual';
    const g = new TerminalGrid(120, 31, 'ground', 'ink');
    const sbFocused = variant === 'sidebar';

    // Row 0: Top chrome bar
    g.fillRow(0, 'surface');
    g.put(0, 0, ' SEAM ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(8, 0, 'git diff HEAD~1..HEAD', { fg: 'ink', bg: 'surface', bold: true });
    g.put(31, 0, '· Histogram', { fg: 'faint', bg: 'surface' });
    g.put(84, 0, ' Split ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(92, 0, 'Unified', { fg: 'muted', bg: 'surface' });
    g.putRight(118, 0, '4 files · +48 −19', { fg: 'secondary', bg: 'surface' });

    // Left File Rail (cols 0..27 on surface, hairline │ at col 28)
    const sbW = 28;
    g.fillRect(0, 1, sbW, 29, 'surface');
    for (let r = 1; r < 30; r++) {
      g.put(sbW, r, '│', { fg: sbFocused ? 'muted' : 'border', bg: 'ground' });
    }
    g.ruledHeading(1, 2, sbW - 2, 'FILES', '4', { active: sbFocused, bg: 'surface', metaFg: 'secondary' });

    // Directory group header (eliminates repeating path prefix!)
    g.put(2, 4, 'crates/collet-proc/src/', { fg: 'muted', bg: 'surface' });

    const files = [
      { row: 5, name: 'view.rs', add: 31, del: 12, bar: [3, 2], active: true },
      { row: 6, name: 'view_table.rs', add: 11, del: 5, bar: [3, 1], active: false },
      { row: 7, name: 'view_summary.rs', add: 4, del: 2, bar: [2, 1], active: false },
      { row: 8, name: 'lib.rs', add: 2, del: 0, bar: [2, 0], active: false },
    ];

    for (const f of files) {
      const bg = f.active ? 'selection' : 'surface';
      if (f.active) {
        g.fillRect(0, f.row, sbW, 1, bg);
        g.put(0, f.row, '▌', { fg: 'focus', bg });
      }
      g.put(2, f.row, f.name, { fg: f.active ? 'ink' : 'secondary', bg, bold: f.active });
      g.putRight(sbW - 6, f.row, `+${f.add}`, { fg: 'ok', bg });
      g.putRight(sbW - 2, f.row, `−${f.del}`, { fg: f.del > 0 ? 'danger' : 'faint', bg });
    }

    // Mini diff balance summary inside sidebar
    g.ruledHeading(1, 11, sbW - 2, 'SUMMARY', '', { bg: 'surface' });
    g.put(2, 13, 'added    ', { fg: 'muted', bg: 'surface' });
    g.put(12, 13, '+48 lines', { fg: 'ok', bg: 'surface' });
    g.put(2, 14, 'removed  ', { fg: 'muted', bg: 'surface' });
    g.put(12, 14, '−19 lines', { fg: 'danger', bg: 'surface' });
    g.put(2, 15, 'hunks    ', { fg: 'muted', bg: 'surface' });
    g.put(12, 15, '● ○ ○ (1/3)', { fg: 'focus', bg: 'surface' });
    g.stackedBar(2, 17, sbW - 4, [
      { ratio: 48 / 67, fg: 'ok' },
      { ratio: 19 / 67, fg: 'danger' },
    ], { bg: 'surface', trackFg: 'border' });

    // Right Split Diff Pane (cols 29..119, width = 91)
    const paneX = sbW + 1;
    const paneW = 120 - paneX;
    // File banner on surface
    g.fillRect(paneX, 1, paneW, 1, 'surface');
    g.putPath(paneX + 1, 1, 'crates/collet-proc/src/view.rs', { bg: 'surface', dirFg: 'muted', baseFg: 'ink', bold: true });
    g.putRight(118, 1, '+31  −12', { fg: 'secondary', bg: 'surface' });

    // Hunk header on hunkBg
    g.fillRect(paneX, 2, paneW, 1, 'hunkBg');
    g.put(paneX, 2, '▌', { fg: 'focus', bg: 'hunkBg' });
    g.put(paneX + 2, 2, '@@ -32,16 +32,20 @@', { fg: 'info', bg: 'hunkBg', bold: true });
    g.put(paneX + 23, 2, 'fn paint_frac_bar', { fg: 'secondary', bg: 'hunkBg' });
    g.putRight(118, 2, 'hunk 1/3', { fg: 'muted', bg: 'hunkBg' });

    // Split geometry: left half (45 cols), center divider │ at paneX + 45, right half (45 cols)
    const halfW = 45;
    const divCol = paneX + halfW;
    const rightX = divCol + 1;

    const splitRows = [
      {
        l: { no: 32, sign: ' ', text: 'const BLOCKS: [&str; 9] = ["", "▏", "▎"];', kind: 'ctx' },
        r: { no: 32, sign: ' ', text: 'const BLOCKS: [&str; 9] = ["", "▏", "▎"];', kind: 'ctx' },
      },
      {
        l: { no: 33, sign: ' ', text: '', kind: 'ctx' },
        r: { no: 33, sign: ' ', text: '', kind: 'ctx' },
      },
      {
        l: { no: 34, sign: '-', text: 'fn paint_meter_bar(', kind: 'del', emph: [[3, 18]] },
        r: { no: 34, sign: '+', text: 'fn paint_frac_bar(', kind: 'add', emph: [[3, 17]] },
      },
      {
        l: { no: 35, sign: ' ', text: '    grid: &mut CellGrid,', kind: 'ctx' },
        r: { no: 35, sign: ' ', text: '    grid: &mut CellGrid,', kind: 'ctx' },
      },
      {
        l: { no: 36, sign: ' ', text: '    col: u16, row: u16, width: u16,', kind: 'ctx' },
        r: { no: 36, sign: ' ', text: '    col: u16, row: u16, width: u16,', kind: 'ctx' },
      },
      {
        l: { no: 37, sign: ' ', text: '    bps: u64, fill: SgrStyle,', kind: 'ctx' },
        r: { no: 37, sign: ' ', text: '    bps: u64, fill: SgrStyle,', kind: 'ctx' },
      },
      {
        l: { no: 38, sign: ' ', text: '    track: SgrStyle,', kind: 'ctx' },
        r: { no: 38, sign: ' ', text: '    track: SgrStyle,', kind: 'ctx' },
      },
      {
        l: { no: 39, sign: ' ', text: ') {', kind: 'ctx' },
        r: { no: 39, sign: ' ', text: ') {', kind: 'ctx' },
      },
      {
        l: { no: 40, sign: '-', text: '    if width < 3 { return; }', kind: 'del', emph: [[15, 16]] },
        r: { no: 40, sign: '+', text: '    if width == 0 { return; }', kind: 'add', emph: [[13, 17]] },
      },
      {
        l: { no: 41, sign: '-', text: '    let inner = width.saturating_sub(2);', kind: 'del', emph: [[8, 39]] },
        r: { no: 41, sign: '+', text: '    let eighths = ((bps.min(10_000) as usize)', kind: 'add', emph: [[8, 44]] },
      },
      {
        l: { no: 42, sign: '-', text: '    let filled = (bps * inner) / 10_000;', kind: 'del', emph: [[8, 39]] },
        r: { no: 42, sign: '+', text: '        * usize::from(width) * 8) / 10_000;', kind: 'add', emph: [[8, 43]] },
      },
      {
        l: null,
        r: { no: 43, sign: '+', text: '    let full = (eighths / 8) as u16;', kind: 'add' },
      },
      {
        l: null,
        r: { no: 44, sign: '+', text: '    let rem = eighths % 8;', kind: 'add' },
      },
      {
        l: { no: 43, sign: '-', text: '    grid.put_str(col, row, 1, "[", track);', kind: 'del' },
        r: { no: 45, sign: '+', text: '    for i in 0..width {', kind: 'add' },
      },
      {
        l: { no: 44, sign: '-', text: '    for i in 0..inner {', kind: 'del', emph: [[16, 21]] },
        r: { no: 46, sign: '+', text: '        let (ch, st) = if i < full {', kind: 'add' },
      },
      {
        l: { no: 45, sign: '-', text: '        let ch = if i < filled {"█"} else {"░"};', kind: 'del', emph: [[43, 46]] },
        r: { no: 47, sign: '+', text: '            ("█", fill)', kind: 'add' },
      },
      {
        l: null,
        r: { no: 48, sign: '+', text: '        } else if i == full && rem > 0 {', kind: 'add' },
      },
      {
        l: null,
        r: { no: 49, sign: '+', text: '            (BLOCKS[rem], fill)', kind: 'add' },
      },
      {
        l: { no: 46, sign: '-', text: '        grid.put_str(col+1+i, row, 1, ch, st);', kind: 'del' },
        r: { no: 50, sign: '+', text: '        } else { ("─", track) }; // hairline', kind: 'add', emph: [[18, 21]] },
      },
      {
        l: { no: 47, sign: '-', text: '    }', kind: 'del' },
        r: { no: 51, sign: '+', text: '        grid.put_str(col + i, row, 1, ch, st);', kind: 'add' },
      },
      {
        l: { no: 48, sign: '-', text: '    grid.put_str(col+1+inner, row, 1, "]", track);', kind: 'del' },
        r: { no: 52, sign: '+', text: '    }', kind: 'add' },
      },
      {
        l: { no: 49, sign: ' ', text: '}', kind: 'ctx' },
        r: { no: 53, sign: ' ', text: '}', kind: 'ctx' },
      },
    ];

    const paintHalf = (x0, rowY, item) => {
      if (!item) {
        g.fillRect(x0, rowY, halfW, 1, 'cursorline');
        g.put(x0 + 4, rowY, '·', { fg: 'border', bg: 'cursorline' });
        return;
      }
      const bg = item.kind === 'del' ? 'diffDelBg' : item.kind === 'add' ? 'diffAddBg' : 'ground';
      const wordBg = item.kind === 'del' ? 'diffDelWordBg' : item.kind === 'add' ? 'diffAddWordBg' : 'ground';
      const signFg = item.kind === 'del' ? 'danger' : item.kind === 'add' ? 'ok' : 'faint';
      g.fillRect(x0, rowY, halfW, 1, bg);
      g.putRight(x0 + 4, rowY, String(item.no), { fg: item.kind === 'ctx' ? 'faint' : signFg, bg });
      g.put(x0 + 5, rowY, item.sign, { fg: signFg, bg, bold: item.kind !== 'ctx' });
      paintRustTokens(g, x0 + 7, rowY, item.text, halfW - 8, bg, item.emph || [], wordBg);
    };

    splitRows.forEach((sr, i) => {
      const y = 3 + i;
      paintHalf(paneX, y, sr.l);
      g.put(divCol, y, '│', { fg: 'border', bg: 'ground' });
      paintHalf(rightX, y, sr.r);
    });

    // Study S4: a characterwise `v` selection crossing three rows of the new-side pane.
    if (visual) {
      const spans = [
        { i: 4, from: 4, to: null },
        { i: 5, from: 0, to: null },
        { i: 6, from: 0, to: 9 },
      ];
      for (const { i, from, to } of spans) {
        const y = 3 + i;
        const item = splitRows[i].r;
        const end = to === null ? item.text.length : to;
        paintRustTokens(g, rightX + 7, y, item.text, halfW - 8, 'ground', [[from, end]], 'selection');
      }
      const curY = 3 + 6;
      g.put(rightX, curY, '▎', { fg: 'focus', bg: 'ground' });
      g.put(rightX + 7 + 8, curY, 'k', { fg: 'onFocus', bg: 'focus', bold: true });
    }

    // Collapsed gap row
    const gapY = 26;
    g.fillRect(paneX, gapY, paneW, 1, 'surface');
    g.put(paneX + 26, gapY, '···  38 unchanged lines  ·  za to expand  ···', { fg: 'muted', bg: 'surface' });

    // Second hunk preview
    g.fillRect(paneX, 27, paneW, 1, 'hunkBg');
    g.put(paneX + 2, 27, '@@ -88,9 +94,14 @@', { fg: 'info', bg: 'hunkBg' });
    g.put(paneX + 22, 27, 'fn paint_bottom_bars', { fg: 'muted', bg: 'hunkBg' });
    g.putRight(118, 27, 'hunk 2/3', { fg: 'faint', bg: 'hunkBg' });

    g.put(paneX + 7, 28, 'let footer_st = SgrStyle::fg(tokens.inks.muted).with_bg(tokens.planes.surface);', { fg: 'secondary', maxWidth: paneW - 9 });

    // Bottom Strop keycap rail
    g.keycapBar(
      30,
      visual
        ? [['n/N', 'hunk'], ['/', 'find'], ['Tab', 'rail'], ['yh', 'yank'], ['q', 'quit'], ['gb', 'files'], ['s', 'uni']]
        : [
            ['n/N', 'hunk'],
            ['/', 'find'],
            ['Tab', 'focus rail'],
            ['yh', 'yank hunk'],
            ['q', 'quit'],
            ['gb', 'files'],
            ['s', 'unified'],
          ],
      visual ? 'VISUAL · 3 lines · y copy · Esc cancel' : 'hunk 1/3 · view.rs',
    );
    return g;
  }

  // Study S2 — Unified + Multi-Hunk Review (--pick-hunk) + Search Hits variant
  function drawSeamS2(variant = 'default') {
    const g = new TerminalGrid(120, 31, 'ground', 'ink');
    const searchActive = variant === 'search';

    // Top bar with hunk staging progress
    g.fillRow(0, 'surface');
    g.put(0, 0, ' SEAM ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(8, 0, 'pick-hunk · crates/collet-proc/src/view.rs', { fg: 'ink', bg: 'surface', bold: true });
    g.put(58, 0, '●', { fg: 'focus', bg: 'surface' });
    g.put(60, 0, '●', { fg: 'focus', bg: 'surface' });
    g.put(62, 0, '○', { fg: 'faint', bg: 'surface' });
    g.put(65, 0, '2 of 3 hunks marked', { fg: 'secondary', bg: 'surface' });
    g.putRight(118, 0, ' Unified · +41 −14', { fg: 'ok', bg: 'surface' });

    // Hunk 1 (active & marked ●)
    g.fillRow(2, 'hunkBg');
    g.put(0, 2, '▌', { fg: 'focus', bg: 'hunkBg' });
    g.put(2, 2, '● ', { fg: 'focus', bg: 'hunkBg', bold: true });
    g.put(4, 2, '@@ -34,12 +34,16 @@', { fg: 'focus', bg: 'hunkBg', bold: true });
    g.put(25, 2, 'fn paint_frac_bar  ·  replace ASCII [██░░] with 8-level fractional blocks', { fg: 'secondary', bg: 'hunkBg' });
    g.putRight(118, 2, 'STAGED (Space)', { fg: 'ok', bg: 'hunkBg', bold: true });

    const uRows1 = [
      { o: 33, n: 33, kind: 'ctx', text: 'const BLOCKS: [&str; 9] = ["", "▏", "▎", "▍", "▌", "▋", "▊", "▉", "█"];' },
      { o: 34, n: null, kind: 'del', text: 'fn paint_meter_bar(grid: &mut CellGrid, col: u16, row: u16, width: u16, bps: u64) {', emph: [[3, 18]] },
      { o: null, n: 34, kind: 'add', text: 'fn paint_frac_bar(grid: &mut CellGrid, col: u16, row: u16, width: u16, bps: u64) {', emph: [[3, 17]] },
      { o: 35, n: null, kind: 'del', text: '    let inner = width.saturating_sub(2);', emph: [[8, 39]] },
      { o: 36, n: null, kind: 'del', text: '    let filled = (bps.min(10_000) * usize::from(inner)) / 10_000;', emph: [[48, 53]] },
      { o: null, n: 35, kind: 'add', text: '    let eighths = ((bps.min(10_000) as usize) * usize::from(width) * 8) / 10_000;', emph: [[8, 15], [67, 71]] },
      { o: null, n: 36, kind: 'add', text: '    let (full, rem) = ((eighths / 8) as u16, eighths % 8); // fractional sub-cell', emph: [[62, 72]] },
      { o: 37, n: null, kind: 'del', text: '    grid.put_str(col, row, 1, "[", track); // legacy ASCII bracket', emph: [[30, 33]] },
      { o: null, n: 37, kind: 'add', text: '    for i in 0..width { paint_frac_cell(grid, col + i, row, i, full, rem); }', emph: [[24, 39]] },
      { o: 38, n: 38, kind: 'ctx', text: '}' },
    ];

    const paintUnified = (y, r) => {
      const bg = r.kind === 'del' ? 'diffDelBg' : r.kind === 'add' ? 'diffAddBg' : 'ground';
      const wordBg = r.kind === 'del' ? 'diffDelWordBg' : r.kind === 'add' ? 'diffAddWordBg' : 'ground';
      const sigFg = r.kind === 'del' ? 'danger' : r.kind === 'add' ? 'ok' : 'faint';
      g.fillRow(y, bg);
      if (r.kind !== 'ctx') g.put(0, y, '┃', { fg: sigFg, bg });
      if (r.o !== null) g.putRight(6, y, String(r.o), { fg: r.kind === 'del' ? 'danger' : 'faint', bg });
      if (r.n !== null) g.putRight(11, y, String(r.n), { fg: r.kind === 'add' ? 'ok' : 'faint', bg });
      g.put(13, y, r.kind === 'del' ? '-' : r.kind === 'add' ? '+' : ' ', { fg: sigFg, bg, bold: r.kind !== 'ctx' });
      paintRustTokens(g, 15, y, r.text, 102, bg, r.emph || [], wordBg, searchActive ? 'frac' : null);
    };

    uRows1.forEach((r, i) => paintUnified(3 + i, r));

    // Collapsed unchanged context band
    g.fillRow(14, 'surface');
    g.put(36, 14, '···  42 unchanged lines (lines 39–80)  ·  za to expand  ···', { fg: 'muted', bg: 'surface' });

    // Hunk 2 (marked ●)
    g.fillRow(16, 'hunkBg');
    g.put(2, 16, '● ', { fg: 'focus', bg: 'hunkBg', bold: true });
    g.put(4, 16, '@@ -81,7 +85,9 @@', { fg: 'info', bg: 'hunkBg', bold: true });
    g.put(23, 16, 'fn paint_process_row  ·  Strop ▌ accent rail on selection plane', { fg: 'secondary', bg: 'hunkBg' });
    g.putRight(118, 16, 'STAGED (Space)', { fg: 'ok', bg: 'hunkBg' });

    const uRows2 = [
      { o: 81, n: 85, kind: 'ctx', text: '    let base_bg = if selected { tokens.planes.selection } else { tokens.planes.ground };' },
      { o: 82, n: null, kind: 'del', text: '    let marker = if selected { "▶" } else { " " };', emph: [[31, 34]] },
      { o: null, n: 86, kind: 'add', text: '    if selected { grid.put_str(0, y, 1, "▌", marker_st); } // Wada selection rail', emph: [[40, 43]] },
      { o: 83, n: 87, kind: 'ctx', text: '    paint_aligned_columns(ctx, row_item, y, base_bg, grid);' },
    ];
    uRows2.forEach((r, i) => paintUnified(17 + i, r));

    g.fillRow(22, 'surface');
    g.put(36, 22, '···  29 unchanged lines (lines 88–116)  ·  za to expand  ···', { fg: 'muted', bg: 'surface' });

    // Hunk 3 (unmarked ○)
    g.fillRow(24, 'hunkBg');
    g.put(2, 24, '○ ', { fg: 'faint', bg: 'hunkBg' });
    g.put(4, 24, '@@ -117,5 +121,6 @@', { fg: 'muted', bg: 'hunkBg' });
    g.put(25, 24, 'fn paint_bottom_bars  ·  whole-chord keycap rail', { fg: 'muted', bg: 'hunkBg' });
    g.putRight(118, 24, 'skipped', { fg: 'faint', bg: 'hunkBg' });

    paintUnified(25, { o: 117, n: null, kind: 'del', text: '    let text = format!(" / filter  F5 tree  F6 ports  G groves ...");' });
    paintUnified(26, { o: null, n: 121, kind: 'add', text: '    paint_keycap_rail(grid, footer_y, KEYCAPS, &telemetry, tokens);' });

    // Bottom rail (live search prompt OR pick-hunk keycaps)
    if (searchActive) {
      g.fillRow(30, 'raised');
      g.put(0, 30, ' FIND ', { fg: 'onFocus', bg: 'focus', bold: true });
      g.put(8, 30, '/ frac', { fg: 'ink', bg: 'raised', bold: true });
      g.put(14, 30, '▏', { fg: 'focus', bg: 'raised' });
      g.put(22, 30, '3 / 7 matches', { fg: 'ok', bg: 'raised' });
      g.putRight(118, 30, 'n next · N prev · Esc done', { fg: 'muted', bg: 'raised' });
    } else {
      g.keycapBar(
        30,
        [
          ['Space', 'mark'],
          ['n/N', 'hunk'],
          ['/', 'find'],
          ['za', 'gap'],
          ['Enter', 'emit'],
          ['q', 'quit'],
          ['s', 'split'],
        ],
        '2/3 marked · stdout patch ready',
      );
    }
    return g;
  }

  // Study S3a — seam --hex (Columnar Specimen Hex Inspector with 0x00 silencing & collapsed zero-run)
  function drawSeamS3Hex() {
    const g = new TerminalGrid(120, 29, 'ground', 'ink');

    g.fillRow(0, 'surface');
    g.put(0, 0, ' SEAM ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(8, 0, 'target/release/gauge', { fg: 'ink', bg: 'surface', bold: true });
    g.put(30, 0, '· ELF64 x86_64 · 1,148,928 B', { fg: 'muted', bg: 'surface' });
    g.put(89, 0, ' Hex ', { fg: 'focus', bg: 'raised', bold: true });
    g.putRight(118, 0, '0x00000000 · 0.0%', { fg: 'secondary', bg: 'surface' });

    // Columnar byte ruler
    g.fillRow(1, 'surface');
    g.put(2, 1, 'OFFSET  ', { fg: 'muted', bg: 'surface', bold: true });
    g.put(11, 1, '│', { fg: 'border', bg: 'surface' });
    g.put(13, 1, '00 01 02 03 04 05 06 07  08 09 0a 0b 0c 0d 0e 0f', { fg: 'muted', bg: 'surface', bold: true });
    g.put(63, 1, '│', { fg: 'border', bg: 'surface' });
    g.put(65, 1, '0123456789abcdef', { fg: 'muted', bg: 'surface', bold: true });
    g.put(84, 1, '│', { fg: 'border', bg: 'surface' });
    g.put(86, 1, 'ANNOTATION', { fg: 'muted', bg: 'surface', bold: true });
    g.put(0, 2, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    const hexRows = [
      { off: 0x00000000, bytes: [0x7f, 0x45, 0x4c, 0x46, 0x02, 0x01, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00], sel: true, hi: [0, 1, 2, 3], note: 'ELF64 LE magic' },
      { off: 0x00000010, bytes: [0x03, 0x00, 0x3e, 0x00, 0x01, 0x00, 0x00, 0x00, 0x40, 0x8a, 0x01, 0x00, 0x00, 0x00, 0x00, 0x00], note: 'ET_DYN · EM_X86_64' },
      { off: 0x00000020, bytes: [0x40, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x88, 0x42, 0x11, 0x00, 0x00, 0x00, 0x00, 0x00], note: 'phoff=0x40 shoff=0x114288' },
      { off: 0x00000030, bytes: [0x00, 0x00, 0x00, 0x00, 0x40, 0x00, 0x38, 0x00, 0x0b, 0x00, 0x40, 0x00, 0x1e, 0x00, 0x1d, 0x00], note: '11 phdrs · 30 shdrs' },
      { gap: '···  240 zero bytes collapsed (0x00000040 .. 0x0000012f)  ·  za to expand  ···' },
      { off: 0x00000130, bytes: [0x2f, 0x6c, 0x69, 0x62, 0x36, 0x34, 0x2f, 0x6c, 0x64, 0x2d, 0x6c, 0x69, 0x6e, 0x75, 0x78, 0x2d], note: 'PT_INTERP string' },
      { off: 0x00000140, bytes: [0x78, 0x38, 0x36, 0x2d, 0x36, 0x34, 0x2e, 0x73, 0x6f, 0x2e, 0x32, 0x00, 0x00, 0x00, 0x00, 0x00], note: 'dynamic loader' },
      { off: 0x00000150, bytes: [0x04, 0x00, 0x00, 0x00, 0x14, 0x00, 0x00, 0x00, 0x03, 0x00, 0x00, 0x00, 0x47, 0x4e, 0x55, 0x00], note: 'NT_GNU_BUILD_ID' },
      { off: 0x00000160, bytes: [0xde, 0xad, 0xbe, 0xef, 0x9a, 0x4c, 0x12, 0xff, 0x00, 0x00, 0x00, 0x00, 0x63, 0x6f, 0x6c, 0x6c], note: 'build-id digest' },
      { off: 0x00000170, bytes: [0x65, 0x74, 0x2d, 0x67, 0x61, 0x75, 0x67, 0x65, 0x20, 0x76, 0x30, 0x2e, 0x32, 0x2e, 0x30, 0x00], note: '.rodata banner' },
      { off: 0x00000180, bytes: [0x53, 0x54, 0x52, 0x4f, 0x50, 0x5f, 0x43, 0x4f, 0x50, 0x50, 0x45, 0x52, 0x00, 0x00, 0x00, 0x00], note: 'palette symbol' },
      { off: 0x00000190, bytes: [0x41, 0x4c, 0x44, 0x45, 0x52, 0x5f, 0x4f, 0x4c, 0x49, 0x56, 0x45, 0x00, 0x00, 0x00, 0x00, 0x00], note: 'palette symbol' },
      { off: 0x000001a0, bytes: [0xff, 0xff, 0xff, 0xff, 0x00, 0x00, 0x00, 0x00, 0x10, 0x00, 0x00, 0x00, 0x20, 0x1e, 0x1c, 0x00], note: '0xff sentinel + RGB' },
    ];

    const byteFg = b => {
      if (b === 0x00) return 'faint';
      if (b === 0xff) return 'warn';
      if (b >= 0x20 && b <= 0x7e) return 'ink';
      return 'info';
    };

    hexRows.forEach((hr, idx) => {
      const y = 3 + idx;
      if (hr.gap) {
        g.fillRow(y, 'surface');
        g.put(13, y, hr.gap, { fg: 'muted', bg: 'surface' });
        return;
      }
      const bg = hr.sel ? 'selection' : 'ground';
      if (hr.sel) {
        g.fillRow(y, bg);
        g.put(0, y, '▌', { fg: 'focus', bg });
      }
      g.put(2, y, hr.off.toString(16).padStart(8, '0'), { fg: hr.sel ? 'focus' : 'muted', bg, bold: hr.sel });
      g.put(11, y, '│', { fg: 'border', bg });

      let x = 13;
      for (let i = 0; i < 16; i++) {
        if (i === 8) x += 1;
        const b = hr.bytes[i];
        const isHi = hr.hi && hr.hi.includes(i);
        g.put(x, y, b.toString(16).padStart(2, '0'), {
          fg: isHi ? 'onFocus' : byteFg(b),
          bg: isHi ? 'focus' : bg,
          bold: isHi,
          dim: b === 0x00 && !isHi,
        });
        x += 3;
      }
      g.put(63, y, '│', { fg: 'border', bg });
      for (let i = 0; i < 16; i++) {
        const b = hr.bytes[i];
        const isHi = hr.hi && hr.hi.includes(i);
        const ch = b >= 0x20 && b <= 0x7e ? String.fromCharCode(b) : '·';
        g.put(65 + i, y, ch, {
          fg: isHi ? 'focus' : byteFg(b),
          bg,
          bold: isHi,
          dim: b === 0x00 && !isHi,
        });
      }
      g.put(84, y, '│', { fg: 'border', bg });
      g.put(86, y, hr.note, { fg: hr.sel ? 'ink' : 'muted', bg });
    });

    // Live cursor byte-decode dock (pure CellGrid)
    g.fillRect(0, 25, 120, 3, 'surface');
    g.put(0, 25, '─'.repeat(120), { fg: 'border', bg: 'surface' });
    g.put(2, 26, 'DECODE @ 0x00000000', { fg: 'focus', bg: 'surface', bold: true });
    g.put(24, 26, 'u8: 127 (0x7f)   u16le: 0x457f   u32le: 0x464c457f ("\\x7fELF")   match: /7f 45 4c 46', { fg: 'secondary', bg: 'surface' });
    g.put(2, 27, 'ZERO-RUN FOLDING', { fg: 'muted', bg: 'surface' });
    g.put(24, 27, '0x00 bytes dimmed to faint · contiguous ≥32-byte zero spans fold automatically (za toggle)', { fg: 'faint', bg: 'surface' });

    g.keycapBar(
      28,
      [
        ['gg', 'top'],
        ['/', 'hex / ascii find'],
        ['za', 'fold zero-runs'],
        ['yy', 'yank row'],
        ['q', 'quit'],
      ],
      '1,148,928 B · 71,808 rows · O(1) slice',
    );
    return g;
  }

  // Study S3b — gauge --jsonl | seam (JsonStream Tree Folding)
  function drawSeamS3Json() {
    const g = new TerminalGrid(120, 29, 'ground', 'ink');

    g.fillRow(0, 'surface');
    g.put(0, 0, ' SEAM ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(8, 0, 'gauge --jsonl (stdin)', { fg: 'ink', bg: 'surface', bold: true });
    g.put(31, 0, '· $.tasks.processes[0].mem', { fg: 'info', bg: 'surface' });
    g.put(74, 0, ' Tree ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(81, 0, 'Table', { fg: 'muted', bg: 'surface' });
    g.putRight(118, 0, '● streaming · 142 frames', { fg: 'ok', bg: 'surface' });

    g.put(0, 1, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    const nodes = [
      { d: 0, g: '▾', k: 'frame[142]', v: '{6 keys}', kind: 'obj' },
      { d: 1, g: '·', k: 'kind', v: '"gauge.snapshot.v1"', kind: 'str' },
      { d: 1, g: '·', k: 'scan_duration_us', v: '340', kind: 'num' },
      { d: 1, g: '▸', k: 'host', v: '{hostname: "alder-workstation", kernel: "6.12.9", logical_cpus: 16}', kind: 'fold' },
      { d: 1, g: '▸', k: 'per_core_bps', v: '[16 cores · avg 61.8% · peak c1 88.0%]', kind: 'fold' },
      { d: 1, g: '▾', k: 'mem', v: '{5 keys}', kind: 'obj' },
      { d: 2, g: '·', k: 'used_bytes', v: '15891378995', kind: 'num', hint: '14.8 GiB' },
      { d: 2, g: '·', k: 'total_bytes', v: '34359738368', kind: 'num', hint: '32.0 GiB' },
      { d: 2, g: '·', k: 'cache_bytes', v: '6871947673', kind: 'num', hint: '6.4 GiB' },
      { d: 1, g: '▾', k: 'tasks', v: '{2 keys}', kind: 'obj' },
      { d: 2, g: '▾', k: 'processes', v: '[184 items]', kind: 'arr' },
      { d: 3, g: '▾', k: '[0]', v: '{pid: 1842, comm: "rustc", grove: "alder-dev"}', kind: 'obj' },
      { d: 4, g: '·', k: 'pid', v: '1842', kind: 'num' },
      { d: 4, g: '·', k: 'comm', v: '"rustc"', kind: 'str' },
      { d: 4, g: '·', k: 'grove', v: '"alder-dev"', kind: 'str' },
      { d: 4, g: '·', k: 'is_kernel_thread', v: 'false', kind: 'bool' },
      { d: 4, g: '▾', k: 'mem', v: '{rss: 1.50G, pss: 1.42G, swap: 0}', kind: 'obj', sel: true },
      { d: 5, g: '·', k: 'rss_bytes', v: '1610612736', kind: 'num', hint: '1.50 GiB' },
      { d: 5, g: '·', k: 'pss_bytes', v: '1524713390', kind: 'num', hint: '1.42 GiB' },
      { d: 5, g: '·', k: 'swap_bytes', v: '0', kind: 'num' },
      { d: 3, g: '▸', k: '[1]', v: '{pid: 1891, comm: "rustc", grove: "alder-dev", cpu: 96.2%}', kind: 'fold' },
      { d: 3, g: '▸', k: '[2]', v: '{pid: 1840, comm: "cargo", grove: "alder-dev", cpu: 28.6%}', kind: 'fold' },
      { d: 3, g: '▸', k: '[3..183]', v: '181 more processes · za to expand', kind: 'fold' },
    ];

    nodes.forEach((n, idx) => {
      const y = 2 + idx;
      const bg = n.sel ? 'selection' : 'ground';
      if (n.sel) {
        g.fillRow(y, bg);
        g.put(0, y, '▌', { fg: 'focus', bg });
      }
      // Indent guides
      for (let d = 0; d < n.d; d++) {
        g.put(2 + d * 2, y, '│', { fg: 'border', bg });
      }
      let x = 2 + n.d * 2;
      g.put(x, y, `${n.g} `, { fg: n.g === '·' ? 'faint' : (n.sel ? 'focus' : 'muted'), bg });
      x += 2;
      x = g.put(x, y, `${n.k}`, { fg: n.k.startsWith('[') ? 'secondary' : 'synKeyword', bg, bold: n.sel || n.g !== '·' });
      x = g.put(x, y, ': ', { fg: 'faint', bg });
      const vFg = n.kind === 'str' ? 'synString'
        : n.kind === 'num' ? 'synConst'
        : n.kind === 'bool' ? 'ok'
        : n.kind === 'fold' ? 'muted'
        : 'secondary';
      x = g.put(x, y, n.v, { fg: vFg, bg, italic: n.kind === 'fold' });
      if (n.hint) {
        g.put(x + 2, y, `// ${n.hint}`, { fg: 'faint', bg, italic: true });
      }
    });

    g.keycapBar(
      28,
      [
        ['/', 'filter key'],
        ['za/↵', 'fold/unfold'],
        ['yh', 'yank path'],
        ['q', 'quit'],
        ['gt', 'auto-table'],
      ],
      'row 17/23 · JSONL stream · 0.2 ms',
    );
    return g;
  }

  // Study S3c — hyperfine --export-json - | seam --inline & duckdb auto-table
  function drawSeamS3Table() {
    const g = new TerminalGrid(116, 23, 'ground', 'ink');

    // Command 1: hyperfine benchmark auto-table
    g.put(1, 1, ' TAREK ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(9, 1, '~/workspace/', { fg: 'muted' });
    g.put(21, 1, 'collet', { fg: 'ink', bold: true });
    g.put(28, 1, 'main', { fg: 'warn' });
    g.put(1, 2, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 2, 'hyperfine ', { fg: 'ok' });
    g.put(13, 2, "--export-json - 'gauge --summary' 'ps aux' 'top -bn1' ", { fg: 'secondary' });
    g.put(67, 2, '| ', { fg: 'synOp' });
    g.put(69, 2, 'seam ', { fg: 'ok' });
    g.put(74, 2, '--inline', { fg: 'info' });

    // Inline table 1 (SGR 39/49 inherited ground, hairline dividers, relative speed bars)
    g.put(2, 4, 'COMMAND', { fg: 'focus', bold: true });
    g.put(28, 4, '│', { fg: 'border' });
    g.putRight(47, 4, 'MEAN ± σ', { fg: 'focus', bold: true });
    g.put(49, 4, '│', { fg: 'border' });
    g.putRight(60, 4, 'MIN', { fg: 'focus', bold: true });
    g.put(62, 4, '│', { fg: 'border' });
    g.putRight(73, 4, 'MAX', { fg: 'focus', bold: true });
    g.put(75, 4, '│', { fg: 'border' });
    g.put(77, 4, 'RELATIVE', { fg: 'focus', bold: true });

    g.put(2, 5, '─'.repeat(112), { fg: 'border' });

    const hfRows = [
      { cmd: 'gauge --summary', mean: ' 1.84 ms ± 0.12 ms', min: '1.68 ms', max: '2.19 ms', rel: '1.00×', ratio: 0.08, best: true },
      { cmd: 'ps aux', mean: ' 8.42 ms ± 0.61 ms', min: '7.80 ms', max: '9.94 ms', rel: '4.58×', ratio: 0.34, best: false },
      { cmd: 'top -bn1', mean: '24.71 ms ± 1.40 ms', min: '22.90 ms', max: '27.85 ms', rel: '13.43×', ratio: 0.96, best: false },
    ];
    hfRows.forEach((r, i) => {
      const y = 6 + i;
      g.put(2, y, r.cmd, { fg: r.best ? 'ok' : 'ink', bold: r.best });
      g.put(28, y, '│', { fg: 'border' });
      g.putRight(47, y, r.mean, { fg: r.best ? 'ink' : 'secondary', bold: r.best });
      g.put(49, y, '│', { fg: 'border' });
      g.putRight(60, y, r.min, { fg: 'muted' });
      g.put(62, y, '│', { fg: 'border' });
      g.putRight(73, y, r.max, { fg: 'muted' });
      g.put(75, y, '│', { fg: 'border' });
      g.put(77, y, r.rel.padStart(6), { fg: r.best ? 'ok' : 'warn', bold: r.best });
      g.fracBar(85, y, 20, r.ratio, r.best ? 'ok' : 'info', { bg: 'ground', trackCh: '·', trackFg: 'border' });
      if (r.best) g.put(107, y, 'fastest', { fg: 'ok' });
    });

    // Command 2: duckdb -json | seam --inline
    g.put(1, 11, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 11, 'duckdb ', { fg: 'ok' });
    g.put(10, 11, "-json -c \"SELECT grove, count(*) procs, sum(rss_mb) mb FROM 'snap.jsonl' GROUP BY 1\" ", { fg: 'secondary' });
    g.put(95, 11, '| ', { fg: 'synOp' });
    g.put(97, 11, 'seam --inline', { fg: 'ok' });

    g.put(2, 13, 'GROVE', { fg: 'focus', bold: true });
    g.put(22, 13, '│', { fg: 'border' });
    g.putRight(32, 13, 'PROCS', { fg: 'focus', bold: true });
    g.put(34, 13, '│', { fg: 'border' });
    g.putRight(48, 13, 'RSS (MiB)', { fg: 'focus', bold: true });
    g.put(50, 13, '│', { fg: 'border' });
    g.put(52, 13, 'SHARE OF HOST RAM', { fg: 'focus', bold: true });
    g.put(2, 14, '─'.repeat(112), { fg: 'border' });

    const duckRows = [
      ['alder-dev', '5', '4,710', 0.56, 'ok'],
      ['user-1000.slice', '48', '1,454', 0.18, 'info'],
      ['system.slice', '94', '627', 0.08, 'secondary'],
      ['cadence', '2', '420', 0.05, 'info'],
    ];
    duckRows.forEach(([grv, p, mb, ratio, fg], i) => {
      const y = 15 + i;
      g.put(2, y, grv, { fg: fg === 'ok' ? 'ok' : 'ink', bold: i === 0 });
      g.put(22, y, '│', { fg: 'border' });
      g.putRight(32, y, p, { fg: 'secondary' });
      g.put(34, y, '│', { fg: 'border' });
      g.putRight(48, y, mb, { fg: 'ink' });
      g.put(50, y, '│', { fg: 'border' });
      g.fracBar(52, y, 28, ratio, fg, { bg: 'ground', trackFg: 'border' });
      g.put(82, y, `${Math.round(ratio * 100)}%`, { fg: 'muted' });
    });

    g.put(1, 21, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 21, '▏', { fg: 'focus' });
    return g;
  }

  window.COLLET_PLATES = window.COLLET_PLATES || {};
  window.COLLET_PLATES.seam = {
    drawSeamS1,
    drawSeamS2,
    drawSeamS3Hex,
    drawSeamS3Json,
    drawSeamS3Table,
  };
})();

/* reel look-plates — Zero-Emulation OSC 133 PTY Transcript Relay & tmpfs Ring (RFC-0013 · M9)
 * reel has ZERO TUI of its own; every plate demonstrates pure Unix pipe composition into seam & stride pick.
 */

(function () {
  function paintPromptLine1Kiln(g, row, opts = {}) {
    const isErr = opts.exitCode && opts.exitCode !== 0;
    let x = 1;
    if (isErr) {
      const badge = ` ${opts.exitCode} `;
      x = g.put(x, row, badge, { fg: 'onDanger', bg: 'danger', bold: true });
    } else {
      x = g.put(x, row, ' TAREK ', { fg: 'onFocus', bg: 'focus', bold: true });
    }
    x += 1;
    x = g.put(x, row, '~/workspace/', { fg: 'muted' });
    x = g.put(x, row, 'collet', { fg: 'ink', bold: true });
    if (opts.subpath) {
      x = g.put(x, row, opts.subpath, { fg: 'secondary' });
    }
    x += 2;
    x = g.put(x, row, opts.branch || 'main', { fg: 'warn' });
    x = g.put(x, row, opts.gitMarks || ' +2 ~1', { fg: 'focus' });
    x += 2;
    x = g.put(x, row, ' rust-1.98 ', { fg: 'ok', bg: 'raised' });
    x += 1;
    g.put(x, row, opts.reelTag || 'reel:#42', { fg: 'info' });

    const dur = opts.duration || '1.4s';
    const clk = opts.clock || '18:48';
    const rightCol = g.cols - 2;
    const clkStart = rightCol - clk.length;
    const dotStart = clkStart - 3;
    const durStart = dotStart - dur.length;
    g.put(durStart, row, dur, { fg: isErr ? 'danger' : 'muted' });
    g.put(dotStart, row, ' · ', { fg: 'border' });
    g.put(clkStart, row, clk, { fg: 'faint' });
  }

  // Paint a cargo test transcript line with optional intraline emphasis & subtle status colorization
  function paintTestLine(g, col, row, text, maxWidth, bg, kind, emphRanges = [], wordBg = bg) {
    const clipped = text.length > maxWidth ? text.slice(0, Math.max(0, maxWidth - 1)) + '›' : text;
    const chars = Array.from(clipped);
    const fgs = new Array(chars.length).fill(kind === 'ctx' ? 'secondary' : 'ink');
    const bgs = new Array(chars.length).fill(bg);
    const bolds = new Array(chars.length).fill(false);

    // Subtle semantic highlights on test lines
    const okIdx = clipped.lastIndexOf(' ... ok');
    if (okIdx >= 0) {
      for (let i = okIdx + 5; i < okIdx + 7 && i < chars.length; i++) {
        fgs[i] = 'ok';
        bolds[i] = true;
      }
    }
    const failIdx = clipped.lastIndexOf(' ... FAILED');
    if (failIdx >= 0) {
      for (let i = failIdx + 5; i < failIdx + 11 && i < chars.length; i++) {
        fgs[i] = 'danger';
        bolds[i] = true;
      }
    }
    if (clipped.startsWith('test ')) {
      for (let i = 0; i < 4 && i < chars.length; i++) fgs[i] = 'muted';
    }
    if (clipped.startsWith('---- ') || clipped.startsWith('failures:')) {
      for (let i = 0; i < chars.length; i++) {
        fgs[i] = 'danger';
        bolds[i] = clipped.startsWith('failures:');
      }
    }
    if (clipped.startsWith('  left:') || clipped.startsWith(' right:')) {
      for (let i = 0; i < 7 && i < chars.length; i++) fgs[i] = 'muted';
    }
    if (clipped.startsWith('running ')) {
      for (let i = 0; i < chars.length; i++) fgs[i] = 'muted';
    }

    // Intraline emphasis ranges
    for (const [s, e] of emphRanges) {
      for (let i = s; i < Math.min(e, chars.length); i++) {
        bgs[i] = wordBg;
        fgs[i] = 'ink';
        bolds[i] = true;
      }
    }

    for (let i = 0; i < chars.length; i++) {
      g.setCell(col + i, row, chars[i], {
        fg: fgs[i],
        bg: bgs[i],
        bold: bolds[i],
      });
    }
  }

  // Study L1 — Zero-Re-Run Diff: seam <(reel out -2) <(reel out -1) (128x28)
  function drawReelL1DiffRuns() {
    const g = new TerminalGrid(128, 28, 'ground', 'ink');

    // Row 0: Collet Wada masthead
    g.fillRow(0, 'surface');
    g.put(0, 0, ' SEAM ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(8, 0, 'reel out -2 ↔ reel out -1', { fg: 'ink', bg: 'surface', bold: true });
    g.put(35, 0, '· ProcessSub · 0 re-runs', { fg: 'faint', bg: 'surface' });
    g.put(82, 0, ' Split ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(90, 0, 'Unified', { fg: 'muted', bg: 'surface' });
    g.putRight(126, 0, 'seq #41 → #42 · +2 −11', { fg: 'secondary', bg: 'surface' });

    // Row 1: Hairline
    g.put(0, 1, '─'.repeat(128), { fg: 'border', bg: 'ground' });

    // Split geometry: left 63 cols (0..62), divider │ at col 63, right 64 cols (64..127)
    const leftW = 63;
    const divCol = 63;
    const rightX = 64;
    const rightW = 64;

    // Row 2: Dual pane headers
    g.fillRect(0, 2, leftW, 1, 'surface');
    g.put(1, 2, ' ✗ 101 ', { fg: 'onDanger', bg: 'danger', bold: true });
    g.put(9, 2, 'reel out -2', { fg: 'ink', bg: 'surface', bold: true });
    g.put(21, 2, '· seq #41 · 1.48s', { fg: 'muted', bg: 'surface' });
    g.putRight(61, 2, 'cargo test', { fg: 'secondary', bg: 'surface' });

    g.put(divCol, 2, '│', { fg: 'border', bg: 'surface' });

    g.fillRect(rightX, 2, rightW, 1, 'surface');
    g.put(rightX + 1, 2, ' ✓ 0 ', { fg: 'onFocus', bg: 'ok', bold: true });
    g.put(rightX + 7, 2, 'reel out -1', { fg: 'ink', bg: 'surface', bold: true });
    g.put(rightX + 19, 2, '· seq #42 · 1.41s', { fg: 'muted', bg: 'surface' });
    g.putRight(126, 2, 'cargo test', { fg: 'secondary', bg: 'surface' });

    // Row 3: Hunk banner
    g.fillRow(3, 'hunkBg');
    g.put(0, 3, '▌', { fg: 'focus', bg: 'hunkBg' });
    g.put(2, 3, '@@ -12,21 +12,12 @@', { fg: 'info', bg: 'hunkBg', bold: true });
    g.put(23, 3, 'running 21 tests · collet-term (unit)', { fg: 'secondary', bg: 'hunkBg' });
    g.putRight(126, 3, 'hunk 1/1 · streamed from tmpfs ring', { fg: 'muted', bg: 'hunkBg' });

    const splitRows = [
      {
        l: { no: 12, sign: ' ', text: 'running 21 tests', kind: 'ctx' },
        r: { no: 12, sign: ' ', text: 'running 21 tests', kind: 'ctx' },
      },
      {
        l: { no: 13, sign: ' ', text: 'test cell::tests::clamps_wide_glyph ... ok', kind: 'ctx' },
        r: { no: 13, sign: ' ', text: 'test cell::tests::clamps_wide_glyph ... ok', kind: 'ctx' },
      },
      {
        l: { no: 14, sign: ' ', text: 'test cell::tests::preserves_sgr_reset ... ok', kind: 'ctx' },
        r: { no: 14, sign: ' ', text: 'test cell::tests::preserves_sgr_reset ... ok', kind: 'ctx' },
      },
      {
        l: { no: 15, sign: ' ', text: 'test osc133::tests::bounds_ring_bytes ... ok', kind: 'ctx' },
        r: { no: 15, sign: ' ', text: 'test osc133::tests::bounds_ring_bytes ... ok', kind: 'ctx' },
      },
      {
        l: { no: 16, sign: ' ', text: 'test osc133::tests::skips_alt_screen ... ok', kind: 'ctx' },
        r: { no: 16, sign: ' ', text: 'test osc133::tests::skips_alt_screen ... ok', kind: 'ctx' },
      },
      {
        l: { no: 17, sign: ' ', text: 'test palette::tests::wada_263_contrast ... ok', kind: 'ctx' },
        r: { no: 17, sign: ' ', text: 'test palette::tests::wada_263_contrast ... ok', kind: 'ctx' },
      },
      {
        l: { no: 18, sign: '-', text: 'test parse_ansi ... FAILED', kind: 'del', emph: [[20, 26]] },
        r: { no: 18, sign: '+', text: 'test parse_ansi ... ok', kind: 'add', emph: [[20, 22]] },
      },
      {
        l: { no: 19, sign: ' ', text: 'test parse_ansi_sgr256 ... ok', kind: 'ctx' },
        r: { no: 19, sign: ' ', text: 'test parse_ansi_sgr256 ... ok', kind: 'ctx' },
      },
      {
        l: { no: 20, sign: ' ', text: 'test parse_csi_cursor ... ok', kind: 'ctx' },
        r: { no: 20, sign: ' ', text: 'test parse_csi_cursor ... ok', kind: 'ctx' },
      },
      {
        l: { no: 21, sign: ' ', text: '', kind: 'ctx' },
        r: { no: 21, sign: ' ', text: '', kind: 'ctx' },
      },
      {
        l: { no: 22, sign: '-', text: 'failures:', kind: 'del' },
        r: null,
      },
      {
        l: { no: 23, sign: '-', text: '---- parse_ansi stdout ----', kind: 'del' },
        r: null,
      },
      {
        l: { no: 24, sign: '-', text: "thread 'parse_ansi' panicked at src/ansi.rs:142:9:", kind: 'del', emph: [[32, 49]] },
        r: null,
      },
      {
        l: { no: 25, sign: '-', text: 'assertion `left == right` failed', kind: 'del' },
        r: null,
      },
      {
        l: { no: 26, sign: '-', text: '  left: SgrAttr::Bold', kind: 'del', emph: [[8, 21]] },
        r: null,
      },
      {
        l: { no: 27, sign: '-', text: ' right: SgrAttr::Reset', kind: 'del', emph: [[8, 22]] },
        r: null,
      },
      {
        l: { no: 28, sign: '-', text: '', kind: 'del' },
        r: null,
      },
      {
        l: { no: 29, sign: '-', text: 'failures:', kind: 'del' },
        r: null,
      },
      {
        l: { no: 30, sign: '-', text: '    parse_ansi', kind: 'del' },
        r: null,
      },
      {
        l: { no: 31, sign: ' ', text: '', kind: 'ctx' },
        r: { no: 22, sign: ' ', text: '', kind: 'ctx' },
      },
      {
        l: { no: 32, sign: '-', text: 'test result: FAILED. 20 passed; 1 failed; 0 ignored', kind: 'del', emph: [[13, 40]] },
        r: { no: 23, sign: '+', text: 'test result: ok. 21 passed; 0 failed; 0 ignored', kind: 'add', emph: [[13, 36]] },
      },
    ];

    const paintHalf = (x0, w, rowY, item) => {
      if (!item) {
        g.fillRect(x0, rowY, w, 1, 'cursorline');
        g.put(x0 + 4, rowY, '·', { fg: 'border', bg: 'cursorline' });
        return;
      }
      const bg = item.kind === 'del' ? 'diffDelBg' : item.kind === 'add' ? 'diffAddBg' : 'ground';
      const wordBg = item.kind === 'del' ? 'diffDelWordBg' : item.kind === 'add' ? 'diffAddWordBg' : 'ground';
      const signFg = item.kind === 'del' ? 'danger' : item.kind === 'add' ? 'ok' : 'faint';
      g.fillRect(x0, rowY, w, 1, bg);
      g.putRight(x0 + 4, rowY, String(item.no), { fg: item.kind === 'ctx' ? 'faint' : signFg, bg });
      g.put(x0 + 5, rowY, item.sign, { fg: signFg, bg, bold: item.kind !== 'ctx' });
      paintTestLine(g, x0 + 7, rowY, item.text, w - 8, bg, item.kind, item.emph || [], wordBg);
    };

    splitRows.forEach((sr, i) => {
      const y = 4 + i;
      paintHalf(0, leftW, y, sr.l);
      g.put(divCol, y, '│', { fg: 'border', bg: 'ground' });
      paintHalf(rightX, rightW, y, sr.r);
    });

    // Row 25: Subtle hairline separating viewport from invocation ribbon
    g.put(0, 25, '─'.repeat(128), { fg: 'border', bg: 'ground' });

    // Row 26: Command provenance line
    g.put(2, 26, 'PIPE', { fg: 'focus', bold: true });
    g.put(8, 26, 'seam <(reel out -2) <(reel out -1)', { fg: 'ink' });
    g.putRight(126, 26, 'seq #41 (1.4K) ↔ seq #42 (0.8K) · 0 re-runs · 0.3 ms', { fg: 'muted' });

    // Row 27: Keycap rail
    g.keycapBar(
      27,
      [
        ['n/p', 'hunk'],
        ['s', 'unified'],
        ['/', 'find'],
        ['l', 'locations'],
        ['y', 'yank'],
        ['q', 'quit'],
      ],
      'tmpfs ring · /run/user/1000/reel/s-4821',
    );

    return g;
  }

  // Study L2 — Last Output -> Locations -> $EDITOR: reel locs | stride pick --jsonl --show path,line,text (116x22)
  function drawReelL2LocsPick() {
    const g = new TerminalGrid(116, 22, 'ground', 'ink');

    // Scrollback context: compiler + Lean proof diagnostics printed moments ago
    g.put(1, 0, '▸ ', { fg: 'faint' });
    g.put(3, 0, 'cargo check --workspace && lake build', { fg: 'muted' });
    g.put(1, 1, 'error[E0308]', { fg: 'danger', bold: true });
    g.put(13, 1, ': mismatched types — expected `SgrAttr`, found `u8`', { fg: 'ink' });
    g.put(3, 2, '--> ', { fg: 'info' });
    g.putPath(7, 2, 'crates/collet-term/src/ansi.rs:142:9', { dirFg: 'muted', baseFg: 'secondary' });

    g.put(1, 3, 'warning', { fg: 'warn', bold: true });
    g.put(8, 3, ': unused variable: `osc_end`', { fg: 'secondary' });
    g.put(3, 4, '--> ', { fg: 'info' });
    g.putPath(7, 4, 'crates/collet-reel/src/ring.rs:88:13', { dirFg: 'muted', baseFg: 'secondary' });

    g.putPath(1, 5, 'lean/Collet/Reel.lean:64:4', { dirFg: 'muted', baseFg: 'secondary' });
    g.put(27, 5, ': ', { fg: 'faint' });
    g.put(29, 5, 'error', { fg: 'danger', bold: true });
    g.put(34, 5, ': unsolved goals (ring_bound_holds)', { fg: 'muted' });

    // Kiln-stamp prompt after non-zero exit 101
    paintPromptLine1Kiln(g, 7, { exitCode: 101, duration: '0.9s', clock: '18:46', reelTag: 'reel:#41' });

    // Command line piping reel locs -> stride pick -> $EDITOR
    g.put(1, 8, '▸ ', { fg: 'focus', bold: true });
    let x = 3;
    x = g.put(x, 8, 'reel ', { fg: 'ok' });
    x = g.put(x, 8, 'locs ', { fg: 'ink' });
    x = g.put(x, 8, '| ', { fg: 'synOp' });
    x = g.put(x, 8, 'stride ', { fg: 'ok' });
    x = g.put(x, 8, 'pick ', { fg: 'ink' });
    x = g.put(x, 8, '--jsonl --show ', { fg: 'info' });
    x = g.put(x, 8, 'path,line,text ', { fg: 'synConst' });
    x = g.put(x, 8, '| ', { fg: 'synOp' });
    x = g.put(x, 8, 'xargs ', { fg: 'ok' });
    g.put(x, 8, '$EDITOR', { fg: 'warn' });

    // Rounded non-alt-screen InlineDrawer card (cols 2..113, width 112, rows 10..21)
    const bx = 2;
    const bw = 112;
    const by = 10;
    const bh = 12;
    g.fillRect(bx, by, bw, bh, 'surface');

    // Top border with title
    g.put(bx, by, '╭─ ', { fg: 'border', bg: 'surface' });
    const tEnd = g.put(bx + 3, by, 'stride pick', { fg: 'ink', bg: 'surface', bold: true });
    const sEnd = g.put(tEnd, by, ' · reel locs (seq #41) ', { fg: 'muted', bg: 'surface' });
    const cntTxt = ' 1 / 5 ';
    const rLen = bx + bw - 1 - sEnd - cntTxt.length;
    g.put(sEnd, by, '─'.repeat(Math.max(0, rLen)), { fg: 'border', bg: 'surface' });
    g.put(sEnd + rLen, by, cntTxt, { fg: 'secondary', bg: 'surface' });
    g.put(bx + bw - 1, by, '╮', { fg: 'border', bg: 'surface' });

    for (let r = by + 1; r < by + bh - 1; r++) {
      g.put(bx, r, '│', { fg: 'border', bg: 'surface' });
      g.put(bx + bw - 1, r, '│', { fg: 'border', bg: 'surface' });
    }

    // Filter row inside card (row 11)
    g.put(bx + 2, by + 1, '❯ ', { fg: 'focus', bg: 'surface', bold: true });
    g.put(bx + 4, by + 1, '▏', { fg: 'focus', bg: 'surface' });
    g.put(bx + 6, by + 1, 'filter path · line · diagnostic', { fg: 'faint', bg: 'surface', italic: true });
    g.putRight(bx + bw - 3, by + 1, ' collet.loc.v1 · 0.2 ms ', { fg: 'ok', bg: 'raised', bold: true });

    // Divider (row 12)
    g.put(bx, by + 2, '├' + '─'.repeat(bw - 2) + '┤', { fg: 'border', bg: 'surface' });

    const locs = [
      { path: 'crates/collet-term/src/ansi.rs', lc: '142:9', sev: 'error[E0308]', sevFg: 'danger', msg: 'mismatched types: expected SgrAttr', sel: true },
      { path: 'crates/collet-term/src/ansi.rs', lc: '198:21', sev: 'note        ', sevFg: 'info', msg: 'expected enum `SgrAttr`, found `u8`' },
      { path: 'crates/collet-reel/src/ring.rs', lc: '88:13', sev: 'warning     ', sevFg: 'warn', msg: 'unused variable: `osc_end`' },
      { path: 'lean/Collet/Reel.lean', lc: '64:4', sev: 'error       ', sevFg: 'danger', msg: 'unsolved goals (ring_bound_holds)' },
      { path: 'crates/collet-reel/src/osc133.rs', lc: '47:5', sev: 'warning     ', sevFg: 'warn', msg: 'dead code: fn flush_alt_marker' },
    ];

    locs.forEach((loc, idx) => {
      const y = by + 3 + idx;
      const bg = loc.sel ? 'selection' : 'surface';
      if (loc.sel) {
        g.fillRect(bx + 1, y, bw - 2, 1, bg);
        g.put(bx + 2, y, '▌', { fg: 'focus', bg });
      }
      g.putPath(bx + 4, y, loc.path, {
        bg,
        dirFg: loc.sel ? 'secondary' : 'muted',
        baseFg: loc.sel ? 'ink' : 'secondary',
        bold: Boolean(loc.sel),
      });
      g.putRight(bx + 46, y, `:${loc.lc}`, { fg: loc.sel ? 'info' : 'muted', bg, bold: loc.sel });
      g.put(bx + 49, y, loc.sev, { fg: loc.sevFg, bg, bold: loc.sel || loc.sevFg === 'danger' });
      g.put(bx + 63, y, loc.msg, { fg: loc.sel ? 'ink' : 'muted', bg, maxWidth: bw - 65 });
    });

    // Divider (row 18)
    g.put(bx, by + 8, '├' + '─'.repeat(bw - 2) + '┤', { fg: 'border', bg: 'surface' });

    // Direct $EDITOR handoff line (row 19)
    g.put(bx + 2, by + 9, 'exec → ', { fg: 'muted', bg: 'surface' });
    g.put(bx + 9, by + 9, '$EDITOR +142:9 crates/collet-term/src/ansi.rs', { fg: 'ok', bg: 'surface', bold: true });
    g.putRight(bx + bw - 3, by + 9, 'zero retyping · OSC 133 #41', { fg: 'faint', bg: 'surface' });

    // Keycap footer (row 20)
    const fy = by + 10;
    let fx = bx + 2;
    const keys = [['↵', 'open in $EDITOR'], ['Tab', 'multi-pick'], ['^Y', 'yank path:line'], ['Esc', 'cancel']];
    for (const [k, lbl] of keys) {
      g.put(fx, fy, ` ${k} `, { fg: 'focus', bg: 'raised', bold: true });
      fx += Array.from(k).length + 2;
      g.put(fx, fy, ` ${lbl}`, { fg: 'muted', bg: 'surface' });
      fx += Array.from(lbl).length + 3;
    }
    g.putRight(bx + bw - 3, fy, '5 locs · stdin JSONL', { fg: 'faint', bg: 'surface' });

    // Bottom border (row 21)
    g.put(bx, by + bh - 1, '╰' + '─'.repeat(bw - 2) + '╯', { fg: 'border', bg: 'surface' });

    return g;
  }

  // Study L3 — Session Transcript Ring: reel list --jsonl | stride pick ... | reel out --stdin-jsonl | seam (120x24)
  function drawReelL3RingBrowse() {
    const g = new TerminalGrid(120, 24, 'ground', 'ink');

    // Scrollback line above prompt
    g.put(1, 0, 'test result: ', { fg: 'muted' });
    g.put(14, 0, 'ok', { fg: 'ok', bold: true });
    g.put(16, 0, '. 21 passed; 0 failed; 0 ignored; finished in 1.41s', { fg: 'secondary' });

    // Kiln-stamp prompt
    paintPromptLine1Kiln(g, 2, { duration: '1.4s', clock: '18:48', reelTag: 'reel:#42' });

    // Full Unix composition pipeline on line 3
    g.put(1, 3, '▸ ', { fg: 'focus', bold: true });
    let x = 3;
    x = g.put(x, 3, 'reel ', { fg: 'ok' });
    x = g.put(x, 3, 'list ', { fg: 'ink' });
    x = g.put(x, 3, '--jsonl ', { fg: 'info' });
    x = g.put(x, 3, '| ', { fg: 'synOp' });
    x = g.put(x, 3, 'stride ', { fg: 'ok' });
    x = g.put(x, 3, 'pick ', { fg: 'ink' });
    x = g.put(x, 3, '--jsonl --show ', { fg: 'info' });
    x = g.put(x, 3, 'seq,exit,dur,bytes,cmd ', { fg: 'synConst' });
    x = g.put(x, 3, '| ', { fg: 'synOp' });
    x = g.put(x, 3, 'reel ', { fg: 'ok' });
    x = g.put(x, 3, 'out ', { fg: 'ink' });
    x = g.put(x, 3, '--stdin-jsonl ', { fg: 'info' });
    x = g.put(x, 3, '| ', { fg: 'synOp' });
    g.put(x, 3, 'seam', { fg: 'ok' });

    // Non-alt-screen InlineDrawer (rows 5..22, cols 1..118, width 118)
    const dx = 1;
    const dw = 118;
    g.fillRect(dx, 5, dw, 18, 'surface');

    // Row 5: Raised header bar
    g.fillRect(dx, 5, dw, 1, 'raised');
    g.put(dx, 5, '▌', { fg: 'focus', bg: 'raised' });
    g.put(dx + 2, 5, 'stride pick', { fg: 'focus', bg: 'raised', bold: true });
    g.put(dx + 14, 5, '❯ ', { fg: 'muted', bg: 'raised' });
    g.put(dx + 16, 5, '▏', { fg: 'focus', bg: 'raised' });
    g.put(dx + 18, 5, 'filter seq · exit · cmd', { fg: 'faint', bg: 'raised', italic: true });
    g.put(dx + 73, 5, ' collet.reel.v1 ', { fg: 'info', bg: 'surface', bold: true });
    g.putRight(dx + dw - 2, 5, '42 / 42 blocks · 0.3 ms', { fg: 'muted', bg: 'raised' });

    // Row 6: Column header bar
    g.put(dx + 3, 6, 'SEQ', { fg: 'muted', bg: 'surface', bold: true });
    g.put(dx + 10, 6, 'EXIT', { fg: 'muted', bg: 'surface', bold: true });
    g.putRight(dx + 25, 6, 'DUR', { fg: 'muted', bg: 'surface', bold: true });
    g.putRight(dx + 34, 6, 'BYTES', { fg: 'muted', bg: 'surface', bold: true });
    g.put(dx + 37, 6, 'COMMAND', { fg: 'muted', bg: 'surface', bold: true });
    g.putRight(dx + dw - 2, 6, 'AGE', { fg: 'muted', bg: 'surface', bold: true });

    // Row 7: Hairline
    g.put(dx, 7, '─'.repeat(dw), { fg: 'border', bg: 'surface' });

    const blocks = [
      { seq: '#42', ok: true, code: '0', dur: '1.4s', bytes: '4.2K', cmd: 'cargo test --workspace', age: '1m ago', sel: true },
      { seq: '#41', ok: false, code: '101', dur: '0.9s', bytes: '6.8K', cmd: 'cargo check --all-targets', age: '3m ago' },
      { seq: '#40', ok: true, code: '0', dur: '18ms', bytes: '1.1K', cmd: 'git show --stat HEAD', age: '5m ago' },
      { seq: '#39', ok: true, code: '0', dur: '2.1s', bytes: '[alt]', alt: true, cmd: 'gauge', note: '  (alt-screen excluded · Law II)', age: '8m ago' },
      { seq: '#38', ok: true, code: '0', dur: '3.8s', bytes: '11.4K', cmd: 'cargo clippy --all-targets -- -D warnings', age: '12m ago' },
      { seq: '#37', ok: true, code: '0', dur: '42ms', bytes: '2.6K', cmd: 'gauge --ports --jsonl', age: '15m ago' },
      { seq: '#36', ok: true, code: '0', dur: '6.4s', bytes: '840B', cmd: "hyperfine --export-json - 'gauge --summary' 'ps aux'", age: '19m ago' },
      { seq: '#35', ok: true, code: '0', dur: '0.7s', bytes: '[alt]', alt: true, cmd: 'seam git diff HEAD~1..HEAD', note: '  (alt-screen excluded)', age: '24m ago' },
      { seq: '#34', ok: false, code: '1', dur: '0.2s', bytes: '312B', cmd: "rg -n 'osc_133' crates/", age: '31m ago' },
      { seq: '#33', ok: true, code: '0', dur: '1.9s', bytes: '3.9K', cmd: 'cargo test -p collet-reel --test ring_bounds', age: '38m ago' },
      { seq: '#32', ok: true, code: '0', dur: '1.1s', bytes: '2.2K', cmd: 'lake build Collet.Reel', age: '44m ago' },
    ];

    blocks.forEach((b, idx) => {
      const y = 8 + idx;
      const bg = b.sel ? 'selection' : 'surface';
      if (b.sel) {
        g.fillRect(dx, y, dw, 1, bg);
        g.put(dx, y, '▌', { fg: 'focus', bg });
      }
      g.put(dx + 3, y, b.seq, { fg: b.sel ? 'focus' : 'muted', bg, bold: b.sel });
      const exitStr = `${b.ok ? '✓' : '✗'} ${b.code}`;
      g.put(dx + 10, y, exitStr, { fg: b.ok ? 'ok' : 'danger', bg, bold: !b.ok || b.sel });
      g.putRight(dx + 25, y, b.dur, { fg: b.sel ? 'ink' : 'muted', bg });
      g.putRight(dx + 34, y, b.bytes, {
        fg: b.alt ? 'warn' : (b.sel ? 'ink' : 'secondary'),
        bg,
        italic: Boolean(b.alt),
      });

      if (b.alt) {
        const endX = g.put(dx + 37, y, b.cmd, { fg: 'muted', bg, italic: true });
        if (b.note) g.put(endX, y, b.note, { fg: 'faint', bg, italic: true });
      } else {
        g.putCmd(dx + 37, y, b.cmd, 66, {
          bg,
          commFg: b.sel ? 'ink' : 'secondary',
          argFg: b.sel ? 'secondary' : 'muted',
          boldComm: Boolean(b.sel),
        });
      }
      g.putRight(dx + dw - 2, y, b.age, { fg: 'faint', bg });
    });

    // Row 19: Hairline
    g.put(dx, 19, '─'.repeat(dw), { fg: 'border', bg: 'surface' });

    // Row 20: Selected block metadata + pipeline handoff preview
    g.put(dx + 2, 20, 'selected #42', { fg: 'focus', bg: 'surface', bold: true });
    g.put(dx + 16, 20, 'cwd ~/workspace/collet · OSC 133 C→D · 4,284 B raw SGR preserved · stdout → reel out → seam', { fg: 'secondary', bg: 'surface' });

    // Row 21: Bounded tmpfs ring budget telemetry bar
    g.put(dx + 2, 21, 'ring budget ', { fg: 'muted', bg: 'surface' });
    g.fracBar(dx + 15, 21, 22, 0.08, 'ok', { bg: 'surface', trackFg: 'border' });
    g.put(dx + 39, 21, '/run/user/1000/reel/s-4821 · 42 blocks · 2 [alt] skipped · FIFO evicted at cap', { fg: 'faint', bg: 'surface' });

    // Row 22: Raised keycap footer with exact tmpfs/fork telemetry
    g.fillRect(dx, 22, dw, 1, 'raised');
    let fx = dx + 2;
    const keys = [['↵', 'pipe → seam'], ['^D', 'diff vs -1'], ['^L', 'locs'], ['Tab', 'multi'], ['Esc', 'cancel']];
    for (const [k, lbl] of keys) {
      g.put(fx, 22, ` ${k} `, { fg: 'focus', bg: 'surface', bold: true });
      fx += Array.from(k).length + 2;
      g.put(fx, 22, ` ${lbl}`, { fg: 'muted', bg: 'raised' });
      fx += Array.from(lbl).length + 3;
    }
    g.putRight(dx + dw - 2, 22, '0700 tmpfs · 1.2 / 64 MiB · 0 forks', { fg: 'ok', bg: 'raised', bold: true });

    return g;
  }

  window.COLLET_PLATES = window.COLLET_PLATES || {};
  window.COLLET_PLATES.reel = {
    drawReelL1DiffRuns,
    drawReelL2LocsPick,
    drawReelL3RingBrowse,
  };
})();

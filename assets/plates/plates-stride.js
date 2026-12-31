/* stride look-plates — Wada Kiln Stamp + Stage C Interactive States vs Minimal Hairline */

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
    // 3-tone repo path: muted before_root, bold ink repo_name, secondary subpath
    x = g.put(x, row, '~/workspace/', { fg: 'muted' });
    x = g.put(x, row, 'collet', { fg: 'ink', bold: true });
    x = g.put(x, row, opts.subpath || '/crates/collet-proc', { fg: 'secondary' });
    x += 2;
    // Quiet git branch + marks
    x = g.put(x, row, opts.branch || 'main', { fg: 'warn' });
    x = g.put(x, row, opts.gitMarks || ' +2 ~1 ↑1', { fg: 'focus' });
    x += 2;
    // Raised gripsack chip + quiet grove tag
    x = g.put(x, row, ' rust-1.98 ', { fg: 'ok', bg: 'raised' });
    x += 1;
    g.put(x, row, 'grove:alder-dev', { fg: 'info' });

    // Right-aligned duration · clock
    const dur = opts.duration || '1.4s';
    const clk = opts.clock || '18:42';
    const rightCol = g.cols - 2;
    const clkStart = rightCol - clk.length;
    const dotStart = clkStart - 3;
    const durStart = dotStart - dur.length;
    g.put(durStart, row, dur, { fg: isErr ? 'danger' : 'muted' });
    g.put(dotStart, row, ' · ', { fg: 'border' });
    g.put(clkStart, row, clk, { fg: 'faint' });
  }

  // Study R1a — Wada Kiln Stamp + INSERT (▸ bar) + Inline Tab Completion Popup Drawer
  function drawStrideR1InsertTab() {
    const g = new TerminalGrid(114, 23, 'ground', 'ink');

    // Prior quiet output line for realistic scrollback context
    g.put(1, 1, 'test result: ', { fg: 'muted' });
    g.put(14, 1, 'ok', { fg: 'ok', bold: true });
    g.put(16, 1, '. 47 passed; 0 failed; 0 ignored; finished in 1.42s', { fg: 'secondary' });

    // Line 1: Wada Kiln Stamp prompt
    paintPromptLine1Kiln(g, 3, { duration: '1.4s', clock: '18:42' });

    // Line 2: INSERT mode caret ▸ + syntax-highlighted Bash buffer + thin caret ▏ + ghost suffix
    g.put(1, 4, '▸ ', { fg: 'focus', bold: true });
    let x = 3;
    x = g.put(x, 4, 'cargo ', { fg: 'ok' });
    x = g.put(x, 4, 'test ', { fg: 'ink' });
    x = g.put(x, 4, '-p ', { fg: 'info' });
    x = g.put(x, 4, 'collet-proc ', { fg: 'ink' });
    x = g.put(x, 4, '--', { fg: 'secondary' });
    x = g.put(x, 4, '▏', { fg: 'focus', bold: true });
    g.put(x, 4, 'nocapture', { fg: 'faint', italic: true });
    g.putRight(112, 4, 'INS', { fg: 'modeInsert' });

    // Inline Tab Completion Popup Drawer (non-alt-screen, 1-row margin below prompt, Strop rounded card on surface)
    const boxX = 3;
    const boxW = 94;
    const boxY = 6;
    const boxH = 14;
    g.fillRect(boxX, boxY, boxW, boxH, 'surface');

    // Top border with title
    g.put(boxX, boxY, '╭─ ', { fg: 'border', bg: 'surface' });
    const tEnd = g.put(boxX + 3, boxY, 'completions', { fg: 'ink', bg: 'surface', bold: true });
    const sEnd = g.put(tEnd, boxY, ' · cargo test ', { fg: 'muted', bg: 'surface' });
    const countTxt = ' 1 / 18 ';
    const ruleLen = boxX + boxW - 1 - sEnd - countTxt.length;
    g.put(sEnd, boxY, '─'.repeat(Math.max(0, ruleLen)), { fg: 'border', bg: 'surface' });
    g.put(sEnd + ruleLen, boxY, countTxt, { fg: 'secondary', bg: 'surface' });
    g.put(boxX + boxW - 1, boxY, '╮', { fg: 'border', bg: 'surface' });

    for (let r = boxY + 1; r < boxY + boxH - 1; r++) {
      g.put(boxX, r, '│', { fg: 'border', bg: 'surface' });
      g.put(boxX + boxW - 1, r, '│', { fg: 'border', bg: 'surface' });
    }

    const candidates = [
      { flag: '--nocapture', kind: 'flag', desc: 'Do not capture stdout/stderr of passing tests', sel: true },
      { flag: '--all-targets', kind: 'flag', desc: 'Test all targets (lib, bins, examples, tests, benches)' },
      { flag: '--release', kind: 'flag', desc: 'Build test artifacts in release mode with optimizations' },
      { flag: '--lib', kind: 'flag', desc: 'Test only this package’s library unit tests' },
      { flag: '--test <NAME>', kind: 'opt ', desc: 'Test only the specified integration test target' },
      { flag: '--doc', kind: 'flag', desc: 'Test only this library’s documentation examples' },
      { flag: '--no-fail-fast', kind: 'flag', desc: 'Run all tests regardless of individual failures' },
      { flag: '--locked', kind: 'flag', desc: 'Assert that Cargo.lock will remain unchanged' },
    ];

    candidates.forEach((c, idx) => {
      const y = boxY + 2 + idx;
      const bg = c.sel ? 'selection' : 'surface';
      if (c.sel) {
        g.fillRect(boxX + 1, y, boxW - 2, 1, bg);
        g.put(boxX + 2, y, '▌', { fg: 'focus', bg });
      }
      g.put(boxX + 4, y, c.flag.slice(0, 2), { fg: 'focus', bg, bold: true });
      g.put(boxX + 6, y, c.flag.slice(2), { fg: c.sel ? 'ink' : 'secondary', bg, bold: c.sel });
      g.put(boxX + 23, y, c.kind, { fg: c.kind.trim() === 'opt' ? 'warn' : 'info', bg });
      g.put(boxX + 30, y, c.desc, { fg: c.sel ? 'ink' : 'muted', bg, maxWidth: boxW - 33 });
    });

    // Subtle divider & keycap footer inside card
    const divY = boxY + boxH - 3;
    g.put(boxX, divY, '├' + '─'.repeat(boxW - 2) + '┤', { fg: 'border', bg: 'surface' });
    const footY = boxY + boxH - 2;
    g.put(boxX + 2, footY, ' Tab ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(boxX + 8, footY, 'cycle', { fg: 'muted', bg: 'surface' });
    g.put(boxX + 15, footY, ' S-Tab ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(boxX + 23, footY, 'prev', { fg: 'muted', bg: 'surface' });
    g.put(boxX + 29, footY, ' ↵ ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(boxX + 33, footY, 'insert', { fg: 'muted', bg: 'surface' });
    g.put(boxX + 41, footY, ' Esc ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(boxX + 47, footY, 'dismiss', { fg: 'muted', bg: 'surface' });
    g.putRight(boxX + boxW - 3, footY, 'static spec · 0.1 ms', { fg: 'faint', bg: 'surface' });

    g.put(boxX, boxY + boxH - 1, '╰' + '─'.repeat(boxW - 2) + '╯', { fg: 'border', bg: 'surface' });

    return g;
  }

  // Study R1b — NORMAL (NOR ◂ block) + 2D Multiline ┆ Gutter (zero Bash PS2 > lock-in)
  function drawStrideR1Normal2D() {
    const g = new TerminalGrid(114, 21, 'ground', 'ink');

    paintPromptLine1Kiln(g, 2, { duration: '0.8s', clock: '18:43' });

    // Line 1 of 2D multiline buffer: NOR chip + ◂ caret
    g.put(1, 3, ' NOR ', { fg: 'onFocus', bg: 'modeInsert', bold: true });
    g.put(7, 3, '◂ ', { fg: 'modeInsert', bold: true });
    let x = 9;
    x = g.put(x, 3, 'gauge ', { fg: 'ok' });
    x = g.put(x, 3, '--jsonl ', { fg: 'info' });
    x = g.put(x, 3, '--interval ', { fg: 'info' });
    x = g.put(x, 3, '500ms ', { fg: 'synConst' });
    g.put(x, 3, '\\', { fg: 'faint' });

    // Line 2 of 2D multiline buffer: quiet ┆ continuation gutter + subtle cursorline + block cursor on 's' of select
    g.fillRow(4, 'cursorline');
    g.put(5, 4, '┆', { fg: 'focus', bg: 'cursorline' });
    x = 9;
    x = g.put(x, 4, '  | ', { fg: 'synOp', bg: 'cursorline' });
    x = g.put(x, 4, 'jq ', { fg: 'ok', bg: 'cursorline' });
    x = g.put(x, 4, '-r ', { fg: 'info', bg: 'cursorline' });
    x = g.put(x, 4, "'.tasks.processes[] | ", { fg: 'synString', bg: 'cursorline' });
    // Solid Vi Normal block cursor on 's'
    g.put(x, 4, 's', { fg: 'onFocus', bg: 'focus', bold: true });
    x += 1;
    x = g.put(x, 4, 'elect', { fg: 'synString', bg: 'cursorline' });
    // Matching pair highlights on '(' and ')'
    x = g.put(x, 4, '(', { fg: 'ink', bg: 'pair', bold: true });
    x = g.put(x, 4, '.mem.rss_bytes > 500000000', { fg: 'synString', bg: 'cursorline' });
    x = g.put(x, 4, ')', { fg: 'ink', bg: 'pair', bold: true });
    x = g.put(x, 4, "' ", { fg: 'synString', bg: 'cursorline' });
    g.put(x, 4, '\\', { fg: 'faint', bg: 'cursorline' });

    // Line 3 of 2D multiline buffer
    g.put(5, 5, '┆', { fg: 'faint' });
    x = 9;
    x = g.put(x, 5, '  | ', { fg: 'synOp' });
    x = g.put(x, 5, 'seam ', { fg: 'ok' });
    x = g.put(x, 5, '--inline ', { fg: 'info' });
    g.put(x, 5, '--table', { fg: 'info' });

    // Quiet 1-row Vi inline status bar (disappears immediately when submitting)
    g.fillRect(1, 7, 112, 1, 'surface');
    g.put(1, 7, '▌', { fg: 'modeInsert', bg: 'surface' });
    g.put(3, 7, 'NORMAL', { fg: 'modeInsert', bg: 'surface', bold: true });
    g.put(11, 7, 'row 2/3 · col 31', { fg: 'ink', bg: 'surface' });
    g.put(30, 7, '· 2D buffer (no PS2 lock-in)', { fg: 'muted', bg: 'surface' });
    g.putRight(111, 7, "h/j/k/l move · ci' inner · u undo · i insert", { fg: 'faint', bg: 'surface' });

    // Comparison callout showing previous turn above or explanation inside pure cell grid
    g.ruledHeading(1, 10, 112, 'MODE CARET GRAMMAR (DECSCUSR + CELL GLYPH)', '3 modes', { bg: 'ground', metaFg: 'muted' });

    // Row 12: INSERT specimen
    g.put(3, 12, 'INSERT', { fg: 'muted', bold: true });
    g.put(13, 12, '▸ ', { fg: 'focus', bold: true });
    g.put(15, 12, 'cargo test --workspace', { fg: 'ink' });
    g.put(37, 12, '▏', { fg: 'focus', bold: true });
    g.put(40, 12, 'DECSCUSR 6 (steady bar) · copper ▸ caret', { fg: 'muted' });

    // Row 14: NORMAL specimen
    g.put(3, 14, 'NORMAL', { fg: 'modeInsert', bold: true });
    g.put(13, 14, ' NOR ', { fg: 'onFocus', bg: 'modeInsert', bold: true });
    g.put(19, 14, '◂ ', { fg: 'modeInsert', bold: true });
    g.put(21, 14, 'cargo ', { fg: 'ok' });
    g.put(27, 14, 't', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(28, 14, 'est --workspace', { fg: 'ink' });
    g.put(46, 14, 'DECSCUSR 2 (steady block) · Turquoise ◂ caret', { fg: 'muted' });

    // Row 16: VISUAL specimen
    g.put(3, 16, 'VISUAL', { fg: 'modeVisual', bold: true });
    g.put(13, 16, ' VIS ', { fg: 'onFocus', bg: 'modeVisual', bold: true });
    g.put(19, 16, '◂ ', { fg: 'modeVisual', bold: true });
    g.put(21, 16, 'cargo test ', { fg: 'ink' });
    g.put(32, 16, '--workspace', { fg: 'ink', bg: 'selection', bold: true });
    g.put(46, 16, 'Slate selection plane · y yanks via OSC 52', { fg: 'muted' });

    // Row 18: OPERATOR-PENDING specimen
    g.put(3, 18, 'OP-PEND', { fg: 'modePending', bold: true });
    g.put(13, 18, ' d·i ', { fg: 'onFocus', bg: 'modePending', bold: true });
    g.put(19, 18, '◂ ', { fg: 'modePending', bold: true });
    g.put(21, 18, 'waiting for text-object (w / " / \' / ())', { fg: 'secondary', italic: true });

    return g;
  }

  // Study R1c — VISUAL (VIS ◂) + Cinnabar 127 Error Kiln Stamp
  function drawStrideR1VisualErr() {
    const g = new TerminalGrid(114, 17, 'ground', 'ink');

    // Failed command history turn above
    paintPromptLine1Kiln(g, 1, { duration: '0.4s', clock: '18:43' });
    g.put(1, 2, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 2, 'cargo ', { fg: 'ok' });
    g.put(9, 2, 'clipy --all-targets', { fg: 'danger' });
    g.put(1, 3, 'error: ', { fg: 'danger', bold: true });
    g.put(8, 3, 'no such command: `clipy`  (did you mean `clippy`?)', { fg: 'secondary' });

    // New prompt after error: Cinnabar 127 kiln stamp!
    paintPromptLine1Kiln(g, 5, { exitCode: 127, duration: '0.02s', clock: '18:44' });

    // Line 2: VISUAL mode chip + ◂ + Slate selection over typo word `clipy`
    g.put(1, 6, ' VIS ', { fg: 'onFocus', bg: 'modeVisual', bold: true });
    g.put(7, 6, '◂ ', { fg: 'modeVisual', bold: true });
    g.put(9, 6, 'cargo ', { fg: 'ok' });
    g.put(15, 6, 'clipy', { fg: 'ink', bg: 'selection', bold: true });
    g.put(20, 6, ' ', { fg: 'ink' });
    g.put(21, 6, '--all-targets ', { fg: 'info' });
    g.put(35, 6, '-- -D warnings', { fg: 'secondary' });

    // Quiet inline Visual footer
    g.fillRect(1, 8, 112, 1, 'surface');
    g.put(1, 8, '▌', { fg: 'modeVisual', bg: 'surface' });
    g.put(3, 8, 'VISUAL CHAR', { fg: 'modeVisual', bg: 'surface', bold: true });
    g.put(16, 8, '5 chars selected ("clipy")', { fg: 'ink', bg: 'surface' });
    g.putRight(111, 8, 'c change · d delete · y yank OSC 52 · Esc normal', { fg: 'muted', bg: 'surface' });

    // Narrow 48-col degradation proof (Law I: exit code 127 NEVER dropped!)
    g.ruledHeading(1, 11, 112, 'LAW I PRIORITY DEGRADATION (48-COL SPLIT)', 'exit 127 preserved', { bg: 'ground', metaFg: 'danger' });
    g.fillRect(3, 13, 50, 2, 'surface');
    g.put(4, 13, ' 127 ', { fg: 'onDanger', bg: 'danger', bold: true });
    g.put(10, 13, '…/collet/c/collet-proc ', { fg: 'secondary', bg: 'surface' });
    g.put(33, 13, 'main +2~1', { fg: 'warn', bg: 'surface' });
    g.put(4, 14, '▸ ', { fg: 'danger', bg: 'surface', bold: true });
    g.put(6, 14, 'cargo clippy --all-targets▏', { fg: 'ink', bg: 'surface' });
    g.put(56, 13, 'clock → abbrev parent → duration → chips', { fg: 'muted' });
    g.put(56, 14, 'dropped in strict order; exit 127 stays.', { fg: 'secondary' });

    return g;
  }

  // Study R1d — Ctrl-R History / stride pick Inline Drawer (SurfaceMode::InlineDrawer)
  function drawStrideR1Drawer() {
    const g = new TerminalGrid(114, 21, 'ground', 'ink');

    // Live prompt stays anchored above the inline drawer (never clears scrollback!)
    paintPromptLine1Kiln(g, 1, { duration: '1.4s', clock: '18:42' });
    g.put(1, 2, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 2, 'cargo test', { fg: 'muted' });

    // Inline Drawer (non-alt-screen, 1-row breathing space, rows 4..19)
    const dx = 1;
    const dw = 112;
    g.fillRect(dx, 4, dw, 16, 'surface');

    // Header row on raised plane
    g.fillRect(dx, 4, dw, 1, 'raised');
    g.put(dx, 4, '▌', { fg: 'focus', bg: 'raised' });
    g.put(dx + 2, 4, 'stride hist', { fg: 'focus', bg: 'raised', bold: true });
    g.put(dx + 14, 4, '❯ ', { fg: 'muted', bg: 'raised' });
    g.put(dx + 16, 4, 'cargo test', { fg: 'ink', bg: 'raised', bold: true });
    g.put(dx + 26, 4, '▏', { fg: 'focus', bg: 'raised' });

    // Scope & filter pills on right
    g.put(dx + 69, 4, ' cwd ', { fg: 'focus', bg: 'surface', bold: true });
    g.put(dx + 75, 4, ' ok ', { fg: 'ok', bg: 'surface', bold: true });
    g.putRight(dx + dw - 2, 4, '14 / 2,840 · 0.4 ms', { fg: 'muted', bg: 'raised' });

    g.put(dx, 5, '─'.repeat(dw), { fg: 'border', bg: 'surface' });

    const hits = [
      { cmd: 'cargo test --workspace --all-targets', pos: [0, 1, 2, 3, 4, 6, 7, 8, 9], exit: '0', dur: '1.8s', age: '4m ago', sel: true },
      { cmd: 'cargo test -p collet-proc -- --nocapture', pos: [0, 1, 2, 3, 4, 6, 7, 8, 9], exit: '0', dur: '0.6s', age: '11m ago' },
      { cmd: 'cargo test -p collet-diff renders_100k_line_diff', pos: [0, 1, 2, 3, 4, 6, 7, 8, 9], exit: '0', dur: '0.4s', age: '28m ago' },
      { cmd: 'cargo test -p collet-index --test lean_differential', pos: [0, 1, 2, 3, 4, 6, 7, 8, 9], exit: '0', dur: '0.9s', age: '1h ago' },
      { cmd: 'cargo clippy --all-targets -- -D warnings && cargo test', pos: [45, 46, 47, 48, 49, 51, 52, 53, 54], exit: '0', dur: '4.2s', age: '2h ago' },
      { cmd: 'cargo test --doc -p collet-term', pos: [0, 1, 2, 3, 4, 6, 7, 8, 9], exit: '0', dur: '0.3s', age: '3h ago' },
      { cmd: 'cargo test -p collet-proc f6_ports_tab_renders', pos: [0, 1, 2, 3, 4, 6, 7, 8, 9], exit: '0', dur: '0.2s', age: 'yesterday' },
      { cmd: 'cargo test --release --bench diff_bench', pos: [0, 1, 2, 3, 4, 6, 7, 8, 9], exit: '0', dur: '6.1s', age: 'yesterday' },
      { cmd: 'hyperfine "cargo test -p collet-term" | seam --inline', pos: [11, 12, 13, 14, 15, 17, 18, 19, 20], exit: '0', dur: '8.4s', age: '2d ago' },
      { cmd: 'stride history --cwd --ok | rg "cargo test"', pos: [32, 33, 34, 35, 36, 38, 39, 40, 41], exit: '0', dur: '0.01s', age: '3d ago' },
    ];

    hits.forEach((h, idx) => {
      const y = 6 + idx;
      const bg = h.sel ? 'selection' : 'surface';
      if (h.sel) {
        g.fillRect(dx, y, dw, 1, bg);
        g.put(dx, y, '▌', { fg: 'focus', bg });
      }
      const chars = Array.from(h.cmd);
      const posSet = new Set(h.pos);
      for (let i = 0; i < chars.length && i < 82; i++) {
        const hi = posSet.has(i);
        g.setCell(dx + 3 + i, y, chars[i], {
          fg: hi ? 'focus' : (h.sel ? 'ink' : 'secondary'),
          bg,
          bold: hi || h.sel,
        });
      }
      g.putRight(dx + dw - 20, y, `✓ ${h.exit}`, { fg: 'ok', bg });
      g.putRight(dx + dw - 13, y, h.dur, { fg: 'muted', bg });
      g.putRight(dx + dw - 2, y, h.age, { fg: 'faint', bg });
    });

    // Subtle preview of working directory for selected entry
    g.put(dx, 17, '─'.repeat(dw), { fg: 'border', bg: 'surface' });
    g.put(dx + 2, 18, 'cwd  ~/workspace/collet  ·  grove:alder-dev  ·  redacted secrets: 0', { fg: 'faint', bg: 'surface' });

    // Keycap footer on raised plane
    g.fillRect(dx, 19, dw, 1, 'raised');
    let fx = dx + 2;
    const keys = [['↵', 'insert'], ['Alt+↵', 'run'], ['^S', 'scope'], ['^O', 'ok-only'], ['^W', 'del word'], ['Esc', 'cancel']];
    for (const [k, lbl] of keys) {
      g.put(fx, 19, ` ${k} `, { fg: 'focus', bg: 'surface', bold: true });
      fx += Array.from(k).length + 2;
      g.put(fx, 19, ` ${lbl}`, { fg: 'muted', bg: 'raised' });
      fx += Array.from(lbl).length + 3;
    }
    g.putRight(dx + dw - 2, 19, 'SQLite WAL · FTS5', { fg: 'faint', bg: 'raised' });

    return g;
  }

  // Study R2a — Minimal Hairline Prompt (quiet unstamped alternative)
  function drawStrideR2Minimal() {
    const g = new TerminalGrid(114, 21, 'ground', 'ink');

    // Turn 1: Normal command with ultra-clean top hairline rule + embedded timestamp
    g.put(1, 1, '─'.repeat(98), { fg: 'border' });
    g.put(100, 1, ' 1.4s · 18:42', { fg: 'faint' });

    let x = 1;
    x = g.put(x, 2, '~/workspace/', { fg: 'muted' });
    x = g.put(x, 2, 'collet', { fg: 'ink', bold: true });
    x = g.put(x, 2, '/crates/collet-proc', { fg: 'secondary' });
    x = g.put(x, 2, '  ·  ', { fg: 'border' });
    x = g.put(x, 2, 'main', { fg: 'warn' });
    x = g.put(x, 2, ' +2 ~1 ↑1', { fg: 'focus' });
    x = g.put(x, 2, '  ·  ', { fg: 'border' });
    x = g.put(x, 2, 'rust-1.98', { fg: 'ok' });
    x = g.put(x, 2, '  ·  ', { fg: 'border' });
    g.put(x, 2, 'alder-dev', { fg: 'info' });

    g.put(1, 3, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 3, 'cargo ', { fg: 'ok' });
    g.put(9, 3, 'test --workspace', { fg: 'ink' });
    g.put(1, 4, 'test result: ', { fg: 'muted' });
    g.put(14, 4, 'ok', { fg: 'ok', bold: true });
    g.put(16, 4, '. 47 passed; 0 failed; finished in 1.42s', { fg: 'secondary' });

    // Turn 2: Failed command (quiet cinnabar ✗ 127 — no heavy block fill)
    g.put(1, 6, '─'.repeat(97), { fg: 'border' });
    g.put(99, 6, ' 0.02s · 18:44', { fg: 'danger' });

    x = 1;
    x = g.put(x, 7, '✗ 127  ', { fg: 'danger', bold: true });
    x = g.put(x, 7, '~/workspace/', { fg: 'muted' });
    x = g.put(x, 7, 'collet', { fg: 'ink', bold: true });
    x = g.put(x, 7, '/crates/collet-proc', { fg: 'secondary' });
    x = g.put(x, 7, '  ·  ', { fg: 'border' });
    x = g.put(x, 7, 'main', { fg: 'warn' });
    x = g.put(x, 7, ' +2 ~1 ↑1', { fg: 'focus' });

    g.put(1, 8, '▸ ', { fg: 'danger', bold: true });
    g.put(3, 8, 'cargo ', { fg: 'ok' });
    g.put(9, 8, 'clippy --all-targets -- -D warnings', { fg: 'ink' });
    g.put(44, 8, '▏', { fg: 'focus' });

    // Turn 3: Vi Normal multiline with quiet hairline & ◂ Turquoise caret
    g.put(1, 11, '─'.repeat(99), { fg: 'border' });
    g.put(101, 11, ' NOR · 18:45', { fg: 'modeInsert' });

    x = 1;
    x = g.put(x, 12, '~/workspace/', { fg: 'muted' });
    x = g.put(x, 12, 'collet', { fg: 'ink', bold: true });
    x = g.put(x, 12, '  ·  ', { fg: 'border' });
    x = g.put(x, 12, 'main', { fg: 'warn' });
    x = g.put(x, 12, '  ·  ', { fg: 'border' });
    g.put(x, 12, 'alder-dev', { fg: 'info' });

    g.put(1, 13, '◂ ', { fg: 'modeInsert', bold: true });
    g.put(3, 13, 'gauge --jsonl --interval 500ms \\', { fg: 'ink' });
    g.fillRow(14, 'cursorline');
    g.put(1, 14, '┆ ', { fg: 'focus', bg: 'cursorline' });
    g.put(3, 14, "  | jq -r '.tasks.processes[] | ", { fg: 'synString', bg: 'cursorline' });
    g.put(35, 14, 's', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(36, 14, "elect(.mem.rss_bytes > 500000000)' \\", { fg: 'synString', bg: 'cursorline' });
    g.put(1, 15, '┆ ', { fg: 'faint' });
    g.put(3, 15, '  | seam --inline --table', { fg: 'secondary' });

    g.put(1, 18, 'Note: ', { fg: 'muted', bold: true });
    g.put(7, 18, 'Zero solid background chips on line 1 — the full-width hairline rule does all visual turn-separation.', { fg: 'muted' });
    g.put(7, 19, 'Best if you prefer whisper-quiet scrollback where output tables and diffs hold 100% of the visual weight.', { fg: 'faint' });

    return g;
  }

  // Study R2b — Direct Stacked Comparison: Wada Kiln Stamp (R1) vs Minimal Hairline (R2)
  function drawStrideR2Compare() {
    const g = new TerminalGrid(114, 24, 'ground', 'ink');

    // Top half: R1 Wada Kiln Stamp
    g.ruledHeading(1, 1, 112, 'OPTION A · WADA KILN STAMP (R1)', 'high-anchor hanko badge', { active: true, metaFg: 'focus' });

    paintPromptLine1Kiln(g, 3, { duration: '1.4s', clock: '18:42' });
    g.put(1, 4, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 4, 'cargo ', { fg: 'ok' });
    g.put(9, 4, 'test -p collet-proc -- --nocapture', { fg: 'ink' });

    paintPromptLine1Kiln(g, 6, { exitCode: 127, duration: '0.02s', clock: '18:44' });
    g.put(1, 7, '▸ ', { fg: 'danger', bold: true });
    g.put(3, 7, 'cargo ', { fg: 'ok' });
    g.put(9, 7, 'clippy --all-targets', { fg: 'ink' });

    paintPromptLine1Kiln(g, 9, { duration: '0.8s', clock: '18:45' });
    g.put(1, 10, ' NOR ', { fg: 'onFocus', bg: 'modeInsert', bold: true });
    g.put(7, 10, '◂ ', { fg: 'modeInsert', bold: true });
    g.put(9, 10, 'gauge --jsonl | ', { fg: 'ink' });
    g.put(25, 10, 's', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(26, 10, 'eam --inline', { fg: 'ink' });

    // Bottom half: R2 Minimal Hairline
    g.ruledHeading(1, 13, 112, 'OPTION B · MINIMAL HAIRLINE (R2)', 'zero-stamp quiet rhythm', { active: true, metaFg: 'ok' });

    g.put(1, 15, '─'.repeat(98), { fg: 'border' });
    g.put(100, 15, ' 1.4s · 18:42', { fg: 'faint' });
    g.put(1, 16, '~/workspace/', { fg: 'muted' });
    g.put(13, 16, 'collet', { fg: 'ink', bold: true });
    g.put(19, 16, '/crates/collet-proc  ·  ', { fg: 'secondary' });
    g.put(43, 16, 'main', { fg: 'warn' });
    g.put(47, 16, ' +2 ~1 ↑1  ·  ', { fg: 'focus' });
    g.put(61, 16, 'rust-1.98', { fg: 'ok' });
    g.put(70, 16, '  ·  alder-dev', { fg: 'info' });
    g.put(1, 17, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 17, 'cargo ', { fg: 'ok' });
    g.put(9, 17, 'test -p collet-proc -- --nocapture', { fg: 'ink' });

    g.put(1, 19, '─'.repeat(97), { fg: 'border' });
    g.put(99, 19, ' 0.02s · 18:44', { fg: 'danger' });
    g.put(1, 20, '✗ 127  ', { fg: 'danger', bold: true });
    g.put(8, 20, '~/workspace/', { fg: 'muted' });
    g.put(20, 20, 'collet', { fg: 'ink', bold: true });
    g.put(26, 20, '/crates/collet-proc  ·  ', { fg: 'secondary' });
    g.put(50, 20, 'main', { fg: 'warn' });
    g.put(54, 20, ' +2 ~1 ↑1', { fg: 'focus' });
    g.put(1, 21, '▸ ', { fg: 'danger', bold: true });
    g.put(3, 21, 'cargo ', { fg: 'ok' });
    g.put(9, 21, 'clippy --all-targets', { fg: 'ink' });

    g.put(1, 22, '◂ ', { fg: 'modeInsert', bold: true });
    g.put(3, 22, 'gauge --jsonl | ', { fg: 'ink' });
    g.put(19, 22, 's', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(20, 22, 'eam --inline', { fg: 'ink' });
    g.putRight(112, 22, 'NORMAL', { fg: 'modeInsert' });

    return g;
  }

  window.COLLET_PLATES = window.COLLET_PLATES || {};
  window.COLLET_PLATES.stride = {
    drawStrideR1InsertTab,
    drawStrideR1Normal2D,
    drawStrideR1VisualErr,
    drawStrideR1Drawer,
    drawStrideR2Minimal,
    drawStrideR2Compare,
  };
})();

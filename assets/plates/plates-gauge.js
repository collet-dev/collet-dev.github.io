/* gauge look-plates — Sanzo Wada editorial craft (v0.1.0 baseline + Studies G1, G2, G3) */

(function () {
  const PROCS = [
    { pid: 1842, user: 'tarek', grove: 'alder-dev', isGrove: true, cpu: 148.4, heat: 0.93, mem: '1.5G', io: '14.2M', cmd: 'rustc --crate-name collet_proc --edition=2024 -C opt-level=2 src/lib.rs' },
    { pid: 1891, user: 'tarek', grove: 'alder-dev', isGrove: true, cpu: 96.2, heat: 0.62, mem: '1.1G', io: '8.4M', cmd: 'rustc --crate-name collet_diff --edition=2024 -C debuginfo=2 src/lib.rs' },
    { pid: 1840, user: 'tarek', grove: 'alder-dev', isGrove: true, cpu: 28.6, heat: 0.24, mem: '312M', io: '4.1M', cmd: 'cargo test --workspace --all-targets' },
    { pid: 1622, user: 'tarek', grove: 'alder-dev', isGrove: true, cpu: 14.8, heat: 0.14, mem: '1.2G', io: '640K', cmd: 'rust-analyzer --log-file /tmp/ra.log' },
    { pid: 2104, user: 'pg', grove: 'alder-dev', isGrove: true, cpu: 6.4, heat: 0.08, mem: '488M', io: '2.8M', cmd: 'postgres -D /var/lib/postgresql/data -c shared_buffers=256MB' },
    { pid: 2418, user: 'tarek', grove: 'cadence', isGrove: true, cpu: 4.1, heat: 0.06, mem: '284M', io: '128K', cmd: 'lake build Calculus.Laws --jobs 4' },
    { pid: 2490, user: 'tarek', grove: 'cadence', isGrove: true, cpu: 2.3, heat: 0.04, mem: '126M', io: '—', cmd: 'cadence --daily --profile rust-symbols' },
    { pid: 1120, user: 'tarek', grove: 'user-1000', isGrove: false, cpu: 1.9, heat: 0.03, mem: '186M', io: '64K', cmd: 'strop crates/collet-proc/src/view.rs' },
    { pid: 944, user: 'tarek', grove: 'user-1000', isGrove: false, cpu: 1.2, heat: 0.02, mem: '642M', io: '24K', cmd: 'ghostty --gtk-single-instance=true' },
    { pid: 912, user: 'root', grove: 'system', isGrove: false, cpu: 0.6, heat: 0.01, mem: '48M', io: '12K', cmd: 'caddy run --config /etc/caddy/Caddyfile' },
    { pid: 618, user: 'root', grove: 'system', isGrove: false, cpu: 0.4, heat: 0.01, mem: '22M', io: '—', cmd: 'podman system service --time=0 unix:///run/user/1000/podman/podman.sock' },
    { pid: 502, user: 'root', grove: 'system', isGrove: false, cpu: 0.2, heat: 0.0, mem: '14M', io: '4K', cmd: 'systemd-journald' },
    { pid: 410, user: 'tarek', grove: 'user-1000', isGrove: false, cpu: 0.1, heat: 0.0, mem: '11M', io: '—', cmd: 'bash --rcfile ~/.bashrc' },
    { pid: 388, user: 'tarek', grove: 'user-1000', isGrove: false, cpu: 0.1, heat: 0.0, mem: '9.4M', io: '—', cmd: 'gauge --interval 1000' },
    { pid: 291, user: 'dbus', grove: 'system', isGrove: false, cpu: 0.0, heat: 0.0, mem: '6.2M', io: '—', cmd: 'dbus-broker --log 4 --controller 9' },
    { pid: 1, user: 'root', grove: 'system', isGrove: false, cpu: 0.0, heat: 0.0, mem: '12.8M', io: '—', cmd: '/sbin/init splash' },
  ];

  const CORE_LOADS = [0.54, 0.88, 0.46, 0.28, 0.76, 0.62, 0.84, 0.55];
  const SPARK_CHARS = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];
  const sparkFor = ratio => SPARK_CHARS[Math.max(0, Math.min(7, Math.round(ratio * 7)))];

  // Exact faithful reproduction of current collet-proc v0.1.0 view.rs + view_table.rs
  function drawGaugeV010() {
    const g = new TerminalGrid(120, 31, 'ground', 'ink');
    g.fillRow(0, 'surface');
    g.put(0, 0, ' gauge — linux 6.12.9 · alder-workstation (grove: alder-dev) · 1.0s sample', { fg: 'ink', bg: 'surface', bold: true });

    const nCols = 4;
    const rowsNeeded = 2;
    const colW = Math.floor(120 / nCols);
    const barW = 14;
    for (let r = 0; r < rowsNeeded; r++) {
      for (let c = 0; c < nCols; c++) {
        const idx = c * rowsNeeded + r;
        const x = c * colW + 1;
        const val = CORE_LOADS[idx];
        g.put(x, 1 + r, `CPU${String(idx).padEnd(2, ' ')} `, { fg: 'muted', bold: true });
        g.asciiBar(x + 6, 1 + r, barW, val, val >= 0.5 ? 'focus' : 'ok', { bg: 'ground', trackFg: 'faint' });
        g.put(x + 6 + barW, 1 + r, ` ${(val * 100).toFixed(1).padStart(5)}%`, { fg: 'ink' });
      }
    }

    g.put(1, 3, 'MEM  ', { fg: 'muted', bold: true });
    g.asciiBar(7, 3, 28, 14.8 / 32.0, 'info', { bg: 'ground', trackFg: 'faint' });
    g.put(35, 3, ' 14.8G / 32.0G (cache 6.4G · zram 410M)', { fg: 'ink' });

    g.put(1, 4, 'PSI  ', { fg: 'muted', bold: true });
    g.asciiBar(7, 4, 28, 0.004, 'warn', { bg: 'ground', trackFg: 'faint' });
    g.put(35, 4, ' cpu 0.4% · mem 0.0% · io 0.1%', { fg: 'ink' });

    g.fillRow(5, 'raised');
    const cols = [
      { x: 0, w: 7, lbl: '    PID', sorted: false },
      { x: 8, w: 8, lbl: 'USER', sorted: false },
      { x: 17, w: 16, lbl: 'GROVE / CGROUP', sorted: false },
      { x: 34, w: 7, lbl: 'CPU% ▼', sorted: true },
      { x: 42, w: 7, lbl: 'MEM', sorted: false },
      { x: 50, w: 7, lbl: 'IO/s', sorted: false },
      { x: 58, w: 62, lbl: 'COMMAND', sorted: false },
    ];
    for (const col of cols) {
      g.put(col.x, 5, col.lbl, { fg: col.sorted ? 'focus' : 'secondary', bg: 'raised', bold: true, maxWidth: col.w });
    }

    PROCS.forEach((p, i) => {
      const y = 6 + i;
      const sel = i === 0;
      const bg = sel ? 'selection' : 'ground';
      if (sel) g.fillRow(y, bg);
      const marker = sel ? '▶' : ' ';
      g.put(0, y, `${marker}${String(p.pid).padStart(6)}`, { fg: sel ? 'focus' : 'ink', bg, bold: sel });
      g.put(8, y, p.user, { fg: 'ink', bg, bold: sel, maxWidth: 8 });
      g.put(17, y, p.grove, { fg: p.isGrove ? 'ok' : 'ink', bg, bold: sel, maxWidth: 16 });
      g.put(34, y, p.cpu.toFixed(1).padStart(6), { fg: p.cpu >= 25 ? 'focus' : 'ink', bg, bold: sel || p.cpu >= 25 });
      g.put(42, y, p.mem.padStart(6), { fg: 'ink', bg, bold: sel });
      g.put(50, y, p.io.padStart(6), { fg: 'ink', bg, bold: sel });
      g.put(58, y, p.cmd, { fg: 'ink', bg, bold: sel, maxWidth: 61 });
    });

    g.fillRow(30, 'surface');
    g.put(
      0,
      30,
      ' / filter  F5 tree  F6 ports  G groves  g my-grove  H threads  P/M/I sort  k/F9 signal  Enter inspect  Space freeze │ 184 tasks · 2 groves · 0.3 ms',
      { fg: 'secondary', bg: 'surface', maxWidth: 120 },
    );
    return g;
  }

  // Study G1 — Broadsheet Editorial Instrument (Sanzo Wada Plate 263 craft, NOT htop)
  function drawGaugeG1(variant = 'default') {
    const g = new TerminalGrid(120, 31, 'ground', 'ink');

    // Row 0: Masthead with Wada hanko stamp + quiet host & view tabs
    g.fillRow(0, 'surface');
    g.put(0, 0, ' GAUGE ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(9, 0, 'workstation', { fg: 'ink', bg: 'surface', bold: true });
    g.put(21, 0, '· up 1d 14h · load 1.42 1.18 0.96', { fg: 'muted', bg: 'surface' });
    g.put(78, 0, ' Procs ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(86, 0, 'Tree', { fg: 'muted', bg: 'surface' });
    g.put(92, 0, 'Groves', { fg: 'muted', bg: 'surface' });
    g.put(100, 0, 'Ports', { fg: 'muted', bg: 'surface' });
    g.putRight(118, 0, '● 1.0s', { fg: 'ok', bg: 'surface' });

    // Rows 1..6: Recessed 2-folio telemetry horizon on surface plane
    g.fillRect(0, 1, 120, 6, 'surface');
    g.put(0, 1, '─'.repeat(120), { fg: 'border', bg: 'surface' });

    // Left Folio — Compute: editorial verdict + stacked usr/sys/io bar + 8-core equalizer
    g.put(2, 2, 'COMPUTE', { fg: 'muted', bg: 'surface', bold: true });
    g.put(11, 2, '61.8%', { fg: 'ink', bg: 'surface', bold: true });
    g.put(18, 2, 'alder-dev · 5/8 cores', { fg: 'secondary', bg: 'surface' });
    g.putRight(58, 2, '54°C · 4.2GHz', { fg: 'faint', bg: 'surface' });

    // Stacked proportional CPU composition bar (56 cols: usr=ok, sys=info, io=warn, idle=border)
    g.stackedBar(2, 3, 56, [
      { ratio: 0.512, fg: 'ok' },
      { ratio: 0.089, fg: 'info' },
      { ratio: 0.017, fg: 'warn' },
    ], { bg: 'surface', trackFg: 'border' });

    // Legend directly under composition strip
    g.put(2, 4, '▪', { fg: 'ok', bg: 'surface' });
    g.put(4, 4, 'usr 51%', { fg: 'secondary', bg: 'surface' });
    g.put(13, 4, '▪', { fg: 'info', bg: 'surface' });
    g.put(15, 4, 'sys 9%', { fg: 'secondary', bg: 'surface' });
    g.put(23, 4, '▪', { fg: 'warn', bg: 'surface' });
    g.put(25, 4, 'io 2%', { fg: 'secondary', bg: 'surface' });
    g.putRight(58, 4, 'PSI cpu 0.4% · io 0.1%', { fg: 'muted', bg: 'surface' });

    // 8-core vertical equalizer ribbon (musical, scannable, zero ASCII brackets!)
    g.put(2, 5, 'CORES', { fg: 'faint', bg: 'surface' });
    for (let i = 0; i < 8; i++) {
      const x = 9 + i * 6;
      const v = CORE_LOADS[i];
      const fg = v >= 0.8 ? 'focus' : v >= 0.65 ? 'warn' : 'ok';
      g.put(x, 5, sparkFor(v), { fg, bg: 'surface' });
      g.put(x + 1, 5, String(Math.round(v * 100)).padStart(2), { fg: v >= 0.8 ? 'focus' : 'secondary', bg: 'surface' });
      g.put(x + 3, 5, '%', { fg: 'faint', bg: 'surface' });
    }
    g.put(2, 6, '1-MIN', { fg: 'faint', bg: 'surface' });
    g.put(9, 6, '▂▃▃▄▅▆▇▇▆▆▅▆▇█▇▆▅▆▇▇▆▅▅▆▇▆▅▆▇▆▅▆▆▅▄▅▆▇▆▅▆▇▆▅▅▆', { fg: 'ok', bg: 'surface', maxWidth: 49 });

    // Center hairline divider
    for (let r = 2; r <= 6; r++) {
      g.put(60, r, '│', { fg: 'border', bg: 'surface' });
    }

    // Right Folio — Memory, Swap & Groves
    g.put(63, 2, 'MEMORY', { fg: 'muted', bg: 'surface', bold: true });
    g.put(71, 2, '14.8 / 32.0 GiB', { fg: 'ink', bg: 'surface', bold: true });
    g.put(88, 2, '46.3%', { fg: 'info', bg: 'surface' });
    g.putRight(118, 2, 'zram 3.1:1', { fg: 'faint', bg: 'surface' });

    // Stacked memory bar (groves=ok, apps=info, cache=synString, free=border)
    g.stackedBar(63, 3, 55, [
      { ratio: 5.0 / 32.0, fg: 'ok' },
      { ratio: 3.4 / 32.0, fg: 'info' },
      { ratio: 6.4 / 32.0, fg: 'synString' },
    ], { bg: 'surface', trackFg: 'border' });

    g.put(63, 4, '▪', { fg: 'ok', bg: 'surface' });
    g.put(65, 4, 'groves 5.0G', { fg: 'secondary', bg: 'surface' });
    g.put(78, 4, '▪', { fg: 'info', bg: 'surface' });
    g.put(80, 4, 'apps 3.4G', { fg: 'secondary', bg: 'surface' });
    g.put(91, 4, '▪', { fg: 'synString', bg: 'surface' });
    g.put(93, 4, 'cache 6.4G', { fg: 'secondary', bg: 'surface' });
    g.putRight(118, 4, 'swp 0.4G', { fg: 'muted', bg: 'surface' });

    g.put(63, 5, 'GROVES', { fg: 'faint', bg: 'surface' });
    g.put(71, 5, '● ', { fg: 'ok', bg: 'surface' });
    g.put(73, 5, 'alder-dev', { fg: 'ok', bg: 'surface', bold: true });
    g.put(83, 5, '5p · 4.6G', { fg: 'muted', bg: 'surface' });
    g.put(95, 5, '● ', { fg: 'info', bg: 'surface' });
    g.put(97, 5, 'cadence', { fg: 'info', bg: 'surface', bold: true });
    g.put(105, 5, '2p · 410M', { fg: 'muted', bg: 'surface' });

    g.put(63, 6, 'DISK  ', { fg: 'faint', bg: 'surface' });
    g.fracBar(71, 6, 14, 0.36, 'secondary', { bg: 'surface', trackFg: 'border' });
    g.put(86, 6, '/ 184/512G', { fg: 'muted', bg: 'surface' });
    g.putRight(118, 6, 'R 18M · W 6M/s', { fg: 'muted', bg: 'surface' });

    // Row 7: Clean breathing hairline between horizon and process ledger
    g.put(0, 7, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    // Row 8: Clean aligned table header (numeric right-aligned, text left-aligned, 2-cell gutters)
    g.putRight(8, 8, 'PID', { fg: 'muted', bold: true });
    g.put(10, 8, 'USER', { fg: 'muted', bold: true });
    g.put(18, 8, 'GROVE', { fg: 'muted', bold: true });
    g.putRight(37, 8, 'CPU% ↓', { fg: 'focus', bold: true });
    g.put(39, 8, 'LOAD', { fg: 'faint', bold: true });
    g.putRight(50, 8, 'MEM', { fg: 'muted', bold: true });
    g.putRight(58, 8, 'IO/s', { fg: 'muted', bold: true });
    g.put(61, 8, 'COMMAND', { fg: 'muted', bold: true });
    g.put(0, 9, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    // Rows 10..25: Process ledger with inline 4-cell micro load bars, quiet grove tags, two-ink command
    PROCS.forEach((p, i) => {
      const y = 10 + i;
      if (y >= 29) return;
      const sel = i === 0;
      const bg = sel ? 'selection' : 'ground';
      if (sel) {
        g.fillRow(y, bg);
        g.put(0, y, '▌', { fg: 'focus', bg });
      }
      g.putRight(8, y, String(p.pid), { fg: sel ? 'ink' : 'muted', bg, bold: sel });
      g.put(10, y, p.user, { fg: sel ? 'ink' : 'secondary', bg, maxWidth: 6 });
      if (p.isGrove) {
        g.put(18, y, '● ', { fg: p.grove === 'cadence' ? 'info' : 'ok', bg });
        g.put(20, y, p.grove, { fg: p.grove === 'cadence' ? 'info' : 'ok', bg, maxWidth: 10 });
      } else {
        g.put(18, y, p.grove, { fg: 'faint', bg, maxWidth: 11 });
      }
      const cpuFg = p.cpu >= 80 ? 'focus' : p.cpu >= 25 ? 'warn' : (sel ? 'ink' : 'secondary');
      g.putRight(37, y, p.cpu.toFixed(1), { fg: cpuFg, bg, bold: sel || p.cpu >= 80 });
      if (p.heat >= 0.02) {
        g.fracBar(39, y, 4, p.heat, cpuFg === 'secondary' ? 'ok' : cpuFg, { bg, trackCh: '·', trackFg: 'border' });
      } else {
        g.put(39, y, '····', { fg: 'border', bg });
      }
      g.putRight(50, y, p.mem, { fg: sel ? 'ink' : 'secondary', bg });
      g.putRight(58, y, p.io, { fg: p.io === '—' ? 'faint' : 'muted', bg });
      g.putCmd(61, y, p.cmd, 58, {
        bg,
        commFg: 'ink',
        argFg: sel ? 'secondary' : 'muted',
        boldComm: sel,
      });
    });

    // Row 30: Strop keycap bar or safe pidfd signal bar
    if (variant === 'signal') {
      g.fillRow(30, 'raised');
      g.put(0, 30, ' SIGNAL ', { fg: 'onFocus', bg: 'focus', bold: true });
      g.put(10, 30, 'PID 1842 · rustc', { fg: 'ink', bg: 'raised', bold: true });
      g.put(27, 30, '(pidfd start 948120)', { fg: 'muted', bg: 'raised' });
      g.put(49, 30, ' 15 TERM ', { fg: 'focus', bg: 'surface', bold: true });
      g.put(60, 30, ' ←/→ ', { fg: 'focus', bg: 'surface', bold: true });
      g.put(66, 30, 'sig', { fg: 'muted', bg: 'raised' });
      g.put(71, 30, ' p ', { fg: 'focus', bg: 'surface', bold: true });
      g.put(75, 30, 'pgid', { fg: 'muted', bg: 'raised' });
      g.put(81, 30, ' c ', { fg: 'focus', bg: 'surface', bold: true });
      g.put(85, 30, 'cgroup.kill', { fg: 'muted', bg: 'raised' });
      g.putRight(118, 30, '↵ send · Esc cancel', { fg: 'secondary', bg: 'raised' });
    } else {
      g.keycapBar(
        30,
        [
          ['/', 'filter'],
          ['F5', 'tree'],
          ['F6', 'ports'],
          ['G', 'groves'],
          ['k', 'signal'],
          ['↵', 'dossier'],
          ['␣', 'freeze'],
          ['q', 'quit'],
        ],
        '184 tasks · 2 groves · 0.3 ms',
      );
    }
    return g;
  }

  // Study G2 — Split Atelier (Process Tree + Live Docked Right-Hand Process Dossier)
  function drawGaugeG2(variant = 'default') {
    const g = new TerminalGrid(120, 31, 'ground', 'ink');

    g.fillRow(0, 'surface');
    g.put(0, 0, ' GAUGE ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(9, 0, 'workstation', { fg: 'ink', bg: 'surface', bold: true });
    g.put(21, 0, '· 16 cores · up 1d 14h · load 1.42', { fg: 'muted', bg: 'surface' });
    g.put(78, 0, 'Procs', { fg: 'muted', bg: 'surface' });
    g.put(85, 0, ' Tree ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(92, 0, 'Groves', { fg: 'muted', bg: 'surface' });
    g.put(100, 0, 'Ports', { fg: 'muted', bg: 'surface' });
    g.putRight(118, 0, '● 1.0s', { fg: 'ok', bg: 'surface' });

    // Compact 2-row high-core ribbon on surface
    g.fillRect(0, 1, 120, 3, 'surface');
    g.put(0, 1, '─'.repeat(120), { fg: 'border', bg: 'surface' });

    g.put(2, 2, 'CPU', { fg: 'muted', bg: 'surface', bold: true });
    g.put(6, 2, '61.8%', { fg: 'ink', bg: 'surface', bold: true });
    g.put(13, 2, '▅▇▄▃▆▅▇▅▂▄▃▆▂▁▃▂', { fg: 'ok', bg: 'surface' });
    g.put(31, 2, '│', { fg: 'border', bg: 'surface' });
    g.put(33, 2, 'MEM', { fg: 'muted', bg: 'surface', bold: true });
    g.stackedBar(37, 2, 16, [
      { ratio: 5.0 / 32.0, fg: 'ok' },
      { ratio: 3.4 / 32.0, fg: 'info' },
      { ratio: 6.4 / 32.0, fg: 'synString' },
    ], { bg: 'surface', trackFg: 'border' });
    g.put(54, 2, '14.8/32G', { fg: 'ink', bg: 'surface' });
    g.put(64, 2, '│', { fg: 'border', bg: 'surface' });
    g.put(66, 2, 'SWP', { fg: 'muted', bg: 'surface', bold: true });
    g.put(70, 2, '0.4/8G', { fg: 'secondary', bg: 'surface' });
    g.put(78, 2, '│', { fg: 'border', bg: 'surface' });
    g.put(80, 2, 'PSI', { fg: 'muted', bg: 'surface', bold: true });
    g.put(84, 2, '0.4 · 0.0 · 0.1%', { fg: 'secondary', bg: 'surface' });
    g.putRight(118, 2, '54°C · 4.2GHz', { fg: 'faint', bg: 'surface' });

    g.put(2, 3, 'GROVES', { fg: 'faint', bg: 'surface' });
    g.put(10, 3, '● alder-dev 4.6G (5p)', { fg: 'ok', bg: 'surface' });
    g.put(34, 3, '● cadence 410M (2p)', { fg: 'info', bg: 'surface' });
    g.put(64, 3, '│', { fg: 'border', bg: 'surface' });
    g.put(66, 3, 'IO  R 18.4M/s · W 6.1M/s · / 36%', { fg: 'muted', bg: 'surface' });

    g.put(0, 4, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    const divX = 73;

    // Left table header
    g.putRight(8, 5, 'PID', { fg: 'muted', bold: true });
    g.putRight(16, 5, 'CPU% ↓', { fg: 'focus', bold: true });
    g.putRight(23, 5, 'MEM', { fg: 'muted', bold: true });
    g.put(25, 5, 'GENEALOGY (F5)', { fg: 'muted', bold: true });
    g.put(0, 6, '─'.repeat(divX), { fg: 'border', bg: 'ground' });

    const treeRows = [
      { pid: 1, cpu: '0.0', mem: '12.8M', prefix: '', comm: 'systemd', args: '/sbin/init splash', grove: false },
      { pid: 618, cpu: '0.4', mem: '22.0M', prefix: '├─ ', comm: 'podman', args: 'system service --time=0', grove: false },
      { pid: 1802, cpu: '0.2', mem: '18.4M', prefix: '│  ├─ ', comm: 'conmon', args: '[grove:alder-dev]', grove: true },
      { pid: 1840, cpu: '28.6', mem: '312M', prefix: '│  │  ├─ ', comm: 'cargo', args: 'test --workspace --all-targets', grove: true },
      { pid: 1842, cpu: '148.4', mem: '1.5G', prefix: '│  │  │  ├─ ', comm: 'rustc', args: '--crate-name collet_proc -C opt-level=2', grove: true, sel: true },
      { pid: 1891, cpu: '96.2', mem: '1.1G', prefix: '│  │  │  └─ ', comm: 'rustc', args: '--crate-name collet_diff -C debuginfo=2', grove: true },
      { pid: 1622, cpu: '14.8', mem: '1.2G', prefix: '│  │  ├─ ', comm: 'rust-analyzer', args: '--log-file /tmp/ra.log', grove: true },
      { pid: 2104, cpu: '6.4', mem: '488M', prefix: '│  │  └─ ', comm: 'postgres', args: '-D /var/lib/postgresql/data', grove: true },
      { pid: 2401, cpu: '0.1', mem: '16.0M', prefix: '│  └─ ', comm: 'conmon', args: '[grove:cadence]', grove: true },
      { pid: 2418, cpu: '4.1', mem: '284M', prefix: '│     ├─ ', comm: 'lake', args: 'build Calculus.Laws --jobs 4', grove: true },
      { pid: 2490, cpu: '2.3', mem: '126M', prefix: '│     └─ ', comm: 'cadence', args: '--daily --profile rust-symbols', grove: true },
      { pid: 944, cpu: '1.2', mem: '642M', prefix: '├─ ', comm: 'ghostty', args: '--gtk-single-instance=true', grove: false },
      { pid: 410, cpu: '0.1', mem: '11.0M', prefix: '│  ├─ ', comm: 'bash', args: '--rcfile ~/.bashrc', grove: false },
      { pid: 1120, cpu: '1.9', mem: '186M', prefix: '│  │  ├─ ', comm: 'strop', args: 'crates/collet-proc/src/view.rs', grove: false },
      { pid: 388, cpu: '0.1', mem: '9.4M', prefix: '│  │  └─ ', comm: 'gauge', args: '--interval 1000', grove: false },
      { pid: 912, cpu: '0.6', mem: '48.0M', prefix: '└─ ', comm: 'caddy', args: 'run --config /etc/caddy/Caddyfile', grove: false },
    ];

    treeRows.forEach((r, i) => {
      const y = 7 + i;
      const bg = r.sel ? 'selection' : 'ground';
      if (r.sel) {
        g.fillRect(0, y, divX, 1, bg);
        g.put(0, y, '▌', { fg: 'focus', bg });
      }
      g.putRight(8, y, String(r.pid), { fg: r.sel ? 'ink' : 'muted', bg, bold: r.sel });
      const cpuN = parseFloat(r.cpu);
      const cpuFg = cpuN >= 80 ? 'focus' : cpuN >= 25 ? 'warn' : (r.sel ? 'ink' : 'secondary');
      g.putRight(16, y, r.cpu, { fg: cpuFg, bg, bold: r.sel || cpuN >= 80 });
      g.putRight(23, y, r.mem, { fg: r.sel ? 'ink' : 'secondary', bg });
      const x1 = g.put(25, y, r.prefix, { fg: 'faint', bg });
      const x2 = g.put(x1, y, r.comm, { fg: r.grove && r.comm === 'conmon' ? 'ok' : 'ink', bg, bold: r.sel });
      const rem = divX - x2 - 2;
      if (rem > 2) {
        const clipped = r.args.length > rem ? r.args.slice(0, rem - 1) + '…' : r.args;
        g.put(x2 + 1, y, clipped, { fg: r.sel ? 'secondary' : 'muted', bg });
      }
    });

    // Right-hand Docked Process Dossier (surface plane, cols 74..119)
    g.fillRect(divX + 1, 5, 120 - divX - 1, 25, 'surface');
    for (let r = 5; r < 30; r++) {
      g.put(divX, r, '│', { fg: 'border', bg: 'ground' });
    }

    const ix = divX + 2;
    const iw = 119 - ix;
    g.ruledHeading(ix, 5, iw, 'DOSSIER · rustc', 'PID 1842', { active: true, bg: 'surface', metaFg: 'focus' });

    // Live 60s CPU history sparkline
    g.put(ix, 7, 'CPU 60s ', { fg: 'muted', bg: 'surface' });
    g.put(ix + 9, 7, '▁▂▃▄▆▇██▇▆▇██▇▆▅▇█▇▆▇███▇', { fg: 'ok', bg: 'surface' });
    g.putRight(118, 7, '148.4%', { fg: 'focus', bg: 'surface', bold: true });

    g.put(ix, 9, 'grove   ', { fg: 'muted', bg: 'surface' });
    g.put(ix + 9, 9, '● alder-dev', { fg: 'ok', bg: 'surface', bold: true });
    g.putRight(118, 9, 'R · 8 thr · ni 0', { fg: 'secondary', bg: 'surface' });

    g.put(ix, 10, 'pidfd   ', { fg: 'muted', bg: 'surface' });
    g.put(ix + 9, 10, 'start 948120 · ppid 1840 · pgid 1840', { fg: 'secondary', bg: 'surface' });
    g.put(ix, 11, 'owner   ', { fg: 'muted', bg: 'surface' });
    g.put(ix + 9, 11, 'tarek (1000) · 47 open fds', { fg: 'secondary', bg: 'surface' });

    g.ruledHeading(ix, 13, iw, 'CGROUP v2', '', { bg: 'surface' });
    g.put(ix, 14, '/user.slice/user-1000.slice/', { fg: 'muted', bg: 'surface' });
    g.put(ix, 15, 'libpod-8f3c1a9e.scope/container', { fg: 'ink', bg: 'surface' });

    g.ruledHeading(ix, 17, iw, 'MEMORY', 'smaps_rollup', { bg: 'surface', metaFg: 'faint' });
    const memRows = [
      ['PSS', '1.42 GiB', 0.72, 'info'],
      ['RSS', '1.50 GiB', 0.76, 'secondary'],
      ['SHR', ' 104 MiB', 0.08, 'muted'],
      ['SWP', '     0 B', 0.0, 'faint'],
    ];
    memRows.forEach(([lbl, val, ratio, fg], idx) => {
      const y = 18 + idx;
      g.put(ix, y, lbl, { fg: 'muted', bg: 'surface' });
      g.put(ix + 5, y, val, { fg: idx === 0 ? 'ink' : 'secondary', bg: 'surface', bold: idx === 0 });
      g.fracBar(ix + 15, y, iw - 15, ratio, fg, { bg: 'surface', trackFg: 'border' });
    });

    g.ruledHeading(ix, 23, iw, 'CMD & FDs', '47 open', { bg: 'surface', metaFg: 'muted' });
    g.put(ix, 24, 'rustc --crate-name collet_proc --edition=2024', { fg: 'secondary', bg: 'surface', maxWidth: iw });
    g.put(ix, 25, 'fd 14  target/debug/deps/libcollet_term.rlib', { fg: 'faint', bg: 'surface', maxWidth: iw });

    // Safe pidfd Signal Dock
    if (variant === 'signal') {
      g.fillRect(divX + 1, 27, 120 - divX - 1, 3, 'raised');
      g.put(divX + 1, 27, '▌', { fg: 'focus', bg: 'raised' });
      g.put(ix + 1, 27, 'PIDFD SIGNAL ARMED', { fg: 'focus', bg: 'raised', bold: true });
      g.putRight(118, 27, ' 15 SIGTERM ', { fg: 'onFocus', bg: 'focus', bold: true });
      g.put(ix + 1, 28, 'verified start_ticks 948120 · zero PID reuse', { fg: 'secondary', bg: 'raised' });
      g.put(ix + 1, 29, '↵ confirm · ←/→ signal · c cgroup.kill', { fg: 'muted', bg: 'raised' });
    } else {
      g.ruledHeading(ix, 27, iw, 'SAFE SIGNAL (pidfd)', 'k / F9', { bg: 'surface', metaFg: 'focus' });
      g.put(ix, 28, 'Target bound to (1842, start 948120).', { fg: 'muted', bg: 'surface' });
      g.put(ix, 29, 'k SIGTERM · p PGID 1840 · c cgroup.kill', { fg: 'secondary', bg: 'surface' });
    }

    g.keycapBar(
      30,
      [
        ['↑/↓', 'select'],
        ['↵', 'toggle dossier'],
        ['k', 'pidfd signal'],
        ['c', 'cgroup.kill'],
        ['F5', 'flat'],
        ['/', 'filter'],
        ['q', 'quit'],
      ],
      'pinned PID 1842 · 0.3 ms',
    );
    return g;
  }

  // Study G3a — Grove Observatory (G grouped view with resource limits & rollups)
  function drawGaugeG3Groves() {
    const g = new TerminalGrid(120, 31, 'ground', 'ink');
    g.fillRow(0, 'surface');
    g.put(0, 0, ' GAUGE ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(9, 0, 'workstation', { fg: 'ink', bg: 'surface', bold: true });
    g.put(21, 0, '· grove observatory · cgroup v2 attribution', { fg: 'muted', bg: 'surface' });
    g.put(78, 0, 'Procs', { fg: 'muted', bg: 'surface' });
    g.put(85, 0, 'Tree', { fg: 'muted', bg: 'surface' });
    g.put(91, 0, ' Groves ', { fg: 'focus', bg: 'raised', bold: true });
    g.put(100, 0, 'Ports', { fg: 'muted', bg: 'surface' });
    g.putRight(118, 0, '● 1.0s', { fg: 'ok', bg: 'surface' });

    g.fillRect(0, 1, 120, 3, 'surface');
    g.put(0, 1, '─'.repeat(120), { fg: 'border', bg: 'surface' });
    g.put(2, 2, 'GROVES', { fg: 'muted', bg: 'surface', bold: true });
    g.put(10, 2, '2 active', { fg: 'ok', bg: 'surface', bold: true });
    g.put(20, 2, '· 7 procs · 300.8% CPU · 5.01 GiB RSS · 0 throttled', { fg: 'secondary', bg: 'surface' });
    g.putRight(118, 2, 'host 14.8 / 32.0G', { fg: 'muted', bg: 'surface' });

    g.put(2, 3, 'BUDGET', { fg: 'faint', bg: 'surface' });
    g.put(10, 3, '● alder-dev ', { fg: 'ok', bg: 'surface' });
    g.fracBar(22, 3, 18, 4.6 / 8.0, 'ok', { bg: 'surface', trackFg: 'border' });
    g.put(41, 3, '4.6/8G · 5/6c', { fg: 'muted', bg: 'surface' });
    g.put(58, 3, '● cadence ', { fg: 'info', bg: 'surface' });
    g.fracBar(68, 3, 18, 0.41 / 4.0, 'info', { bg: 'surface', trackFg: 'border' });
    g.put(87, 3, '0.4/4G · 1/4c', { fg: 'muted', bg: 'surface' });

    g.put(0, 4, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    g.put(2, 5, 'GROUP / PROCESS', { fg: 'muted', bold: true });
    g.put(34, 5, 'KIND', { fg: 'muted', bold: true });
    g.putRight(47, 5, 'TASKS', { fg: 'muted', bold: true });
    g.putRight(57, 5, 'CPU% ↓', { fg: 'focus', bold: true });
    g.putRight(67, 5, 'RSS', { fg: 'muted', bold: true });
    g.putRight(77, 5, 'IO/s', { fg: 'muted', bold: true });
    g.put(80, 5, 'LIMIT / CGROUP PATH', { fg: 'muted', bold: true });
    g.put(0, 6, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    // Expanded selected grove:alder-dev
    g.fillRow(7, 'selection');
    g.put(0, 7, '▌', { fg: 'focus', bg: 'selection' });
    g.put(2, 7, '▾ ', { fg: 'focus', bg: 'selection', bold: true });
    g.put(4, 7, 'grove:alder-dev', { fg: 'ok', bg: 'selection', bold: true });
    g.put(34, 7, 'grove', { fg: 'ok', bg: 'selection' });
    g.putRight(47, 7, '5', { fg: 'ink', bg: 'selection', bold: true });
    g.putRight(57, 7, '294.4', { fg: 'focus', bg: 'selection', bold: true });
    g.putRight(67, 7, '4.60G', { fg: 'ink', bg: 'selection', bold: true });
    g.putRight(77, 7, '30.1M', { fg: 'secondary', bg: 'selection' });
    g.fracBar(80, 7, 12, 4.6 / 8.0, 'ok', { bg: 'selection', trackFg: 'border' });
    g.put(93, 7, '57% of 8G · /libpod-8f3c', { fg: 'secondary', bg: 'selection' });

    const alderMembers = [
      ['├ ', '1842', 'rustc', '148.4', '1.50G', '14.2M', '--crate-name collet_proc --edition=2024'],
      ['├ ', '1891', 'rustc', ' 96.2', '1.10G', ' 8.4M', '--crate-name collet_diff --edition=2024'],
      ['├ ', '1840', 'cargo', ' 28.6', ' 312M', ' 4.1M', 'test --workspace --all-targets'],
      ['├ ', '1622', 'rust-analyzer', ' 14.8', '1.20G', ' 640K', '--log-file /tmp/ra.log'],
      ['└ ', '2104', 'postgres', '  6.4', ' 488M', ' 2.8M', '-D /var/lib/postgresql/data'],
    ];
    alderMembers.forEach(([branch, pid, comm, cpu, rss, io, args], idx) => {
      const y = 8 + idx;
      g.put(4, y, branch, { fg: 'faint' });
      g.put(6, y, pid, { fg: 'muted' });
      g.put(12, y, comm, { fg: 'ink' });
      g.putRight(57, y, cpu, { fg: parseFloat(cpu) >= 80 ? 'focus' : 'secondary' });
      g.putRight(67, y, rss, { fg: 'secondary' });
      g.putRight(77, y, io, { fg: 'muted' });
      g.put(80, y, args, { fg: 'muted', maxWidth: 39 });
    });

    // Expanded grove:cadence
    g.fillRow(14, 'surface');
    g.put(2, 14, '▾ ', { fg: 'muted', bg: 'surface' });
    g.put(4, 14, 'grove:cadence', { fg: 'info', bg: 'surface', bold: true });
    g.put(34, 14, 'grove', { fg: 'info', bg: 'surface' });
    g.putRight(47, 14, '2', { fg: 'ink', bg: 'surface' });
    g.putRight(57, 14, '6.4', { fg: 'secondary', bg: 'surface' });
    g.putRight(67, 14, '410M', { fg: 'ink', bg: 'surface' });
    g.putRight(77, 14, '128K', { fg: 'muted', bg: 'surface' });
    g.fracBar(80, 14, 12, 0.41 / 4.0, 'info', { bg: 'surface', trackFg: 'border' });
    g.put(93, 14, '10% of 4G · /libpod-2a19', { fg: 'muted', bg: 'surface' });

    const cadMembers = [
      ['├ ', '2418', 'lake', '  4.1', ' 284M', ' 128K', 'build Calculus.Laws --jobs 4'],
      ['└ ', '2490', 'cadence', '  2.3', ' 126M', '    —', '--daily --profile rust-symbols'],
    ];
    cadMembers.forEach(([branch, pid, comm, cpu, rss, io, args], idx) => {
      const y = 15 + idx;
      g.put(4, y, branch, { fg: 'faint' });
      g.put(6, y, pid, { fg: 'muted' });
      g.put(12, y, comm, { fg: 'ink' });
      g.putRight(57, y, cpu, { fg: 'secondary' });
      g.putRight(67, y, rss, { fg: 'secondary' });
      g.putRight(77, y, io, { fg: 'faint' });
      g.put(80, y, args, { fg: 'muted', maxWidth: 39 });
    });

    // Folded systemd slices
    const slices = [
      [18, 'slice:user-1000.slice', 'user', '48', '3.3', '1.42G', '88K', '/user.slice/user-1000.slice'],
      [20, 'slice:system.slice', 'system', '94', '1.2', '612M', '16K', '/system.slice'],
      [22, 'kernel-threads', 'kernel', '35', '0.1', '0B', '—', '[kthreadd]'],
    ];
    for (const [y, label, kind, tasks, cpu, rss, io, path] of slices) {
      g.fillRow(y, 'surface');
      g.put(2, y, '▸ ', { fg: 'faint', bg: 'surface' });
      g.put(4, y, label, { fg: 'secondary', bg: 'surface', bold: true });
      g.put(34, y, kind, { fg: 'faint', bg: 'surface' });
      g.putRight(47, y, tasks, { fg: 'muted', bg: 'surface' });
      g.putRight(57, y, cpu, { fg: 'muted', bg: 'surface' });
      g.putRight(67, y, rss, { fg: 'secondary', bg: 'surface' });
      g.putRight(77, y, io, { fg: 'faint', bg: 'surface' });
      g.put(80, y, path, { fg: 'faint', bg: 'surface', maxWidth: 39 });
    }

    g.keycapBar(
      30,
      [
        ['↵', 'expand/fold'],
        ['g', 'my-grove'],
        ['c', 'cgroup.kill'],
        ['F6', 'ports'],
        ['G', 'flat'],
        ['/', 'filter'],
        ['q', 'quit'],
      ],
      '5 groups · 184 tasks · 0.3 ms',
    );
    return g;
  }

  // Study G3b — F6 Listening Ports
  function drawGaugeG3Ports() {
    const g = new TerminalGrid(120, 26, 'ground', 'ink');
    g.fillRow(0, 'surface');
    g.put(0, 0, ' GAUGE ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(9, 0, 'workstation', { fg: 'ink', bg: 'surface', bold: true });
    g.put(21, 0, '· listening sockets (/proc/net/*)', { fg: 'muted', bg: 'surface' });
    g.put(78, 0, 'Procs', { fg: 'muted', bg: 'surface' });
    g.put(85, 0, 'Tree', { fg: 'muted', bg: 'surface' });
    g.put(91, 0, 'Groves', { fg: 'muted', bg: 'surface' });
    g.put(99, 0, ' Ports ', { fg: 'focus', bg: 'raised', bold: true });
    g.putRight(118, 0, '● 1.0s', { fg: 'ok', bg: 'surface' });

    g.put(0, 1, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    g.put(2, 2, 'PROTO', { fg: 'muted', bold: true });
    g.putRight(15, 2, 'PORT ↑', { fg: 'focus', bold: true });
    g.put(18, 2, 'BIND ADDRESS', { fg: 'muted', bold: true });
    g.put(37, 2, 'GROVE', { fg: 'muted', bold: true });
    g.putRight(55, 2, 'PID', { fg: 'muted', bold: true });
    g.put(58, 2, 'USER', { fg: 'muted', bold: true });
    g.put(67, 2, 'PROCESS / COMMAND', { fg: 'muted', bold: true });
    g.put(0, 3, '─'.repeat(120), { fg: 'border', bg: 'ground' });

    const ports = [
      { proto: 'tcp', port: '443', addr: '0.0.0.0', exposed: true, grove: 'system', isGrove: false, pid: '912', user: 'root', cmd: 'caddy run --config /etc/caddy/Caddyfile' },
      { proto: 'tcp6', port: '443', addr: '::', exposed: true, grove: 'system', isGrove: false, pid: '912', user: 'root', cmd: 'caddy run --config /etc/caddy/Caddyfile' },
      { proto: 'tcp', port: '3000', addr: '127.0.0.1', exposed: false, grove: 'cadence', isGrove: true, pid: '2490', user: 'tarek', cmd: 'cadence serve --bind 127.0.0.1:3000' },
      { proto: 'tcp', port: '5432', addr: '127.0.0.1', exposed: false, grove: 'alder-dev', isGrove: true, pid: '2104', user: 'pg', cmd: 'postgres -D /var/lib/postgresql/data -p 5432', sel: true },
      { proto: 'udp', port: '5353', addr: '0.0.0.0', exposed: true, grove: 'system', isGrove: false, pid: '541', user: 'avahi', cmd: 'avahi-daemon: running [workstation.local]' },
      { proto: 'tcp', port: '8080', addr: '127.0.0.1', exposed: false, grove: 'alder-dev', isGrove: true, pid: '1842', user: 'tarek', cmd: 'collet-serve --addr 127.0.0.1:8080 --watch' },
      { proto: 'tcp6', port: '8080', addr: '::1', exposed: false, grove: 'alder-dev', isGrove: true, pid: '1842', user: 'tarek', cmd: 'collet-serve --addr 127.0.0.1:8080 --watch' },
      { proto: 'tcp', port: '9222', addr: '127.0.0.1', exposed: false, grove: 'user-1000', isGrove: false, pid: '1492', user: 'tarek', cmd: 'chromium --remote-debugging-port=9222' },
      { proto: 'udp', port: '51820', addr: '0.0.0.0', exposed: true, grove: 'kernel', isGrove: false, pid: '—', user: 'root', cmd: '[wireguard:wg0]' },
    ];

    ports.forEach((r, i) => {
      const y = 4 + i;
      const bg = r.sel ? 'selection' : 'ground';
      if (r.sel) {
        g.fillRow(y, bg);
        g.put(0, y, '▌', { fg: 'focus', bg });
      }
      g.put(2, y, r.proto, { fg: r.proto.startsWith('udp') ? 'warn' : 'info', bg });
      g.putRight(15, y, r.port, { fg: r.sel ? 'focus' : 'ink', bg, bold: true });
      g.put(18, y, r.addr, { fg: r.exposed ? 'warn' : 'secondary', bg });
      if (r.isGrove) {
        g.put(37, y, '● ', { fg: r.grove === 'cadence' ? 'info' : 'ok', bg });
        g.put(39, y, r.grove, { fg: r.grove === 'cadence' ? 'info' : 'ok', bg });
      } else {
        g.put(37, y, r.grove, { fg: 'faint', bg });
      }
      g.putRight(55, y, r.pid, { fg: r.sel ? 'ink' : 'muted', bg });
      g.put(58, y, r.user, { fg: 'secondary', bg });
      g.putCmd(67, y, r.cmd, 51, { bg, commFg: 'ink', argFg: r.sel ? 'secondary' : 'muted', boldComm: r.sel });
    });

    g.put(2, 23, '● ', { fg: 'ok' });
    g.put(4, 23, 'Socket :5432 resolves via inode 84219 → PID 2104 (pidfd start 701440 · grove:alder-dev).', { fg: 'muted' });

    g.keycapBar(
      25,
      [
        ['k', 'signal owner'],
        ['↵', 'open dossier'],
        ['g', 'my-grove'],
        ['/', 'filter port'],
        ['F6', 'back to procs'],
        ['q', 'quit'],
      ],
      '9 sockets · 4 in groves · 4 wildcard',
    );
    return g;
  }

  // Study G3c — gauge --summary (6-line inline specimen sheet)
  function drawGaugeG3Summary() {
    const g = new TerminalGrid(106, 13, 'ground', 'ink');
    g.put(1, 1, ' TAREK ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(9, 1, '~/workspace/', { fg: 'muted' });
    g.put(21, 1, 'collet', { fg: 'ink', bold: true });
    g.put(28, 1, 'main', { fg: 'warn' });
    g.put(1, 2, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 2, 'gauge ', { fg: 'ok' });
    g.put(9, 2, '--summary', { fg: 'secondary' });

    g.put(1, 4, 'host  ', { fg: 'muted', bold: true });
    g.put(9, 4, 'alder-workstation', { fg: 'ink', bold: true });
    g.put(27, 4, '· Linux 6.12.9 · x86_64 · up 1d 14h 22m', { fg: 'secondary' });

    g.put(1, 5, 'cpu   ', { fg: 'muted', bold: true });
    g.stackedBar(9, 5, 14, [
      { ratio: 0.512, fg: 'ok' },
      { ratio: 0.089, fg: 'info' },
      { ratio: 0.017, fg: 'warn' },
    ], { bg: 'ground', trackFg: 'border' });
    g.put(24, 5, ' 61.8% avg', { fg: 'ink', bold: true });
    g.put(35, 5, '(usr 51.2% · sys 8.9% · io 1.7%) · load 1.42 1.18 0.96', { fg: 'secondary' });

    g.put(1, 6, 'mem   ', { fg: 'muted', bold: true });
    g.stackedBar(9, 6, 14, [
      { ratio: 5.0 / 32.0, fg: 'ok' },
      { ratio: 3.4 / 32.0, fg: 'info' },
      { ratio: 6.4 / 32.0, fg: 'synString' },
    ], { bg: 'ground', trackFg: 'border' });
    g.put(24, 6, ' 14.8 / 32.0 GiB (46.3%)', { fg: 'ink' });
    g.put(49, 6, '· swap 0.4 / 8.0 GiB · zram 3.1:1', { fg: 'muted' });

    g.put(1, 7, 'disk  ', { fg: 'muted', bold: true });
    g.fracBar(9, 7, 14, 0.36, 'secondary', { bg: 'ground', trackFg: 'border' });
    g.put(24, 7, ' /  184.2 / 512.0 GiB (36.0%)', { fg: 'secondary' });
    g.put(54, 7, '· /home 92.4 / 1.0 TiB (9.0%)', { fg: 'muted' });

    g.put(1, 8, 'psi   ', { fg: 'muted', bold: true });
    g.put(9, 8, 'cpu some ', { fg: 'muted' });
    g.put(18, 8, '0.4%', { fg: 'ok' });
    g.put(23, 8, '· mem some ', { fg: 'muted' });
    g.put(34, 8, '0.0%', { fg: 'secondary' });
    g.put(39, 8, '· io some ', { fg: 'muted' });
    g.put(49, 8, '0.1%', { fg: 'secondary' });

    g.put(1, 9, 'groves', { fg: 'muted', bold: true });
    g.put(9, 9, '● alder-dev', { fg: 'ok', bold: true });
    g.put(21, 9, '(5 procs · 4.6G)', { fg: 'secondary' });
    g.put(38, 9, '· ', { fg: 'faint' });
    g.put(40, 9, '● cadence', { fg: 'info', bold: true });
    g.put(50, 9, '(2 procs · 410M)', { fg: 'secondary' });

    g.put(1, 11, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 11, '▏', { fg: 'focus' });
    return g;
  }

  // Study G1 Wide — 32-Core 3-Folio Broadsheet (v0.2.1, 180×30)
  function drawGaugeG1Wide32() {
    const cols = 180;
    const rows = 30;
    const g = new TerminalGrid(cols, rows, 'ground', 'ink');
    const cores32 = [
      0.54, 0.88, 0.46, 0.28, 0.76, 0.62, 0.84, 0.55,
      0.68, 0.42, 0.31, 0.74, 0.52, 0.18, 0.64, 0.49,
      0.22, 0.15, 0.38, 0.44, 0.19, 0.12, 0.27, 0.33,
      0.14, 0.09, 0.18, 0.24, 0.11, 0.08, 0.16, 0.21,
    ];
    const hist = '▂▃▃▄▅▆▇▇▆▆▅▆▇█▇▆▅▆▇▇▆▅▅▆▇▆▅▆▇▆▅▆▆▅▄▅▆▇▆▅▆▇▆▅▅▆▅▆▇▆▅▄▅▆';

    // Row 0: Uniform masthead
    g.fillRow(0, 'surface');
    g.put(0, 0, ' GAUGE ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(9, 0, 'alder-workstation', { fg: 'ink', bg: 'surface', bold: true });
    g.put(28, 0, '·  up 1d 14h  ·  load 1.42 1.18 0.96  ·  32c', { fg: 'muted', bg: 'surface' });
    g.putRight(cols - 2, 0, '● 1.0s', { fg: 'ok', bg: 'surface' });
    let tx = cols - 2 - 6 - 3 - 33;
    for (const [idx, lbl] of ['Procs', 'Tree', 'Groves', 'Ports'].entries()) {
      if (idx > 0) tx += 1;
      const active = idx === 0;
      g.put(tx, 0, ` ${lbl} `, {
        fg: active ? 'focus' : 'muted',
        bg: active ? 'raised' : 'surface',
        bold: active,
      });
      tx += lbl.length + 2;
    }

    // Rows 1..8: 3-folio Broadsheet with top/bottom breathing rows
    g.fillRect(0, 1, cols, 8, 'surface');
    g.put(0, 1, '─'.repeat(cols), { fg: 'border', bg: 'surface' });
    const d1 = 67;
    const d2 = 129;
    for (let r = 3; r <= 7; r++) {
      g.put(d1, r, '│', { fg: 'border', bg: 'surface' });
      g.put(d2, r, '│', { fg: 'border', bg: 'surface' });
    }

    // Folio 1: COMPUTE + 4×8 32-core equalizer
    const f1L = 3, f1R = d1 - 3, f1W = f1R - f1L;
    g.put(f1L, 3, 'COMPUTE', { fg: 'muted', bg: 'surface', bold: true });
    g.put(f1L + 9, 3, '38.4%', { fg: 'ink', bg: 'surface', bold: true });
    g.put(f1L + 16, 3, 'alder-dev · 11/32 busy', { fg: 'secondary', bg: 'surface' });
    g.putRight(f1R, 3, '54°C · 4.8GHz', { fg: 'muted', bg: 'surface' });
    g.stackedBar(f1L, 4, f1W, [
      { ratio: 0.31, fg: 'ok' },
      { ratio: 0.06, fg: 'info' },
      { ratio: 0.014, fg: 'warn' },
    ], { bg: 'surface', trackFg: 'border' });
    g.put(f1L, 5, '▪', { fg: 'ok', bg: 'surface' });
    g.put(f1L + 2, 5, 'usr 31%', { fg: 'secondary', bg: 'surface' });
    g.put(f1L + 12, 5, '▪', { fg: 'info', bg: 'surface' });
    g.put(f1L + 14, 5, 'sys 6%', { fg: 'secondary', bg: 'surface' });
    g.put(f1L + 23, 5, '▪', { fg: 'warn', bg: 'surface' });
    g.put(f1L + 25, 5, 'io 1%', { fg: 'secondary', bg: 'surface' });
    g.putRight(f1R, 5, 'Ryzen 9 · 32 threads', { fg: 'muted', bg: 'surface' });
    g.put(f1L, 6, 'CORES', { fg: 'muted', bg: 'surface' });
    let ex = f1L + 7;
    for (let i = 0; i < 32; i++) {
      if (i > 0 && i % 8 === 0) ex += 1;
      const v = cores32[i];
      const fg = v >= 0.8 ? 'focus' : v >= 0.62 ? 'warn' : 'ok';
      g.put(ex, 6, sparkFor(v), { fg, bg: 'surface' });
      ex += 1;
    }
    g.putRight(f1R, 6, 'peak c01 88%', { fg: 'focus', bg: 'surface' });
    g.put(f1L, 7, '1-MIN', { fg: 'muted', bg: 'surface' });
    g.put(f1L + 7, 7, hist, { fg: 'ok', bg: 'surface', maxWidth: f1R - (f1L + 7) });

    // Folio 2: MEMORY & SWAP
    const f2L = d1 + 4, f2R = d2 - 3, f2W = f2R - f2L;
    g.put(f2L, 3, 'MEMORY', { fg: 'muted', bg: 'surface', bold: true });
    g.put(f2L + 8, 3, '16.4 / 47.0 GiB', { fg: 'ink', bg: 'surface', bold: true });
    g.put(f2L + 25, 3, '·', { fg: 'border', bg: 'surface' });
    g.put(f2L + 27, 3, '34.9%', { fg: 'info', bg: 'surface', bold: true });
    g.putRight(f2R, 3, 'zram 3.1:1', { fg: 'muted', bg: 'surface' });
    g.stackedBar(f2L, 4, f2W, [
      { ratio: 0.11, fg: 'ok' },
      { ratio: 0.24, fg: 'info' },
      { ratio: 0.30, fg: 'synString' },
    ], { bg: 'surface', trackFg: 'border' });
    g.put(f2L, 5, '▪', { fg: 'ok', bg: 'surface' });
    g.put(f2L + 2, 5, 'groves 5.0G', { fg: 'secondary', bg: 'surface' });
    g.put(f2L + 16, 5, '▪', { fg: 'info', bg: 'surface' });
    g.put(f2L + 18, 5, 'apps 11.4G', { fg: 'secondary', bg: 'surface' });
    g.put(f2L + 31, 5, '▪', { fg: 'synString', bg: 'surface' });
    g.put(f2L + 33, 5, 'cache 14.2G', { fg: 'secondary', bg: 'surface' });
    g.put(f2L, 6, 'SWAP', { fg: 'muted', bg: 'surface' });
    g.fracBar(f2L + 8, 6, 22, 1.8 / 12.0, 'warn', { bg: 'surface', trackFg: 'border' });
    g.put(f2L + 32, 6, '1.8 / 12.0 GiB', { fg: 'secondary', bg: 'surface' });
    g.putRight(f2R, 6, '15.0%', { fg: 'muted', bg: 'surface' });
    g.put(f2L, 7, 'AVAIL', { fg: 'muted', bg: 'surface' });
    g.put(f2L + 8, 7, '30.6 GiB free + reclaimable', { fg: 'secondary', bg: 'surface' });
    g.putRight(f2R, 7, 'dirty 14M', { fg: 'muted', bg: 'surface' });

    // Folio 3: GROVES · DISK · PSI
    const f3L = d2 + 4, f3R = cols - 3;
    g.put(f3L, 3, 'GROVES', { fg: 'muted', bg: 'surface', bold: true });
    g.put(f3L + 8, 3, '2 active', { fg: 'ok', bg: 'surface', bold: true });
    g.putRight(f3R, 3, '9p · 5.0 GiB', { fg: 'muted', bg: 'surface' });
    g.put(f3L, 4, '● alder-dev', { fg: 'ok', bg: 'surface', bold: true });
    g.put(f3L + 12, 4, '6p · 4.5G', { fg: 'muted', bg: 'surface' });
    g.put(f3L + 24, 4, '● cadence', { fg: 'info', bg: 'surface', bold: true });
    g.put(f3L + 34, 4, '3p · 426M', { fg: 'muted', bg: 'surface' });
    g.put(f3L, 5, 'DISK', { fg: 'muted', bg: 'surface' });
    g.fracBar(f3L + 6, 5, 16, 0.36, 'secondary', { bg: 'surface', trackFg: 'border' });
    g.put(f3L + 24, 5, '/ 184 / 512G', { fg: 'secondary', bg: 'surface' });
    g.putRight(f3R, 5, '36%', { fg: 'muted', bg: 'surface' });
    g.put(f3L, 6, 'I/O', { fg: 'muted', bg: 'surface' });
    g.put(f3L + 6, 6, 'R 18.0M/s  ·  W 6.0M/s', { fg: 'secondary', bg: 'surface' });
    g.putRight(f3R, 6, 'nvme0n1', { fg: 'muted', bg: 'surface' });
    g.put(f3L, 7, 'PSI', { fg: 'muted', bg: 'surface' });
    g.put(f3L + 6, 7, 'cpu 0.4%  ·  mem 0.0%  ·  io 0.1%', { fg: 'secondary', bg: 'surface' });

    // Row 9: Ground rule + table header
    g.put(0, 9, '─'.repeat(cols), { fg: 'border', bg: 'ground' });
    g.put(2, 10, '    PID  USER      GROVE               CPU%▼  LOAD      MEM     I/O   COMMAND', { fg: 'muted', bg: 'ground', bold: true });
    g.put(0, 11, '─'.repeat(cols), { fg: 'border', bg: 'ground' });

    const tableRows = PROCS.slice(0, 16);
    tableRows.forEach((p, idx) => {
      const y = 12 + idx;
      if (y >= rows - 1) return;
      const sel = idx === 0;
      const bg = sel ? 'selection' : 'ground';
      if (sel) {
        g.fillRow(y, bg);
        g.put(0, y, '▌', { fg: 'focus', bg });
      }
      g.putRight(9, y, String(p.pid), { fg: sel ? 'ink' : 'secondary', bg, bold: sel });
      g.put(11, y, p.user, { fg: sel ? 'ink' : 'muted', bg });
      g.put(21, y, p.grove, { fg: p.grove === 'alder-dev' ? 'ok' : p.grove === 'cadence' ? 'info' : 'muted', bg, bold: p.grove === 'alder-dev' || p.grove === 'cadence' });
      g.putRight(46, y, p.cpu.toFixed(1), { fg: p.cpu >= 80 ? 'focus' : p.cpu >= 25 ? 'warn' : 'secondary', bg, bold: p.cpu >= 80 });
      g.fracBar(48, y, 8, Math.min(1, p.cpu / 160), p.cpu >= 80 ? 'focus' : p.cpu >= 25 ? 'warn' : 'ok', { bg, trackFg: 'border' });
      g.putRight(63, y, p.mem, { fg: sel ? 'ink' : 'secondary', bg });
      g.putRight(71, y, p.io, { fg: 'muted', bg });
      g.put(74, y, p.cmd, { fg: sel ? 'ink' : 'secondary', bg, bold: sel, maxWidth: cols - 76 });
    });

    g.keycapBar(rows - 1, [
      ['/', 'filter'], ['F5', 'tree'], ['F6', 'ports'], ['G', 'groves'],
      ['k', 'signal'], ['↵', 'dossier'], ['␣', 'freeze'], ['q', 'quit'],
    ], '15 tasks · 2 groves · 0.3 ms');
    return g;
  }

  window.COLLET_PLATES = window.COLLET_PLATES || {};
  window.COLLET_PLATES.gauge = {
    drawGaugeV010,
    drawGaugeG1,
    drawGaugeG1Wide32,
    drawGaugeG2,
    drawGaugeG3Groves,
    drawGaugeG3Ports,
    drawGaugeG3Summary,
  };
})();

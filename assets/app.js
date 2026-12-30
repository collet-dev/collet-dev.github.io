(function () {
  'use strict';

  /* ---------- Theme Toggle ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  function updateThemeLabel() {
    if (!themeBtn) return;
    themeBtn.textContent = currentTheme() === 'dark' ? 'Light' : 'Dark';
  }
  updateThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('collet-theme', next);
      updateThemeLabel();
    });
  }

  /* ---------- Main Tool Tab Switcher ---------- */
  var tabs = document.querySelectorAll('.tool-tab');
  var panels = document.querySelectorAll('.mock-panel');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      var tool = tab.getAttribute('data-tool');
      tabs.forEach(function (t) {
        t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
      });
      panels.forEach(function (p) {
        p.hidden = p.id !== 'panel-' + tool;
      });
    });
  });

  /* ---------- MOCK 1: GAUGE (htop replacement) ---------- */
  var gaugeState = {
    tree: true,
    summary: false,
    paused: false,
    sortBy: 'cpu',
    filter: '',
    tick: 0
  };

  var baseMeters = [
    { label: 'CPU 0', user: 18, sys: 4, io: 1, text: '23.0%' },
    { label: 'CPU 1', user: 42, sys: 7, io: 2, text: '51.2%' },
    { label: 'CPU 2', user: 11, sys: 3, io: 0, text: '14.1%' },
    { label: 'CPU 3', user: 29, sys: 5, io: 1, text: '35.4%' },
    { label: 'MEM',   mem: 38, text: '12.1G / 32G' },
    { label: 'PSI',   user: 2, sys: 1, io: 0, text: '0.4% · io 0.1%' }
  ];

  var processes = [
    { pid: 1842, ppid: 1,    user: 'tarek', grove: 'alder-dev', cpu: 44.2, mem: 1420, io: '14.2M', cmd: 'rustc --crate-name collet_proc --edition=2024', depth: 1 },
    { pid: 1840, ppid: 1201, user: 'tarek', grove: 'alder-dev', cpu: 4.1,  mem: 218,  io: '1.8M',  cmd: 'cargo test --workspace --locked', depth: 0 },
    { pid: 2109, ppid: 1840, user: 'tarek', grove: 'alder-dev', cpu: 28.6, mem: 890,  io: '0.4M',  cmd: 'lake build Collet.BoundedDelta', depth: 1 },
    { pid: 904,  ppid: 1,    user: 'tarek', grove: 'host',      cpu: 6.4,  mem: 312,  io: '0.2M',  cmd: 'strop ~/workspace/collet', depth: 0 },
    { pid: 918,  ppid: 904,  user: 'tarek', grove: 'host',      cpu: 5.2,  mem: 640,  io: '0.1M',  cmd: 'rust-analyzer --stdio', depth: 1 },
    { pid: 1512, ppid: 1,    user: 'tarek', grove: 'work-wsl',  cpu: 3.1,  mem: 164,  io: '0.0M',  cmd: 'podman machine --rootless', depth: 0 },
    { pid: 412,  ppid: 1,    user: 'tarek', grove: 'host',      cpu: 1.4,  mem: 42,   io: '0.0M',  cmd: 'tmux: server (3 sessions)', depth: 0 },
    { pid: 429,  ppid: 412,  user: 'tarek', grove: 'host',      cpu: 0.6,  mem: 18,   io: '0.0M',  cmd: 'bash (libstride.so loaded)', depth: 1 },
    { pid: 2290, ppid: 429,  user: 'tarek', grove: 'host',      cpu: 0.4,  mem: 9,    io: '0.0M',  cmd: 'gauge --grove-aware', depth: 2 },
    { pid: 102,  ppid: 1,    user: 'root',  grove: 'systemd',   cpu: 0.3,  mem: 28,   io: '0.0M',  cmd: '/usr/lib/systemd/systemd-journald', depth: 0 }
  ];

  function fmtMem(mb) {
    return mb >= 1024 ? (mb / 1024).toFixed(2) + 'G' : mb + 'M';
  }

  function renderGauge() {
    var metersEl = document.getElementById('gauge-meters');
    var tbodyEl = document.getElementById('gauge-tbody');
    var liveEl = document.getElementById('gauge-live-view');
    var sumEl = document.getElementById('gauge-summary-view');
    var sumBox = document.getElementById('gauge-summary-box');
    if (!metersEl || !tbodyEl) return;

    liveEl.hidden = gaugeState.summary;
    sumEl.hidden = !gaugeState.summary;

    var jitter = Math.sin(gaugeState.tick * 0.9) * 3.2;

    if (gaugeState.summary) {
      sumBox.textContent =
        '$ gauge --summary\n' +
        'host    alder-workstation (Linux 6.12.9 · x86_64 · up 4d 11h 22m)\n' +
        'cpu     30.9% avg (user 25.1% · sys 4.8% · io 1.0%) · load 1.42 1.18 0.96\n' +
        'mem     12.1 GiB / 32.0 GiB (37.8%) · swap 0 B / 8.0 GiB · zram ok\n' +
        'disk    / 184 GiB / 512 GiB (35.9%) · /home 92 GiB / 1.0 TiB (9.2%)\n' +
        'psi     cpu some 0.4% · mem some 0.0% · io some 0.1%\n' +
        'groves  alder-dev (3 procs · 2.5G) · work-wsl (1 proc · 164M)';
      return;
    }

    metersEl.innerHTML = baseMeters.map(function (m, idx) {
      if (m.mem !== undefined) {
        return (
          '<div class="meter-row">' +
          '<span class="meter-label">' + m.label + '</span>' +
          '<div class="meter-track"><div class="meter-fill-mem" style="width:' + m.mem + '%"></div></div>' +
          '<span class="meter-val">' + m.text + '</span>' +
          '</div>'
        );
      }
      var delta = idx < 4 ? Math.round((idx % 2 === 0 ? jitter : -jitter) * 10) / 10 : 0;
      var u = Math.max(2, Math.min(82, m.user + delta));
      var total = (u + m.sys + m.io).toFixed(1) + '%';
      return (
        '<div class="meter-row">' +
        '<span class="meter-label">' + m.label + '</span>' +
        '<div class="meter-track">' +
          '<div class="meter-fill-user" style="width:' + u + '%"></div>' +
          '<div class="meter-fill-sys" style="width:' + m.sys + '%"></div>' +
          '<div class="meter-fill-io" style="width:' + m.io + '%"></div>' +
        '</div>' +
        '<span class="meter-val">' + (idx === 5 ? m.text : total) + '</span>' +
        '</div>'
      );
    }).join('');

    var q = gaugeState.filter.trim().toLowerCase();
    var list = processes.filter(function (p) {
      if (!q) return true;
      return p.cmd.toLowerCase().indexOf(q) !== -1 ||
             p.grove.toLowerCase().indexOf(q) !== -1 ||
             String(p.pid).indexOf(q) !== -1;
    });

    if (!gaugeState.tree) {
      list = list.slice().sort(function (a, b) {
        if (gaugeState.sortBy === 'pid') return a.pid - b.pid;
        if (gaugeState.sortBy === 'mem') return b.mem - a.mem;
        return b.cpu - a.cpu;
      });
    } else {
      var treeOrder = [1840, 1842, 2109, 904, 918, 1512, 412, 429, 2290, 102];
      list = list.slice().sort(function (a, b) {
        return treeOrder.indexOf(a.pid) - treeOrder.indexOf(b.pid);
      });
    }

    tbodyEl.innerHTML = list.map(function (p) {
      var cpuVal = Math.max(0.1, p.cpu + (p.cpu > 5 ? jitter * 0.45 : 0)).toFixed(1);
      var prefix = '';
      if (gaugeState.tree && p.depth > 0) {
        prefix = '<span class="proc-tree-prefix">' + (p.depth === 1 ? '├─ ' : '│  └─ ') + '</span>';
      }
      var groveClass = p.grove === 'host' || p.grove === 'systemd' ? 'proc-grove host' : 'proc-grove';
      return (
        '<tr>' +
          '<td class="num">' + p.pid + '</td>' +
          '<td style="color:var(--term-muted)">' + p.user + '</td>' +
          '<td><span class="' + groveClass + '">' + p.grove + '</span></td>' +
          '<td class="num" style="color:' + (Number(cpuVal) > 25 ? 'var(--term-brass)' : 'var(--term-ink)') + '">' + cpuVal + '</td>' +
          '<td class="num">' + fmtMem(p.mem) + '</td>' +
          '<td class="num" style="color:var(--term-muted)">' + p.io + '</td>' +
          '<td>' + prefix + escapeHtml(p.cmd) + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  var gaugeFilter = document.getElementById('gauge-filter');
  var gaugeTreeBtn = document.getElementById('gauge-tree-btn');
  var gaugeSumBtn = document.getElementById('gauge-summary-btn');
  var gaugePauseBtn = document.getElementById('gauge-pause-btn');

  if (gaugeFilter) {
    gaugeFilter.addEventListener('input', function () {
      gaugeState.filter = gaugeFilter.value;
      renderGauge();
    });
  }
  if (gaugeTreeBtn) {
    gaugeTreeBtn.addEventListener('click', function () {
      gaugeState.tree = !gaugeState.tree;
      gaugeTreeBtn.classList.toggle('active', gaugeState.tree);
      renderGauge();
    });
  }
  if (gaugeSumBtn) {
    gaugeSumBtn.addEventListener('click', function () {
      gaugeState.summary = !gaugeState.summary;
      gaugeSumBtn.classList.toggle('active', gaugeState.summary);
      renderGauge();
    });
  }
  if (gaugePauseBtn) {
    gaugePauseBtn.addEventListener('click', function () {
      gaugeState.paused = !gaugeState.paused;
      gaugePauseBtn.textContent = gaugeState.paused ? 'Resume' : 'Pause';
      gaugePauseBtn.classList.toggle('active', gaugeState.paused);
    });
  }
  document.querySelectorAll('#panel-gauge th[data-sort]').forEach(function (th) {
    th.addEventListener('click', function () {
      gaugeState.sortBy = th.getAttribute('data-sort');
      gaugeState.tree = false;
      if (gaugeTreeBtn) gaugeTreeBtn.classList.remove('active');
      renderGauge();
    });
  });

  renderGauge();
  setInterval(function () {
    var pg = document.getElementById('panel-gauge');
    if (pg && !gaugeState.paused && !pg.hidden) {
      gaugeState.tick += 1;
      renderGauge();
    }
  }, 1800);

  /* ---------- MOCK 2: SEAM (hunk + diff pager replacement) ---------- */
  var diffFiles = [
    {
      path: 'crates/collet-proc/src/stat.rs',
      adds: 18,
      dels: 6,
      hunks: [
        {
          header: '@@ -42,7 +42,10 @@ pub fn cpu_delta_bps(prev: CpuSample, curr: CpuSample) -> CpuBps',
          rows: [
            { type: 'ctx', l: 42, r: 42, left: 'pub fn cpu_delta_bps(prev: CpuSample, curr: CpuSample) -> CpuBps {', right: 'pub fn cpu_delta_bps(prev: CpuSample, curr: CpuSample) -> CpuBps {' },
            { type: 'del', l: 43, r: null, left: '    let total = curr.total - prev.total;', right: '' },
            { type: 'del', l: 44, r: null, left: '    let active = curr.active - prev.active;', right: '' },
            { type: 'add', l: null, r: 43, left: '', right: '    let total = curr.total.<span class="hl-add">saturating_sub</span>(prev.total);' },
            { type: 'add', l: null, r: 44, left: '', right: '    let active = curr.active.<span class="hl-add">saturating_sub</span>(prev.active).min(total);' },
            { type: 'add', l: null, r: 45, left: '', right: '    if total == 0 { return CpuBps::ZERO; }' },
            { type: 'ctx', l: 45, r: 46, left: '    CpuBps::from_ratio(active, total)', right: '    CpuBps::from_ratio(active, total)' },
            { type: 'ctx', l: 46, r: 47, left: '}', right: '}' }
          ]
        },
        {
          header: '@@ -89,5 +92,7 @@ pub fn parse_proc_stat(line: &str) -> Option<ProcStat>',
          rows: [
            { type: 'ctx', l: 89, r: 92, left: '    let close = line.rfind(\')\')?;', right: '    let close = line.rfind(\')\')?;' },
            { type: 'del', l: 90, r: null, left: '    let comm = &line[open + 1..close];', right: '' },
            { type: 'add', l: null, r: 93, left: '', right: '    // Handles process names containing spaces or nested parentheses' },
            { type: 'add', l: null, r: 94, left: '', right: '    let comm = line.<span class="hl-add">get(open + 1..close)?</span>;' },
            { type: 'ctx', l: 91, r: 95, left: '    let rest = line.get(close + 2..)?;', right: '    let rest = line.get(close + 2..)?;' }
          ]
        }
      ]
    },
    {
      path: 'crates/collet-diff/src/histogram.rs',
      adds: 16,
      dels: 7,
      hunks: [
        {
          header: '@@ -114,6 +114,9 @@ fn pick_anchor(lhs: &[Token], rhs: &[Token]) -> Option<Anchor>',
          rows: [
            { type: 'ctx', l: 114, r: 114, left: '    for (idx, tok) in lhs.iter().enumerate() {', right: '    for (idx, tok) in lhs.iter().enumerate() {' },
            { type: 'del', l: 115, r: null, left: '        if freq[*tok] < best_freq {', right: '' },
            { type: 'add', l: null, r: 115, left: '', right: '        // Prefer lowest-occurrence anchor; tie-break by longest run' },
            { type: 'add', l: null, r: 116, left: '', right: '        if <span class="hl-add">(freq[*tok], Reverse(run_len)) < (best_freq, Reverse(best_run))</span> {' },
            { type: 'ctx', l: 116, r: 117, left: '            best = Some(Anchor { lhs: idx, rhs: pos });', right: '            best = Some(Anchor { lhs: idx, rhs: pos });' },
            { type: 'ctx', l: 117, r: 118, left: '        }', right: '        }' }
          ]
        }
      ]
    },
    {
      path: 'lean/Collet/BoundedDelta.lean',
      adds: 12,
      dels: 5,
      hunks: [
        {
          header: '@@ -18,5 +18,9 @@ theorem cpu_bps_le_10000',
          rows: [
            { type: 'ctx', l: 18, r: 18, left: 'def cpuBps (active total : Nat) : Nat :=', right: 'def cpuBps (active total : Nat) : Nat :=' },
            { type: 'del', l: 19, r: null, left: '  if total = 0 then 0 else (active * 10000) / total', right: '' },
            { type: 'add', l: null, r: 19, left: '', right: '  if total = 0 then 0 else (<span class="hl-add">min active total</span> * 10000) / total' },
            { type: 'add', l: null, r: 20, left: '', right: '' },
            { type: 'add', l: null, r: 21, left: '', right: 'theorem cpuBps_bounded (a t : Nat) : cpuBps a t ≤ 10000 := by' },
            { type: 'add', l: null, r: 22, left: '', right: '  unfold cpuBps; split <;> omega' }
          ]
        }
      ]
    }
  ];

  var seamState = {
    fileIdx: 0,
    hunkIdx: 0,
    split: true,
    sidebar: true
  };

  function renderSeam() {
    var listEl = document.getElementById('seam-file-list');
    var paneEl = document.getElementById('seam-diff-pane');
    var layoutEl = document.getElementById('seam-layout');
    var sidebarEl = document.getElementById('seam-sidebar');
    if (!listEl || !paneEl) return;

    layoutEl.classList.toggle('no-sidebar', !seamState.sidebar);
    sidebarEl.hidden = !seamState.sidebar;

    listEl.innerHTML = diffFiles.map(function (f, i) {
      var shortName = f.path.split('/').pop();
      var dirName = f.path.slice(0, f.path.length - shortName.length);
      return (
        '<button class="seam-file-btn' + (i === seamState.fileIdx ? ' active' : '') + '" data-file-idx="' + i + '" type="button">' +
          '<span style="color:var(--term-dim);font-size:0.68rem;">' + escapeHtml(dirName) + '</span>' +
          '<span>' + escapeHtml(shortName) + '</span>' +
          '<span class="seam-file-stat"><span class="stat-add">+' + f.adds + '</span><span class="stat-del">−' + f.dels + '</span></span>' +
        '</button>'
      );
    }).join('');

    listEl.querySelectorAll('.seam-file-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        seamState.fileIdx = Number(btn.getAttribute('data-file-idx'));
        seamState.hunkIdx = 0;
        renderSeam();
      });
    });

    var file = diffFiles[seamState.fileIdx];
    var html = '<div style="padding:0 0.9rem 0.45rem;color:var(--term-brass);font-size:0.77rem;">' + escapeHtml(file.path) + '</div>';
    file.hunks.forEach(function (hunk, hIdx) {
      html += '<div class="diff-hunk-bar' + (hIdx === seamState.hunkIdx ? ' active-hunk' : '') + '">' + escapeHtml(hunk.header) + '</div>';
      if (seamState.split) {
        var paired = pairRowsForSplit(hunk.rows);
        paired.forEach(function (pair) {
          var lCls = pair.leftType === 'del' ? ' diff-cell-del' : '';
          var rCls = pair.rightType === 'add' ? ' diff-cell-add' : '';
          html +=
            '<div class="diff-line split">' +
              '<span class="diff-ln">' + (pair.l || '') + '</span>' +
              '<span class="diff-code' + lCls + '">' + (pair.left || '') + '</span>' +
              '<span class="diff-ln">' + (pair.r || '') + '</span>' +
              '<span class="diff-code' + rCls + '">' + (pair.right || '') + '</span>' +
            '</div>';
        });
      } else {
        hunk.rows.forEach(function (row) {
          var sig = row.type === 'add' ? '+' : row.type === 'del' ? '−' : ' ';
          var content = row.type === 'add' ? row.right : row.left;
          html +=
            '<div class="diff-line ' + row.type + '">' +
              '<span class="diff-ln">' + (row.l || '') + '</span>' +
              '<span class="diff-ln">' + (row.r || '') + '</span>' +
              '<span class="diff-sig ' + row.type + '">' + sig + '</span>' +
              '<span class="diff-code">' + content + '</span>' +
            '</div>';
        });
      }
    });
    paneEl.innerHTML = html;
  }

  function pairRowsForSplit(rows) {
    var out = [];
    var dels = [];
    var adds = [];
    function flush() {
      var n = Math.max(dels.length, adds.length);
      for (var i = 0; i < n; i++) {
        var d = dels[i];
        var a = adds[i];
        out.push({
          l: d ? d.l : null,
          left: d ? d.left : '',
          leftType: d ? 'del' : 'empty',
          r: a ? a.r : null,
          right: a ? a.right : '',
          rightType: a ? 'add' : 'empty'
        });
      }
      dels = [];
      adds = [];
    }
    rows.forEach(function (r) {
      if (r.type === 'del') { dels.push(r); }
      else if (r.type === 'add') { adds.push(r); }
      else {
        flush();
        out.push({ l: r.l, left: r.left, leftType: 'ctx', r: r.r, right: r.right, rightType: 'ctx' });
      }
    });
    flush();
    return out;
  }

  var seamSplitBtn = document.getElementById('seam-split-btn');
  var seamUnifiedBtn = document.getElementById('seam-unified-btn');
  var seamTreeBtn = document.getElementById('seam-tree-btn');
  var seamPrevBtn = document.getElementById('seam-prev-btn');
  var seamNextBtn = document.getElementById('seam-next-btn');

  if (seamSplitBtn && seamUnifiedBtn) {
    seamSplitBtn.addEventListener('click', function () {
      seamState.split = true;
      seamSplitBtn.classList.add('active');
      seamUnifiedBtn.classList.remove('active');
      renderSeam();
    });
    seamUnifiedBtn.addEventListener('click', function () {
      seamState.split = false;
      seamUnifiedBtn.classList.add('active');
      seamSplitBtn.classList.remove('active');
      renderSeam();
    });
  }
  if (seamTreeBtn) {
    seamTreeBtn.addEventListener('click', function () {
      seamState.sidebar = !seamState.sidebar;
      seamTreeBtn.classList.toggle('active', seamState.sidebar);
      renderSeam();
    });
  }
  if (seamNextBtn) {
    seamNextBtn.addEventListener('click', function () {
      var hunks = diffFiles[seamState.fileIdx].hunks;
      if (seamState.hunkIdx + 1 < hunks.length) {
        seamState.hunkIdx += 1;
      } else {
        seamState.fileIdx = (seamState.fileIdx + 1) % diffFiles.length;
        seamState.hunkIdx = 0;
      }
      renderSeam();
    });
  }
  if (seamPrevBtn) {
    seamPrevBtn.addEventListener('click', function () {
      if (seamState.hunkIdx > 0) {
        seamState.hunkIdx -= 1;
      } else {
        seamState.fileIdx = (seamState.fileIdx - 1 + diffFiles.length) % diffFiles.length;
        seamState.hunkIdx = diffFiles[seamState.fileIdx].hunks.length - 1;
      }
      renderSeam();
    });
  }
  renderSeam();

  /* ---------- MOCK 3: STRIDE (starship + atuin + flyline replacement) ---------- */
  var knownBins = {
    cargo: true, git: true, grip: true, gauge: true, seam: true, stride: true,
    rg: true, eza: true, fd: true, jq: true, tmux: true, lake: true, rustc: true
  };

  var historyDb = [
    { exit: 0, dur: '1.8s', cmd: 'cargo tauten check && cargo test --workspace', cwd: '~/workspace/collet' },
    { exit: 0, dur: '0.4s', cmd: 'cargo test -p collet-proc -- --nocapture', cwd: '~/workspace/collet' },
    { exit: 0, dur: '0.1s', cmd: 'git diff HEAD~1 | seam --split', cwd: '~/workspace/collet' },
    { exit: 0, dur: '0.2s', cmd: 'git log --oneline -n 15', cwd: '~/workspace/alder' },
    { exit: 0, dur: '2.4s', cmd: 'grip lock && grip sync', cwd: '~/workspace/dotfiles' },
    { exit: 0, dur: '0.0s', cmd: 'gauge --summary', cwd: '~/workspace/collet' },
    { exit: 0, dur: '0.3s', cmd: 'seam --staged', cwd: '~/workspace/alder' },
    { exit: 1, dur: '4.1s', cmd: 'lake build Collet.BoundedDelta', cwd: '~/workspace/collet' },
    { exit: 0, dur: '0.1s', cmd: 'rg "saturating_sub" crates/', cwd: '~/workspace/collet' }
  ];

  var strideInput = document.getElementById('stride-input');
  var strideMirror = document.getElementById('stride-mirror');
  var strideCmdStatus = document.getElementById('stride-cmd-status');
  var strideLookup = document.getElementById('stride-lookup-us');
  var strideAcceptBtn = document.getElementById('stride-accept-btn');
  var currentGhost = '';

  function findSuggestion(val) {
    if (!val) return '';
    for (var i = 0; i < historyDb.length; i++) {
      if (historyDb[i].cmd.indexOf(val) === 0 && historyDb[i].cmd.length > val.length) {
        return historyDb[i].cmd.slice(val.length);
      }
    }
    return '';
  }

  function highlightTyped(val) {
    if (!val) return '';
    var parts = val.split(/(\s+)/);
    var seenCmd = false;
    return parts.map(function (tok) {
      if (/^\s+$/.test(tok)) return tok;
      if (!seenCmd) {
        seenCmd = true;
        var ok = !!knownBins[tok];
        if (strideCmdStatus) {
          strideCmdStatus.textContent = ok ? tok + ' · in $PATH cache' : tok + ' · not in $PATH';
          strideCmdStatus.style.color = ok ? 'var(--term-teal)' : 'var(--term-red)';
        }
        return '<span class="' + (ok ? 'tok-ok' : 'tok-bad') + '">' + escapeHtml(tok) + '</span>';
      }
      if (tok.charAt(0) === '-') {
        return '<span class="tok-flag">' + escapeHtml(tok) + '</span>';
      }
      if (tok.charAt(0) === '"' || tok.charAt(0) === "'") {
        return '<span class="tok-str">' + escapeHtml(tok) + '</span>';
      }
      return escapeHtml(tok);
    }).join('');
  }

  function renderStrideGhost() {
    if (!strideInput || !strideMirror) return;
    var val = strideInput.value;
    currentGhost = findSuggestion(val);
    if (!val && strideCmdStatus) {
      strideCmdStatus.textContent = 'idle · $PATH cache ready';
      strideCmdStatus.style.color = 'var(--term-muted)';
    }
    strideMirror.innerHTML = highlightTyped(val) + '<span class="tok-ghost">' + escapeHtml(currentGhost) + '</span>';
    if (strideLookup) {
      strideLookup.textContent = currentGhost ? '14 µs (in-memory)' : '9 µs (no match)';
    }
  }

  if (strideInput) {
    strideInput.addEventListener('input', renderStrideGhost);
    strideInput.addEventListener('keydown', function (e) {
      if ((e.key === 'ArrowRight' || e.key === 'Tab') && currentGhost) {
        e.preventDefault();
        strideInput.value += currentGhost;
        renderStrideGhost();
      }
    });
  }
  if (strideAcceptBtn && strideInput) {
    strideAcceptBtn.addEventListener('click', function () {
      if (currentGhost) {
        strideInput.value += currentGhost;
        renderStrideGhost();
      }
      strideInput.focus();
    });
  }
  document.querySelectorAll('.stride-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      if (!strideInput) return;
      strideInput.value = chip.getAttribute('data-sample');
      renderStrideGhost();
      strideInput.focus();
    });
  });

  /* Stride mode tabs */
  var strideViews = {
    ghost: document.getElementById('stride-view-ghost'),
    history: document.getElementById('stride-view-history'),
    budget: document.getElementById('stride-view-budget')
  };
  document.querySelectorAll('[data-stride-mode]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var mode = btn.getAttribute('data-stride-mode');
      document.querySelectorAll('[data-stride-mode]').forEach(function (b) {
        b.classList.toggle('active', b === btn);
      });
      Object.keys(strideViews).forEach(function (k) {
        if (strideViews[k]) strideViews[k].hidden = k !== mode;
      });
    });
  });

  /* Stride Ctrl-R History Filter */
  var histQuery = document.getElementById('stride-hist-query');
  var histList = document.getElementById('stride-hist-list');
  var okOnlyBtn = document.getElementById('stride-ok-btn');
  var scopeBtn = document.getElementById('stride-scope-btn');
  var histOkOnly = false;
  var histCwdOnly = false;

  function renderHistory() {
    if (!histList) return;
    var q = (histQuery ? histQuery.value : '').trim().toLowerCase();
    var rows = historyDb.filter(function (row) {
      if (histOkOnly && row.exit !== 0) return false;
      if (histCwdOnly && row.cwd !== '~/workspace/collet') return false;
      if (!q) return true;
      var hay = (row.cmd + ' ' + row.cwd).toLowerCase();
      return q.split(/\s+/).every(function (part) { return hay.indexOf(part) !== -1; });
    });
    histList.innerHTML = rows.map(function (r) {
      var exitColor = r.exit === 0 ? 'var(--term-teal)' : 'var(--term-red)';
      return (
        '<div class="hist-row">' +
          '<span style="color:' + exitColor + '">' + (r.exit === 0 ? '✓ 0' : '✗ ' + r.exit) + '</span>' +
          '<span style="color:var(--term-dim)">' + r.dur + '</span>' +
          '<span>' + escapeHtml(r.cmd) + '</span>' +
          '<span class="hist-cwd" style="color:var(--term-muted);text-align:right;">' + escapeHtml(r.cwd) + '</span>' +
        '</div>'
      );
    }).join('') || '<div style="color:var(--term-dim);padding:0.6rem;">No matching commands in local SQLite WAL history.</div>';
  }

  if (histQuery) histQuery.addEventListener('input', renderHistory);
  if (okOnlyBtn) {
    okOnlyBtn.addEventListener('click', function () {
      histOkOnly = !histOkOnly;
      okOnlyBtn.classList.toggle('active', histOkOnly);
      renderHistory();
    });
  }
  if (scopeBtn) {
    scopeBtn.addEventListener('click', function () {
      histCwdOnly = !histCwdOnly;
      scopeBtn.textContent = histCwdOnly ? 'Scope: CWD Only' : 'Scope: CWD + Global';
      scopeBtn.classList.toggle('active', !histCwdOnly);
      renderHistory();
    });
  }

  renderStrideGhost();
  renderHistory();

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
})();

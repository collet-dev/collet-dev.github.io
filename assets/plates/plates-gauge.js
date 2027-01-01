/* gauge look-plates, drawn from the reference plates in gauge-plates.js. */

(function () {
  const TOKENS = { on_focus: 'onFocus', syn_string: 'synString' };
  const token = name => TOKENS[name] || name;

  // A plate file holds the text of each row between bars, then one line per row of
  // style runs: "03: 2:-/surface 7:muted/surface+b" is two cells, then seven bold ones.
  function parsePlate(source) {
    const text = [];
    const runs = [];
    for (const line of source.split('\n')) {
      if (line.startsWith('|')) {
        text.push(Array.from(line.slice(1, -1)));
        continue;
      }
      const styled = /^(\d+): (.*)$/.exec(line);
      if (!styled) continue;
      runs[Number(styled[1])] = styled[2].split(' ').map(run => {
        const [, count, fg, bg, bold] = /^(\d+):([^/]+)\/([a-z_]+)(\+b)?$/.exec(run);
        return { count: Number(count), fg: fg === '-' ? 'ink' : token(fg), bg: token(bg), bold: Boolean(bold) };
      });
    }
    return { text, runs };
  }

  // Copy a plate onto a grid. Core columns are drawn edge to edge so the rows stack into one bar.
  function stamp(g, plate, top = 0) {
    const rowText = plate.text.map(row => row.join(''));
    const bandStart = rowText.findIndex(row => row.startsWith('── CORES'));
    const bandEnd = rowText.findIndex(row => row.trimStart().startsWith('busy%'));
    plate.text.forEach((row, r) => {
      const solidBlock = bandStart >= 0 && r > bandStart && r < bandEnd;
      let col = 0;
      for (const { count, ...style } of plate.runs[r]) {
        for (let i = 0; i < count; i++, col++) g.setCell(col, top + r, row[col], { ...style, solidBlock });
      }
    });
  }

  function draw(name) {
    const plate = parsePlate(window.COLLET_GAUGE_PLATES[name]);
    const g = new TerminalGrid(plate.text[0].length, plate.text.length, 'ground', 'ink');
    stamp(g, plate);
    return g;
  }

  // gauge --summary prints into the scrollback, so it is shown under the prompt that ran it.
  function drawGaugeSummary() {
    const g = new TerminalGrid(106, 13, 'ground', 'ink');
    g.put(1, 1, ' TAREK ', { fg: 'onFocus', bg: 'focus', bold: true });
    g.put(9, 1, '~/workspace/', { fg: 'muted' });
    g.put(21, 1, 'collet', { fg: 'ink', bold: true });
    g.put(28, 1, 'main', { fg: 'warn' });
    g.put(1, 2, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 2, 'gauge ', { fg: 'ok' });
    g.put(9, 2, '--summary', { fg: 'secondary' });
    stamp(g, parsePlate(window.COLLET_GAUGE_PLATES.g3c_summary), 3);
    g.put(1, 11, '▸ ', { fg: 'focus', bold: true });
    g.put(3, 11, '▏', { fg: 'focus' });
    return g;
  }

  window.COLLET_PLATES = window.COLLET_PLATES || {};
  window.COLLET_PLATES.gauge = {
    drawGaugeOverview: () => draw('g1_broadsheet'),
    drawGaugeWide: () => draw('g1_wide_180x38_32core'),
    drawGaugeTree: () => draw('g2_tree_dossier'),
    drawGaugeContainers: () => draw('g3a_groves'),
    drawGaugePorts: () => draw('g3b_ports'),
    drawGaugeSignal: () => draw('g1_signal'),
    drawGaugeSummary,
  };
})();

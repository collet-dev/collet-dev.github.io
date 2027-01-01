/* Collet CellGrid SVG Engine & Compiled Sanzo Wada / Carbon Canon Palettes.
 * Palettes match strop-core/src/theme/{copper,alder}.rs (Wada Plates 263, 268, 343)
 * and collet-term/src/palettes.rs (Alder Dark, Collet Dark).
 * Every plate is constructed as a strict 2D (cols x rows) terminal character-cell grid
 * mirroring collet-tui::CellGrid — zero non-TTY CSS/HTML widgets.
 */

window.COLLET_PALETTES = {
  'strop-copper': {
    id: 'strop-copper',
    name: 'Strop Copper Dark',
    shortName: 'Copper · Wada 263',
    wadaRef: 'Sanzo Wada Plate 263 · Burnt Sienna · Turquoise Green · Slate Color · Pinkish Cinnamon',
    studioMode: 'dark',
    swatch: '#E8985F',
    ground: '#201E1C',
    surface: '#2A2826',
    raised: '#35322F',
    cursorline: '#262422',
    selection: '#2F4149',
    preview: '#43332A',
    flash: '#685329',
    pair: '#2A3E3A',
    ink: '#EFEBE3',
    secondary: '#D0CABF',
    muted: '#968F85',
    faint: '#777169',
    border: '#403D39',
    focus: '#E8985F',
    onFocus: '#1F130B',
    ok: '#A4D3BD',
    info: '#A9C3CF',
    warn: '#EEB480',
    danger: '#EF9584',
    onDanger: '#1F130B',
    modeInsert: '#B5DECC',
    modeVisual: '#A9C3CF',
    modePending: '#EEB480',
    diffAddBg: '#243530',
    diffDelBg: '#3F2A24',
    diffAddWordBg: '#2F4F45',
    diffDelWordBg: '#663527',
    hunkBg: '#272C32',
    synKeyword: '#A9C3CF',
    synString: '#B9CF9B',
    synType: '#B5DECC',
    synFunc: '#EFEBE3',
    synConst: '#B9CF9B',
    synComment: '#968F85',
    synOp: '#D0CABF',
  },
  'alder-olive': {
    id: 'alder-olive',
    name: 'Alder Olive',
    shortName: 'Alder · Wada 268',
    wadaRef: 'Sanzo Wada Plate 268 · Deep Slate Olive · Raw Sienna · Nile Blue · Light Brown Drab',
    studioMode: 'dark',
    swatch: '#E29A52',
    ground: '#1A2019',
    surface: '#232B21',
    raised: '#2F382C',
    cursorline: '#20271E',
    selection: '#34423B',
    preview: '#3D3320',
    flash: '#5F4A22',
    pair: '#2C3F37',
    ink: '#ECE9DC',
    secondary: '#C9CBBA',
    muted: '#B2B6A3',
    faint: '#798270',
    border: '#37402F',
    focus: '#E29A52',
    onFocus: '#1C1206',
    ok: '#B4CF86',
    info: '#BCE4E5',
    warn: '#E0B25E',
    danger: '#F0998A',
    onDanger: '#1C1206',
    modeInsert: '#BCE4E5',
    modeVisual: '#D3B2B1',
    modePending: '#E0B25E',
    diffAddBg: '#213527',
    diffDelBg: '#3D2A24',
    diffAddWordBg: '#2F5238',
    diffDelWordBg: '#66382A',
    hunkBg: '#253129',
    synKeyword: '#DCAB9F',
    synString: '#B4CF86',
    synType: '#BCE4E5',
    synFunc: '#ECE9DC',
    synConst: '#B4CF86',
    synComment: '#B2B6A3',
    synOp: '#C9CBBA',
  },
  'alder-dark': {
    id: 'alder-dark',
    name: 'Alder Dark',
    shortName: 'Alder Dark',
    wadaRef: 'Alder Linux Warm Charcoal · Copper · Fen Blue · Moss Green · Ochre',
    studioMode: 'dark',
    swatch: '#EDA06E',
    ground: '#181715',
    surface: '#211F1C',
    raised: '#2A2723',
    cursorline: '#1E1C19',
    selection: '#293840',
    preview: '#3A2E25',
    flash: '#5D4824',
    pair: '#263834',
    ink: '#EFEBE3',
    secondary: '#CAC4B9',
    muted: '#948E83',
    faint: '#6D675E',
    border: '#3A352F',
    focus: '#EDA06E',
    onFocus: '#181410',
    ok: '#8CCBA6',
    info: '#74A9CC',
    warn: '#E6B863',
    danger: '#EC8179',
    onDanger: '#1C1211',
    modeInsert: '#8CCBA6',
    modeVisual: '#74A9CC',
    modePending: '#E6B863',
    diffAddBg: '#1B2B21',
    diffDelBg: '#311D1C',
    diffAddWordBg: '#274131',
    diffDelWordBg: '#4B2927',
    hunkBg: '#22282F',
    synKeyword: '#74A9CC',
    synString: '#8CCBA6',
    synType: '#C0A3E8',
    synFunc: '#EFEBE3',
    synConst: '#E6B863',
    synComment: '#948E83',
    synOp: '#ADA69B',
  },
  'collet-dark': {
    id: 'collet-dark',
    name: 'Collet Dark',
    shortName: 'Collet Dark',
    wadaRef: 'Carbon Canon Deep Slate · Amber Brass · Verdigris · Steel Blue',
    studioMode: 'dark',
    swatch: '#E3A54B',
    ground: '#11181F',
    surface: '#162029',
    raised: '#1C2833',
    cursorline: '#151E27',
    selection: '#243443',
    preview: '#2C2A24',
    flash: '#574620',
    pair: '#1D3338',
    ink: '#EAE5DB',
    secondary: '#C6CCD2',
    muted: '#8493A0',
    faint: '#5D6C78',
    border: '#283745',
    focus: '#E3A54B',
    onFocus: '#11161C',
    ok: '#57B89F',
    info: '#6AA9D4',
    warn: '#E0B04E',
    danger: '#E57B73',
    onDanger: '#1C1212',
    modeInsert: '#57B89F',
    modeVisual: '#6AA9D4',
    modePending: '#E0B04E',
    diffAddBg: '#142C26',
    diffDelBg: '#2F1A1C',
    diffAddWordBg: '#1E4439',
    diffDelWordBg: '#492528',
    hunkBg: '#192634',
    synKeyword: '#6AA9D4',
    synString: '#57B89F',
    synType: '#B69DE8',
    synFunc: '#EAE5DB',
    synConst: '#E0B04E',
    synComment: '#8493A0',
    synOp: '#9EADBA',
  },
  'alder-light': {
    id: 'alder-light',
    name: 'Alder Light',
    shortName: 'Light · Wada 343',
    wadaRef: 'Sanzo Wada Plate 343 · Warm Washi Paper · Burnt Sienna · Ivory Buff · Vandar Poel Blue',
    studioMode: 'light',
    swatch: '#8D3F16',
    ground: '#F7F4ED',
    surface: '#EFEBE1',
    raised: '#E2DDD1',
    cursorline: '#F1EDE4',
    selection: '#E3C993',
    preview: '#F5E5D5',
    flash: '#E9BE6C',
    pair: '#CFE0DC',
    ink: '#1D2320',
    secondary: '#424943',
    muted: '#4E5448',
    faint: '#7E7A71',
    border: '#D3CBBE',
    focus: '#8D3F16',
    onFocus: '#FFFFFF',
    ok: '#28583F',
    info: '#064F6E',
    warn: '#60470C',
    danger: '#8F2E25',
    onDanger: '#FFFFFF',
    modeInsert: '#28583F',
    modeVisual: '#064F6E',
    modePending: '#60470C',
    diffAddBg: '#E0EBDF',
    diffDelBg: '#F4DFDA',
    diffAddWordBg: '#BBD8C4',
    diffDelWordBg: '#EEBCB4',
    hunkBg: '#E8EFF5',
    synKeyword: '#064F6E',
    synString: '#3D5626',
    synType: '#0D5C74',
    synFunc: '#1D2320',
    synConst: '#3D5626',
    synComment: '#4E5448',
    synOp: '#424943',
  },
};

const SVG_NS = 'http://www.w3.org/2000/svg';

// Exact 8-level left fractional block elements (U+2588..U+258F)
const FRAC_BLOCKS = ['', '▏', '▎', '▍', '▌', '▋', '▊', '▉', '█'];
const FRAC_WEIGHTS = {
  '▏': 1 / 8,
  '▎': 2 / 8,
  '▍': 3 / 8,
  '▌': 4 / 8,
  '▋': 5 / 8,
  '▊': 6 / 8,
  '▉': 7 / 8,
  '█': 1.0,
};
// Vertical lower sparkline blocks (U+2581..U+2587)
const SPARK_WEIGHTS = {
  '▁': 1 / 8,
  '▂': 2 / 8,
  '▃': 3 / 8,
  '▄': 4 / 8,
  '▅': 5 / 8,
  '▆': 6 / 8,
  '▇': 7 / 8,
};

function svgEl(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

class TerminalGrid {
  constructor(cols, rows, defaultBg = 'ground', defaultFg = 'ink') {
    this.cols = cols;
    this.rows = rows;
    this.defaultBg = defaultBg;
    this.cells = new Array(rows);
    for (let r = 0; r < rows; r++) {
      const row = new Array(cols);
      for (let c = 0; c < cols; c++) {
        row[c] = {
          ch: ' ',
          fg: defaultFg,
          bg: defaultBg,
          bold: false,
          italic: false,
          dim: false,
          underline: false,
          solidBlock: false,
        };
      }
      this.cells[r] = row;
    }
  }

  setCell(col, row, ch, style = {}) {
    if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) return;
    const cur = this.cells[row][col];
    this.cells[row][col] = {
      ch,
      fg: style.fg !== undefined ? style.fg : cur.fg,
      bg: style.bg !== undefined ? style.bg : cur.bg,
      bold: Boolean(style.bold),
      italic: Boolean(style.italic),
      dim: Boolean(style.dim),
      underline: Boolean(style.underline),
      solidBlock: Boolean(style.solidBlock),
    };
  }

  fillRect(col, row, w, h, bg, fg = 'ink') {
    for (let r = row; r < row + h; r++) {
      if (r < 0 || r >= this.rows) continue;
      for (let c = col; c < col + w; c++) {
        if (c < 0 || c >= this.cols) continue;
        this.cells[r][c] = {
          ch: ' ',
          fg,
          bg,
          bold: false,
          italic: false,
          dim: false,
          underline: false,
          solidBlock: false,
        };
      }
    }
  }

  fillRow(row, bg, fg = 'ink') {
    this.fillRect(0, row, this.cols, 1, bg, fg);
  }

  put(col, row, text, style = {}) {
    if (row < 0 || row >= this.rows || !text) return col;
    const chars = Array.from(String(text));
    const limit = style.maxWidth !== undefined ? Math.min(this.cols, col + style.maxWidth) : this.cols;
    let x = col;
    for (let i = 0; i < chars.length && x < limit; i++) {
      if (x >= 0) {
        const cur = this.cells[row][x];
        this.cells[row][x] = {
          ch: chars[i],
          fg: style.fg !== undefined ? style.fg : cur.fg,
          bg: style.bg !== undefined ? style.bg : cur.bg,
          bold: Boolean(style.bold),
          italic: Boolean(style.italic),
          dim: Boolean(style.dim),
          underline: Boolean(style.underline),
          solidBlock: Boolean(style.solidBlock),
        };
      }
      x += 1;
    }
    return x;
  }

  putRight(rightEdgeExclusive, row, text, style = {}) {
    const len = Array.from(String(text)).length;
    return this.put(rightEdgeExclusive - len, row, text, style);
  }

  putPath(col, row, fullPath, opts = {}) {
    const bg = opts.bg;
    const dirFg = opts.dirFg || 'secondary';
    const baseFg = opts.baseFg || 'ink';
    const baseBold = Boolean(opts.bold);
    const idx = fullPath.lastIndexOf('/');
    if (idx === -1) {
      return this.put(col, row, fullPath, { fg: baseFg, bg, bold: baseBold });
    }
    const dir = fullPath.slice(0, idx + 1);
    const base = fullPath.slice(idx + 1);
    const x1 = this.put(col, row, dir, { fg: dirFg, bg });
    return this.put(x1, row, base, { fg: baseFg, bg, bold: baseBold });
  }

  putCmd(col, row, cmd, maxWidth, opts = {}) {
    const bg = opts.bg;
    const commFg = opts.commFg || 'ink';
    const argFg = opts.argFg || 'muted';
    const boldComm = Boolean(opts.boldComm);
    const limit = maxWidth !== undefined ? maxWidth : this.cols - col;
    const clipped = cmd.length > limit ? cmd.slice(0, Math.max(0, limit - 1)) + '…' : cmd;
    const sp = clipped.indexOf(' ');
    if (sp === -1) {
      return this.put(col, row, clipped, { fg: commFg, bg, bold: boldComm });
    }
    const head = clipped.slice(0, sp);
    const tail = clipped.slice(sp);
    const x1 = this.put(col, row, head, { fg: commFg, bg, bold: boldComm });
    return this.put(x1, row, tail, { fg: argFg, bg });
  }

  // Genuine 8-level Unicode fractional block bar (█ ▉ ▊ ▋ ▌ ▍ ▎ ▏) over calm hairline track
  fracBar(col, row, width, ratio, fg, opts = {}) {
    const clamped = Math.max(0, Math.min(1, ratio));
    const totalEighths = Math.round(clamped * width * 8);
    const full = Math.floor(totalEighths / 8);
    const rem = totalEighths % 8;
    const trackCh = opts.trackCh !== undefined ? opts.trackCh : '─';
    const trackFg = opts.trackFg || 'border';
    const bg = opts.bg;
    for (let i = 0; i < width; i++) {
      if (i < full) {
        this.put(col + i, row, '█', { fg, bg });
      } else if (i === full && rem > 0) {
        this.put(col + i, row, FRAC_BLOCKS[rem], { fg, bg });
      } else {
        this.put(col + i, row, trackCh, { fg: trackFg, bg });
      }
    }
  }

  // Stacked multi-series proportional bar (e.g. usr/sys/io or groves/apps/cache) in pure Unicode blocks
  stackedBar(col, row, width, segments, opts = {}) {
    const trackCh = opts.trackCh !== undefined ? opts.trackCh : '─';
    const trackFg = opts.trackFg || 'border';
    const bg = opts.bg;
    let cursor = 0;
    for (const seg of segments) {
      const cells = Math.round(Math.max(0, seg.ratio) * width);
      for (let i = 0; i < cells && cursor < width; i++) {
        this.put(col + cursor, row, '█', { fg: seg.fg, bg });
        cursor += 1;
      }
    }
    while (cursor < width) {
      this.put(col + cursor, row, trackCh, { fg: trackFg, bg });
      cursor += 1;
    }
  }

  // Legacy v0.1.0 ASCII bracketed bar [████░░░░]
  asciiBar(col, row, width, ratio, fg, opts = {}) {
    if (width < 3) return;
    const inner = width - 2;
    const filled = Math.min(inner, Math.floor(Math.max(0, Math.min(1, ratio)) * inner));
    const bg = opts.bg;
    const trackFg = opts.trackFg || 'faint';
    this.put(col, row, '[', { fg: trackFg, bg });
    for (let i = 0; i < inner; i++) {
      this.put(col + 1 + i, row, i < filled ? '█' : '░', { fg: i < filled ? fg : trackFg, bg });
    }
    this.put(col + 1 + inner, row, ']', { fg: trackFg, bg });
  }

  // Strop ruled heading: ─ Label ────────── meta
  ruledHeading(col, row, width, label, meta = '', opts = {}) {
    const active = Boolean(opts.active);
    const bg = opts.bg;
    const lineFg = active ? 'muted' : 'border';
    const titleFg = active ? 'ink' : 'secondary';
    this.put(col, row, '─ ', { fg: lineFg, bg });
    const x1 = this.put(col + 2, row, label, { fg: titleFg, bg, bold: true });
    this.put(x1, row, ' ', { fg: lineFg, bg });
    const metaLen = meta ? Array.from(meta).length + 1 : 0;
    const ruleLen = Math.max(0, col + width - (x1 + 1) - metaLen);
    if (ruleLen > 0) {
      this.put(x1 + 1, row, '─'.repeat(ruleLen), { fg: lineFg, bg });
    }
    if (meta) {
      this.putRight(col + width, row, meta, { fg: opts.metaFg || 'secondary', bg });
    }
  }

  // Strop whole-chord keycap bottom rail (raised keycap + muted label on surface)
  keycapBar(row, pairs, rightText = '', opts = {}) {
    const barBg = opts.bg || 'surface';
    const chipBg = opts.chipBg || 'raised';
    const keyFg = opts.keyFg || 'focus';
    const labelFg = opts.labelFg || 'muted';
    this.fillRow(row, barBg);

    let x = 1;
    if (opts.stamp) {
      const s = ` ${opts.stamp} `;
      this.put(0, row, s, { fg: opts.stampFg || 'onFocus', bg: opts.stampBg || 'focus', bold: true });
      x = Array.from(s).length + 2;
    }

    const rightLen = rightText ? Array.from(rightText).length + 2 : 0;
    const maxLeft = this.cols - rightLen - 1;
    for (const [key, label] of pairs) {
      const kLen = Array.from(key).length;
      const lLen = Array.from(label).length;
      const chordW = kLen + 2 + 1 + lLen + 2;
      if (x + chordW > maxLeft) break;
      this.put(x, row, ` ${key} `, { fg: keyFg, bg: chipBg, bold: true });
      x += kLen + 2;
      this.put(x, row, ` ${label}`, { fg: labelFg, bg: barBg });
      x += lLen + 3;
    }
    if (rightText) {
      this.putRight(this.cols - 1, row, rightText, { fg: opts.rightFg || 'muted', bg: barBg });
    }
  }

  toSvg(palette, options = {}) {
    const cellW = options.cellW || 8.1;
    const cellH = options.cellH || 18.0;
    const padX = options.padX !== undefined ? options.padX : 14;
    const padY = options.padY !== undefined ? options.padY : 12;
    const showGrid = Boolean(options.showGrid);
    const label = options.label || 'Terminal look-plate';

    const width = Math.round((this.cols * cellW + padX * 2) * 10) / 10;
    const height = Math.round((this.rows * cellH + padY * 2) * 10) / 10;

    const root = svgEl('svg', {
      viewBox: `0 0 ${width} ${height}`,
      width,
      height,
      role: 'img',
      'aria-label': label,
      class: 'cell-plate',
      'data-cols': this.cols,
      'data-rows': this.rows,
      'data-cellw': cellW,
      'data-cellh': cellH,
      'data-padx': padX,
      'data-pady': padY,
    });

    const colorOf = key => (key && palette[key] ? palette[key] : key || palette.ground);
    const baseFill = colorOf(this.defaultBg);

    root.append(svgEl('rect', { x: 0, y: 0, width, height, fill: baseFill }));

    // Coalesced per-row background plane fills
    const bgLayer = svgEl('g', { 'shape-rendering': 'crispEdges' });
    for (let r = 0; r < this.rows; r++) {
      const row = this.cells[r];
      let c = 0;
      while (c < this.cols) {
        const bg = row[c].bg;
        let end = c + 1;
        while (end < this.cols && row[end].bg === bg) end++;
        if (bg !== this.defaultBg) {
          bgLayer.append(svgEl('rect', {
            x: (padX + c * cellW).toFixed(2),
            y: (padY + r * cellH).toFixed(2),
            width: ((end - c) * cellW + 0.15).toFixed(2),
            height: (cellH + 0.15).toFixed(2),
            fill: colorOf(bg),
          }));
        }
        c = end;
      }
    }
    root.append(bgLayer);

    const glyphLayer = svgEl('g', {});
    const textLayer = svgEl('g', {
      'font-family': "'Cascadia Mono', Consolas, 'DejaVu Sans Mono', ui-monospace, Menlo, monospace",
      'font-size': '13.5',
    });

    const drawCustomGlyph = (cell, x, y, fgHex, isRail) => {
      const ch = cell.ch;
      const op = cell.dim ? '0.52' : null;
      const attrs = extra => (op ? { ...extra, opacity: op } : extra);

      if (FRAC_WEIGHTS[ch] !== undefined) {
        if (isRail) {
          glyphLayer.append(svgEl('rect', attrs({
            x: x.toFixed(2),
            y: y.toFixed(2),
            width: Math.max(3.2, cellW * 0.44).toFixed(2),
            height: cellH.toFixed(2),
            fill: fgHex,
            'shape-rendering': 'crispEdges',
          })));
          return true;
        }
        const vInset = cell.solidBlock ? 0 : 3.2;
        const w = cellW * FRAC_WEIGHTS[ch];
        glyphLayer.append(svgEl('rect', attrs({
          x: x.toFixed(2),
          y: (y + vInset).toFixed(2),
          width: (w + (ch === '█' ? 0.15 : 0)).toFixed(2),
          height: (cellH - vInset * 2).toFixed(2),
          fill: fgHex,
          'shape-rendering': 'crispEdges',
        })));
        return true;
      }
      if (SPARK_WEIGHTS[ch] !== undefined) {
        const inset = cell.solidBlock ? 0 : 2;
        const gap = cell.solidBlock ? 0 : 0.8;
        const sh = Math.max(2, (cellH - inset * 2) * SPARK_WEIGHTS[ch]);
        glyphLayer.append(svgEl('rect', attrs({
          x: (x + gap).toFixed(2),
          y: (y + cellH - inset - sh).toFixed(2),
          width: (cellW - gap * 2 + (cell.solidBlock ? 0.15 : 0)).toFixed(2),
          height: sh.toFixed(2),
          fill: fgHex,
          'shape-rendering': 'crispEdges',
        })));
        return true;
      }
      if (ch === '░') {
        glyphLayer.append(svgEl('rect', attrs({
          x: (x + 0.5).toFixed(2),
          y: (y + 3.2).toFixed(2),
          width: (cellW - 1).toFixed(2),
          height: (cellH - 6.4).toFixed(2),
          fill: fgHex,
          opacity: '0.26',
          'shape-rendering': 'crispEdges',
        })));
        return true;
      }
      const cx = x + cellW / 2;
      const cy = y + cellH / 2;
      const lineBase = { stroke: fgHex, 'stroke-width': '1.2', fill: 'none', 'stroke-linecap': 'square' };
      if (ch === '─') {
        glyphLayer.append(svgEl('line', attrs({ ...lineBase, x1: x.toFixed(2), y1: cy.toFixed(2), x2: (x + cellW).toFixed(2), y2: cy.toFixed(2) })));
        return true;
      }
      if (ch === '━') {
        glyphLayer.append(svgEl('line', attrs({ ...lineBase, 'stroke-width': '2.4', x1: x.toFixed(2), y1: cy.toFixed(2), x2: (x + cellW).toFixed(2), y2: cy.toFixed(2) })));
        return true;
      }
      if (ch === '│') {
        glyphLayer.append(svgEl('line', attrs({ ...lineBase, x1: cx.toFixed(2), y1: y.toFixed(2), x2: cx.toFixed(2), y2: (y + cellH).toFixed(2) })));
        return true;
      }
      if (ch === '┃') {
        glyphLayer.append(svgEl('line', attrs({ ...lineBase, 'stroke-width': '2.4', x1: cx.toFixed(2), y1: y.toFixed(2), x2: cx.toFixed(2), y2: (y + cellH).toFixed(2) })));
        return true;
      }
      if (ch === '┆') {
        glyphLayer.append(svgEl('line', attrs({ ...lineBase, x1: cx.toFixed(2), y1: (y + 1).toFixed(2), x2: cx.toFixed(2), y2: (y + cellH - 1).toFixed(2), 'stroke-dasharray': '2.5 3' })));
        return true;
      }
      if (ch === '├') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${cx.toFixed(2)} ${y.toFixed(2)}V${(y + cellH).toFixed(2)}M${cx.toFixed(2)} ${cy.toFixed(2)}H${(x + cellW).toFixed(2)}` })));
        return true;
      }
      if (ch === '┤') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${cx.toFixed(2)} ${y.toFixed(2)}V${(y + cellH).toFixed(2)}M${x.toFixed(2)} ${cy.toFixed(2)}H${cx.toFixed(2)}` })));
        return true;
      }
      if (ch === '┬') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${x.toFixed(2)} ${cy.toFixed(2)}H${(x + cellW).toFixed(2)}M${cx.toFixed(2)} ${cy.toFixed(2)}V${(y + cellH).toFixed(2)}` })));
        return true;
      }
      if (ch === '┴') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${x.toFixed(2)} ${cy.toFixed(2)}H${(x + cellW).toFixed(2)}M${cx.toFixed(2)} ${y.toFixed(2)}V${cy.toFixed(2)}` })));
        return true;
      }
      if (ch === '┼') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${x.toFixed(2)} ${cy.toFixed(2)}H${(x + cellW).toFixed(2)}M${cx.toFixed(2)} ${y.toFixed(2)}V${(y + cellH).toFixed(2)}` })));
        return true;
      }
      if (ch === '└') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${cx.toFixed(2)} ${y.toFixed(2)}V${cy.toFixed(2)}H${(x + cellW).toFixed(2)}` })));
        return true;
      }
      if (ch === '╭') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${(x + cellW).toFixed(2)} ${cy.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${cx.toFixed(2)} ${(y + cellH).toFixed(2)}` })));
        return true;
      }
      if (ch === '╮') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${x.toFixed(2)} ${cy.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${cx.toFixed(2)} ${(y + cellH).toFixed(2)}` })));
        return true;
      }
      if (ch === '╰') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${cx.toFixed(2)} ${y.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${(x + cellW).toFixed(2)} ${cy.toFixed(2)}` })));
        return true;
      }
      if (ch === '╯') {
        glyphLayer.append(svgEl('path', attrs({ ...lineBase, d: `M${cx.toFixed(2)} ${y.toFixed(2)}Q${cx.toFixed(2)} ${cy.toFixed(2)} ${x.toFixed(2)} ${cy.toFixed(2)}` })));
        return true;
      }
      return false;
    };

    const isCustom = ch => (
      FRAC_WEIGHTS[ch] !== undefined ||
      SPARK_WEIGHTS[ch] !== undefined ||
      ch === '░' || ch === '─' || ch === '━' || ch === '│' || ch === '┃' || ch === '┆' ||
      ch === '├' || ch === '┤' || ch === '┬' || ch === '┴' || ch === '┼' ||
      ch === '└' || ch === '╭' || ch === '╮' || ch === '╰' || ch === '╯'
    );

    for (let r = 0; r < this.rows; r++) {
      const row = this.cells[r];
      const yTop = padY + r * cellH;
      const yBase = yTop + 13.6;
      let c = 0;
      while (c < this.cols) {
        const cell = row[c];
        if (cell.ch === ' ' && !cell.underline) {
          c += 1;
          continue;
        }
        const fgHex = colorOf(cell.fg);
        if (isCustom(cell.ch)) {
          // A half block on its own marks the selected row. Beside a bar or its track it is part of the bar.
          const inBar = (c > 0 && row[c - 1].ch === '█') || (c + 1 < this.cols && '─·'.includes(row[c + 1].ch));
          drawCustomGlyph(cell, padX + c * cellW, yTop, fgHex, cell.ch === '▌' && !cell.solidBlock && !inBar);
          c += 1;
          continue;
        }
        let end = c + 1;
        let runStr = cell.ch;
        while (end < this.cols) {
          const nxt = row[end];
          if (isCustom(nxt.ch)) break;
          if (nxt.ch === ' ' && !nxt.underline) {
            if (end + 1 < this.cols) {
              const aft = row[end + 1];
              if (
                !isCustom(aft.ch) && aft.ch !== ' ' &&
                aft.fg === cell.fg && aft.bold === cell.bold &&
                aft.italic === cell.italic && aft.dim === cell.dim &&
                aft.underline === cell.underline
              ) {
                runStr += ' ';
                end += 1;
                continue;
              }
            }
            break;
          }
          if (
            nxt.fg === cell.fg && nxt.bold === cell.bold &&
            nxt.italic === cell.italic && nxt.dim === cell.dim &&
            nxt.underline === cell.underline
          ) {
            runStr += nxt.ch;
            end += 1;
          } else {
            break;
          }
        }
        const runLen = end - c;
        const tAttrs = {
          x: (padX + c * cellW).toFixed(2),
          y: yBase.toFixed(2),
          fill: fgHex,
          textLength: (runLen * cellW).toFixed(2),
          lengthAdjust: 'spacingAndGlyphs',
        };
        if (cell.bold) tAttrs['font-weight'] = '700';
        if (cell.italic) tAttrs['font-style'] = 'italic';
        if (cell.dim) tAttrs.opacity = '0.52';
        if (cell.underline) tAttrs['text-decoration'] = 'underline';
        const tNode = svgEl('text', tAttrs);
        tNode.textContent = runStr.replaceAll(' ', '\u00A0');
        textLayer.append(tNode);
        c = end;
      }
    }

    root.append(glyphLayer);
    root.append(textLayer);

    if (showGrid) {
      const gridGroup = svgEl('g', {
        stroke: colorOf('focus'),
        'stroke-opacity': '0.16',
        'stroke-width': '0.5',
        'shape-rendering': 'crispEdges',
      });
      for (let c = 0; c <= this.cols; c++) {
        const x = (padX + c * cellW).toFixed(2);
        gridGroup.append(svgEl('line', { x1: x, y1: padY, x2: x, y2: padY + this.rows * cellH }));
      }
      for (let r = 0; r <= this.rows; r++) {
        const y = (padY + r * cellH).toFixed(2);
        gridGroup.append(svgEl('line', { x1: padX, y1: y, x2: padX + this.cols * cellW, y2: y }));
      }
      root.append(gridGroup);
    }

    return root;
  }
}

window.TerminalGrid = TerminalGrid;

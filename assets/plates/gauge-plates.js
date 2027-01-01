/* Reference plates for gauge v0.7.0, copied verbatim from collet-dev/collet,
 * tests/plates/gauge/<name>.plate. Collet's own tests compare the program's output with
 * these files. Do not edit them by hand: copy the new files over when Collet changes them. */

window.COLLET_GAUGE_PLATES = {
  g1_broadsheet: `# plate: gauge/g1_broadsheet · size: 120x31 · palette: strop-copper
| GAUGE   alder-workstation  · up 1d 14h · load 1.42 1.18 0.96          p Procs   t Tree   F Groves   o Ports    ● 1.0s  |
|──────────────────────────────────────────────────────────────────────━━━━━━━━━─────────────────────────────────────────|
|                                                                                                                        |
|  COMPUTE  60.1%  ▇▆▅▅▅▆▇▇▆▅▆▇▇▆▅▅▆▆▆▅▆▆▆▅▅  54°C · 4.2GHz  │  MEMORY  14.7 GiB / 32.0 GiB · 46.2%          zram 3.1:1  |
|  ███████████████████████████████████─────────────────────  │  ████████████████████████████████████───────────────────  |
|  ▪ usr 51%  ▪ sys 8%  ▪ io 1%      PSI cpu 0.4% · io 0.1%  │  ▪ groves 5.0G  ▪ apps 9.7G  ▪ cache 6.3G       swp 410M  |
|── CORES 2 of 8 at 80% or more ────────────────────────────────────────────────────────────────────────────── C hides ──|
|    100         ▅▅▅▅▅▅▅                 ▂▂▂▂▂▂▂         ▄▄▄▄▄▄▄                                                         |
|        ▅▅▅▅▅▅▅ ███████ ▃▃▃▃▃▃▃         ███████ ▇▇▇▇▇▇▇ ███████ ▅▅▅▅▅▅▅                                                 |
|      0 ███████ ███████ ███████ ▇▇▇▇▇▇▇ ███████ ███████ ███████ ███████                                                 |
|  busy%      54      88      46      28      76      62      84      55                                                 |
|  core       00      01      02      03      04      05      06      07                                                 |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|      PID  USER    GROVE              CPU% ↓  LOAD       MEM    IO/s  COMMAND                                           |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|▌    1842  tarek   ● alder-dev         148.0  █████▌    1.5G   13.5M  rustc --crate-name collet_proc --edition=2024 -C… |
|     1891  tarek   ● alder-dev          96.0  ███▋··    1.0G    8.0M  rustc --crate-name collet_diff --edition=2024 -C… |
|     1840  tarek   ● alder-dev          29.0  █▏····    312M    3.9M  cargo test --workspace --all-targets              |
|     1622  tarek   ● alder-dev          15.0  ▌·····    1.1G    625K  rust-analyzer --log-file /tmp/ra.log              |
|     2104  pg      ● alder-dev           6.0  ▎·····    488M    2.6M  postgres -D /var/lib/postgresql/data -p 5432      |
|     2418  tarek   ● cadence             4.0  ▏·····    284M    125K  lake build Calculus.Laws --jobs 4                 |
|     1120  tarek   session-2.scope       2.0  ······    186M   64.0K  strop crates/collet-proc/src/view.rs              |
|     2490  tarek   ● cadence             2.0  ······    126M       —  cadence serve --bind 127.0.0.1:3000               |
|      912  root    caddy.service         1.0  ······   48.0M   12.0K  caddy run --config /etc/caddy/Caddyfile           |
|        1  root    host                  0.0  ······   13.0M       —  /sbin/init splash                                 |
|      618  root    caddy.service         0.0  ······   22.0M       —  podman system service --time=0                    |
|     1802  tarek   ● alder-dev           0.0  ······   18.0M       —  conmon [grove:alder-dev]                          |
|     2401  tarek   ● cadence             0.0  ······   16.0M       —  conmon [grove:cadence]                            |
|                                                                                                                        |
|                                                                                                                        |
|  /  filter   ↵  dossier   Tab  next view   ?  all keys   q  quit   x  signal                       13 tasks · 2 groves |

00: 1:-/focus 5:on_focus/focus+b 1:-/focus 2:-/surface 17:ink/surface+b 2:-/surface 1:muted/surface 1:-/surface 2:muted/surface 1:-/surface 2:muted/surface 1:-/surface 3:muted/surface 1:-/surface 1:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 9:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 5:focus/raised+b 1:-/raised 2:-/surface 1:ink/surface+b 1:-/surface 4:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 6:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 5:muted/surface 4:-/surface 1:ok/surface 1:-/surface 4:ok/surface 2:-/surface
01: 70:border/surface 9:focus/surface 41:border/surface
02: 120:-/surface
03: 2:-/surface 7:muted/surface+b 2:-/surface 5:ink/surface+b 2:-/surface 6:ok/surface 2:warn/surface 4:ok/surface 1:warn/surface 12:ok/surface 2:-/surface 4:muted/surface 1:-/surface 1:muted/surface 1:-/surface 6:muted/surface 2:-/surface 1:border/surface 2:-/surface 6:muted/surface+b 2:-/surface 4:ink/surface+b 1:-/surface 3:ink/surface+b 1:-/surface 1:ink/surface+b 1:-/surface 4:ink/surface+b 1:-/surface 3:ink/surface+b 1:-/surface 1:border/surface 1:-/surface 5:info/surface+b 10:-/surface 4:muted/surface 1:-/surface 5:muted/surface 2:-/surface
04: 2:-/surface 29:ok/surface 5:info/surface 1:warn/surface 21:border/surface 2:-/surface 1:border/surface 2:-/surface 9:ok/surface 16:info/surface 11:syn_string/surface 19:border/surface 2:-/surface
05: 2:-/surface 1:ok/surface 1:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 2:-/surface 1:info/surface 1:-/surface 3:secondary/surface 1:-/surface 2:secondary/surface 2:-/surface 1:warn/surface 1:-/surface 2:secondary/surface 1:-/surface 2:secondary/surface 6:-/surface 3:muted/surface 1:-/surface 3:muted/surface 1:-/surface 4:muted/surface 1:-/surface 1:muted/surface 1:-/surface 2:muted/surface 1:-/surface 4:muted/surface 2:-/surface 1:border/surface 2:-/surface 1:ok/surface 1:-/surface 6:secondary/surface 1:-/surface 4:secondary/surface 2:-/surface 1:info/surface 1:-/surface 4:secondary/surface 1:-/surface 4:secondary/surface 2:-/surface 1:syn_string/surface 1:-/surface 5:secondary/surface 1:-/surface 4:secondary/surface 7:-/surface 3:muted/surface 1:-/surface 4:muted/surface 2:-/surface
06: 2:border/surface 1:-/surface 5:ink/surface+b 1:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 78:border/surface 1:-/surface 1:muted/surface 1:-/surface 5:muted/surface 1:-/surface 2:border/surface
07: 4:-/surface 3:muted/surface 9:-/surface 7:warn/surface 17:-/surface 7:ok/surface 9:-/surface 7:warn/surface 57:-/surface
08: 8:-/surface 7:ok/surface 1:-/surface 7:warn/surface 1:-/surface 7:ok/surface 9:-/surface 7:ok/surface 1:-/surface 7:ok/surface 1:-/surface 7:warn/surface 1:-/surface 7:ok/surface 49:-/surface
09: 6:-/surface 1:muted/surface 1:-/surface 7:ok/surface 1:-/surface 7:warn/surface 1:-/surface 7:ok/surface 1:-/surface 7:ok/surface 1:-/surface 7:ok/surface 1:-/surface 7:ok/surface 1:-/surface 7:warn/surface 1:-/surface 7:ok/surface 49:-/surface
10: 2:-/surface 5:muted/surface 6:-/surface 2:secondary/surface 6:-/surface 2:warn/surface+b 6:-/surface 2:secondary/surface 6:-/surface 2:secondary/surface 6:-/surface 2:secondary/surface 6:-/surface 2:secondary/surface 6:-/surface 2:warn/surface+b 6:-/surface 2:secondary/surface 49:-/surface
11: 2:-/surface 4:muted/surface 7:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 49:-/surface
12: 120:border/ground
13: 6:-/ground 3:muted/ground+b 2:-/ground 4:muted/ground+b 4:-/ground 5:muted/ground+b 14:-/ground 4:focus/ground+b 1:-/ground 1:focus/ground+b 2:-/ground 4:muted/ground+b 7:-/ground 3:muted/ground+b 4:-/ground 4:muted/ground+b 2:-/ground 7:muted/ground+b 43:-/ground
14: 120:border/ground
15: 1:focus/selection 4:-/selection 4:ink/selection+b 2:-/selection 5:ink/selection 3:-/selection 1:ink/selection+b 1:-/selection 9:ink/selection+b 9:-/selection 5:ink/selection+b 2:-/selection 6:focus/selection 4:-/selection 4:ink/selection 3:-/selection 5:muted/selection 2:-/selection 5:ink/selection+b 1:-/selection 12:secondary/selection 1:-/selection 11:secondary/selection 1:-/selection 14:secondary/selection 1:-/selection 3:secondary/selection 1:-/selection
16: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:warn/ground+b 2:-/ground 4:warn/ground 2:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 5:ink/ground 1:-/ground 12:muted/ground 1:-/ground 11:muted/ground 1:-/ground 14:muted/ground 1:-/ground 3:muted/ground 1:-/ground
17: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:ink/ground 2:-/ground 2:ok/ground 4:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 5:ink/ground 1:-/ground 4:muted/ground 1:-/ground 11:muted/ground 1:-/ground 13:muted/ground 14:-/ground
18: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 13:ink/ground 1:-/ground 10:muted/ground 1:-/ground 11:muted/ground 14:-/ground
19: 5:-/ground 4:muted/ground 2:-/ground 2:secondary/ground 6:-/ground 1:ok/ground 1:-/ground 9:ok/ground 11:-/ground 3:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 8:ink/ground 1:-/ground 2:muted/ground 1:-/ground 24:muted/ground 1:-/ground 2:muted/ground 1:-/ground 4:muted/ground 6:-/ground
20: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 4:ink/ground 1:-/ground 5:muted/ground 1:-/ground 13:muted/ground 1:-/ground 6:muted/ground 1:-/ground 1:muted/ground 17:-/ground
21: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 15:muted/ground 7:-/ground 3:secondary/ground 2:-/ground 6:border/ground 4:-/ground 4:secondary/ground 3:-/ground 5:muted/ground 2:-/ground 5:ink/ground 1:-/ground 30:muted/ground 14:-/ground
22: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 6:border/ground 4:-/ground 4:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 7:ink/ground 1:-/ground 5:muted/ground 1:-/ground 6:muted/ground 1:-/ground 14:muted/ground 15:-/ground
23: 6:-/ground 3:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 13:muted/ground 9:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 3:-/ground 5:muted/ground 2:-/ground 5:ink/ground 1:-/ground 3:muted/ground 1:-/ground 8:muted/ground 1:-/ground 20:muted/ground 11:-/ground
24: 8:-/ground 1:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 18:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 10:ink/ground 1:-/ground 6:muted/ground 33:-/ground
25: 6:-/ground 3:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 13:muted/ground 9:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 6:muted/ground 1:-/ground 7:muted/ground 1:-/ground 8:muted/ground 20:-/ground
26: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 11:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 17:muted/ground 26:-/ground
27: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 15:muted/ground 28:-/ground
28: 120:-/ground
29: 120:-/ground
30: 1:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 6:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 7:muted/surface 2:-/surface 1:-/raised 3:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 3:muted/surface 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 6:muted/surface 23:-/surface 2:muted/surface 1:-/surface 5:muted/surface 1:-/surface 1:muted/surface 1:-/surface 1:muted/surface 1:-/surface 6:muted/surface 1:-/surface
`,
  g1_signal: `# plate: gauge/g1_signal · size: 120x31 · palette: strop-copper
| GAUGE   alder-workstation  · up 1d 14h · load 1.42 1.18 0.96          p Procs   t Tree   F Groves   o Ports    ● 1.0s  |
|──────────────────────────────────────────────────────────────────────━━━━━━━━━─────────────────────────────────────────|
|                                                                                                                        |
|  COMPUTE  60.1%  ▇▆▅▅▅▆▇▇▆▅▆▇▇▆▅▅▆▆▆▅▆▆▆▅▅  54°C · 4.2GHz  │  MEMORY  14.7 GiB / 32.0 GiB · 46.2%          zram 3.1:1  |
|  ███████████████████████████████████─────────────────────  │  ████████████████████████████████████───────────────────  |
|  ▪ usr 51%  ▪ sys 8%  ▪ io 1%      PSI cpu 0.4% · io 0.1%  │  ▪ groves 5.0G  ▪ apps 9.7G  ▪ cache 6.3G       swp 410M  |
|── CORES 2 of 8 at 80% or more ────────────────────────────────────────────────────────────────────────────── C hides ──|
|    100         ▅▅▅▅▅▅▅                 ▂▂▂▂▂▂▂         ▄▄▄▄▄▄▄                                                         |
|        ▅▅▅▅▅▅▅ ███████ ▃▃▃▃▃▃▃         ███████ ▇▇▇▇▇▇▇ ███████ ▅▅▅▅▅▅▅                                                 |
|      0 ███████ ███████ ███████ ▇▇▇▇▇▇▇ ███████ ███████ ███████ ███████                                                 |
|  busy%      54      88      46      28      76      62      84      55                                                 |
|  core       00      01      02      03      04      05      06      07                                                 |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|      PID  USER    GROVE              CPU% ↓  LOAD       MEM    IO/s  COMMAND                                           |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|▌    1842  tarek   ● alder-dev         148.0  █████▌    1.5G   13.5M  rustc --crate-name collet_proc --edition=2024 -C… |
|     1891  tarek   ● alder-dev          96.0  ███▋··    1.0G    8.0M  rustc --crate-name collet_diff --edition=2024 -C… |
|     1840  tarek   ● alder-dev          29.0  █▏····    312M    3.9M  cargo test --workspace --all-targets              |
|     1622  tarek   ● alder-dev          15.0  ▌·····    1.1G    625K  rust-analyzer --log-file /tmp/ra.log              |
|     2104  pg      ● alder-dev           6.0  ▎·····    488M    2.6M  postgres -D /var/lib/postgresql/data -p 5432      |
|     2418  tarek   ● cadence             4.0  ▏·····    284M    125K  lake build Calculus.Laws --jobs 4                 |
|     1120  tarek   session-2.scope       2.0  ······    186M   64.0K  strop crates/collet-proc/src/view.rs              |
|     2490  tarek   ● cadence             2.0  ······    126M       —  cadence serve --bind 127.0.0.1:3000               |
|      912  root    caddy.service         1.0  ······   48.0M   12.0K  caddy run --config /etc/caddy/Caddyfile           |
|        1  root    host                  0.0  ······   13.0M       —  /sbin/init splash                                 |
|      618  root    caddy.service         0.0  ······   22.0M       —  podman system service --time=0                    |
|     1802  tarek   ● alder-dev           0.0  ······   18.0M       —  conmon [grove:alder-dev]                          |
|     2401  tarek   ● cadence             0.0  ······   16.0M       —  conmon [grove:cadence]                            |
|                                                                                                                        |
|                                                                                                                        |
| SIGNAL   PID 1842 · rustc (pidfd start 948120)   15 TERM    ←/→  sig   p  pgid   c  cgroup.kill    ↵ send · Esc cancel |

00: 1:-/focus 5:on_focus/focus+b 1:-/focus 2:-/surface 17:ink/surface+b 2:-/surface 1:muted/surface 1:-/surface 2:muted/surface 1:-/surface 2:muted/surface 1:-/surface 3:muted/surface 1:-/surface 1:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 9:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 5:focus/raised+b 1:-/raised 2:-/surface 1:ink/surface+b 1:-/surface 4:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 6:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 5:muted/surface 4:-/surface 1:ok/surface 1:-/surface 4:ok/surface 2:-/surface
01: 70:border/surface 9:focus/surface 41:border/surface
02: 120:-/surface
03: 2:-/surface 7:muted/surface+b 2:-/surface 5:ink/surface+b 2:-/surface 6:ok/surface 2:warn/surface 4:ok/surface 1:warn/surface 12:ok/surface 2:-/surface 4:muted/surface 1:-/surface 1:muted/surface 1:-/surface 6:muted/surface 2:-/surface 1:border/surface 2:-/surface 6:muted/surface+b 2:-/surface 4:ink/surface+b 1:-/surface 3:ink/surface+b 1:-/surface 1:ink/surface+b 1:-/surface 4:ink/surface+b 1:-/surface 3:ink/surface+b 1:-/surface 1:border/surface 1:-/surface 5:info/surface+b 10:-/surface 4:muted/surface 1:-/surface 5:muted/surface 2:-/surface
04: 2:-/surface 29:ok/surface 5:info/surface 1:warn/surface 21:border/surface 2:-/surface 1:border/surface 2:-/surface 9:ok/surface 16:info/surface 11:syn_string/surface 19:border/surface 2:-/surface
05: 2:-/surface 1:ok/surface 1:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 2:-/surface 1:info/surface 1:-/surface 3:secondary/surface 1:-/surface 2:secondary/surface 2:-/surface 1:warn/surface 1:-/surface 2:secondary/surface 1:-/surface 2:secondary/surface 6:-/surface 3:muted/surface 1:-/surface 3:muted/surface 1:-/surface 4:muted/surface 1:-/surface 1:muted/surface 1:-/surface 2:muted/surface 1:-/surface 4:muted/surface 2:-/surface 1:border/surface 2:-/surface 1:ok/surface 1:-/surface 6:secondary/surface 1:-/surface 4:secondary/surface 2:-/surface 1:info/surface 1:-/surface 4:secondary/surface 1:-/surface 4:secondary/surface 2:-/surface 1:syn_string/surface 1:-/surface 5:secondary/surface 1:-/surface 4:secondary/surface 7:-/surface 3:muted/surface 1:-/surface 4:muted/surface 2:-/surface
06: 2:border/surface 1:-/surface 5:ink/surface+b 1:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 78:border/surface 1:-/surface 1:muted/surface 1:-/surface 5:muted/surface 1:-/surface 2:border/surface
07: 4:-/surface 3:muted/surface 9:-/surface 7:warn/surface 17:-/surface 7:ok/surface 9:-/surface 7:warn/surface 57:-/surface
08: 8:-/surface 7:ok/surface 1:-/surface 7:warn/surface 1:-/surface 7:ok/surface 9:-/surface 7:ok/surface 1:-/surface 7:ok/surface 1:-/surface 7:warn/surface 1:-/surface 7:ok/surface 49:-/surface
09: 6:-/surface 1:muted/surface 1:-/surface 7:ok/surface 1:-/surface 7:warn/surface 1:-/surface 7:ok/surface 1:-/surface 7:ok/surface 1:-/surface 7:ok/surface 1:-/surface 7:ok/surface 1:-/surface 7:warn/surface 1:-/surface 7:ok/surface 49:-/surface
10: 2:-/surface 5:muted/surface 6:-/surface 2:secondary/surface 6:-/surface 2:warn/surface+b 6:-/surface 2:secondary/surface 6:-/surface 2:secondary/surface 6:-/surface 2:secondary/surface 6:-/surface 2:secondary/surface 6:-/surface 2:warn/surface+b 6:-/surface 2:secondary/surface 49:-/surface
11: 2:-/surface 4:muted/surface 7:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 6:-/surface 2:muted/surface 49:-/surface
12: 120:border/ground
13: 6:-/ground 3:muted/ground+b 2:-/ground 4:muted/ground+b 4:-/ground 5:muted/ground+b 14:-/ground 4:focus/ground+b 1:-/ground 1:focus/ground+b 2:-/ground 4:muted/ground+b 7:-/ground 3:muted/ground+b 4:-/ground 4:muted/ground+b 2:-/ground 7:muted/ground+b 43:-/ground
14: 120:border/ground
15: 1:focus/selection 4:-/selection 4:ink/selection+b 2:-/selection 5:ink/selection 3:-/selection 1:ink/selection+b 1:-/selection 9:ink/selection+b 9:-/selection 5:ink/selection+b 2:-/selection 6:focus/selection 4:-/selection 4:ink/selection 3:-/selection 5:muted/selection 2:-/selection 5:ink/selection+b 1:-/selection 12:secondary/selection 1:-/selection 11:secondary/selection 1:-/selection 14:secondary/selection 1:-/selection 3:secondary/selection 1:-/selection
16: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:warn/ground+b 2:-/ground 4:warn/ground 2:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 5:ink/ground 1:-/ground 12:muted/ground 1:-/ground 11:muted/ground 1:-/ground 14:muted/ground 1:-/ground 3:muted/ground 1:-/ground
17: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:ink/ground 2:-/ground 2:ok/ground 4:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 5:ink/ground 1:-/ground 4:muted/ground 1:-/ground 11:muted/ground 1:-/ground 13:muted/ground 14:-/ground
18: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 13:ink/ground 1:-/ground 10:muted/ground 1:-/ground 11:muted/ground 14:-/ground
19: 5:-/ground 4:muted/ground 2:-/ground 2:secondary/ground 6:-/ground 1:ok/ground 1:-/ground 9:ok/ground 11:-/ground 3:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 8:ink/ground 1:-/ground 2:muted/ground 1:-/ground 24:muted/ground 1:-/ground 2:muted/ground 1:-/ground 4:muted/ground 6:-/ground
20: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 4:ink/ground 1:-/ground 5:muted/ground 1:-/ground 13:muted/ground 1:-/ground 6:muted/ground 1:-/ground 1:muted/ground 17:-/ground
21: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 15:muted/ground 7:-/ground 3:secondary/ground 2:-/ground 6:border/ground 4:-/ground 4:secondary/ground 3:-/ground 5:muted/ground 2:-/ground 5:ink/ground 1:-/ground 30:muted/ground 14:-/ground
22: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 6:border/ground 4:-/ground 4:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 7:ink/ground 1:-/ground 5:muted/ground 1:-/ground 6:muted/ground 1:-/ground 14:muted/ground 15:-/ground
23: 6:-/ground 3:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 13:muted/ground 9:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 3:-/ground 5:muted/ground 2:-/ground 5:ink/ground 1:-/ground 3:muted/ground 1:-/ground 8:muted/ground 1:-/ground 20:muted/ground 11:-/ground
24: 8:-/ground 1:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 18:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 10:ink/ground 1:-/ground 6:muted/ground 33:-/ground
25: 6:-/ground 3:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 13:muted/ground 9:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 6:muted/ground 1:-/ground 7:muted/ground 1:-/ground 8:muted/ground 20:-/ground
26: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 11:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 17:muted/ground 26:-/ground
27: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 15:muted/ground 28:-/ground
28: 120:-/ground
29: 120:-/ground
30: 1:-/focus 6:on_focus/focus+b 1:-/focus 2:-/raised 3:ink/raised+b 1:-/raised 4:ink/raised+b 1:-/raised 1:ink/raised+b 1:-/raised 5:ink/raised+b 1:-/raised 6:secondary/raised 1:-/raised 5:secondary/raised 1:-/raised 7:secondary/raised 2:-/raised 1:-/surface 2:focus/surface+b 1:-/surface 4:focus/surface+b 1:-/surface 2:-/raised 1:-/surface 3:focus/surface+b 1:-/surface 1:-/raised 3:secondary/raised 2:-/raised 1:-/surface 1:focus/surface+b 1:-/surface 1:-/raised 4:secondary/raised 2:-/raised 1:-/surface 1:focus/surface+b 1:-/surface 1:-/raised 11:secondary/raised 4:-/raised 1:secondary/raised 1:-/raised 4:secondary/raised 1:-/raised 1:secondary/raised 1:-/raised 3:secondary/raised 1:-/raised 6:secondary/raised 1:-/raised
`,
  g1_wide_180x38_32core: `# plate: gauge/g1_wide_180x38_32core · size: 180x38 · palette: strop-copper
| GAUGE   alder-workstation  ·  up 1d 14h  ·  load 1.42 1.18 0.96  ·  32c                                                           p Procs   t Tree   F Groves   o Ports    ● 1.0s  |
|──────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────━━━━━━━━━─────────────────────────────────────────|
|                                                                                                                                                                                    |
|   COMPUTE  60.1%  alder-dev                      54°C · 4.2GHz   │   MEMORY  14.7 GiB / 32.0 GiB  ·  46.2%         zram 3.1:1   │   GROVES  2 active                9p · 5.0 GiB   |
|   █████████████████████████████████████───────────────────────   │   █████████████████████████████████████───────────────────   │   ● alder-dev 6p · 4.5G   ● cadence 3p · 426M    |
|   ▪ usr 51%  ▪ sys 8%  ▪ io 1%                                   │   ▪ groves 5.0G   ▪ apps 9.7G   ▪ cache 6.3G                 │   DISK  █████▊──────────  / 184G / 512G    36%   |
|   1-MIN  ▂▃▃▄▅▆▇▇▆▅▅▅▆▇▇▆▅▆▇▇▆▅▅▆▆▆▅▆▆▆▅▅                        │   SWAP    █▏────────────────────  410 MiB / 8.0 GiB   5.0%   │   I/O   R 18.0M/s  ·  W 6.0M/s                   |
|   BUSY   4 of 32 busy  c01 88%  c17 88%  c06 84%  c22 84%        │   AVAIL   17.1 GiB free + reclaimable                        │   PSI   cpu 0.4%  ·  mem 0.0%  ·  io 0.1%        |
|── CORES 4 of 32 at 80% or more ───────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────── C hides ──|
|    100      ▅▅▅▅           ▂▂▂▂      ▄▄▄▄                       ▁▁▁▁                            ▅▅▅▅           ▂▂▂▂      ▄▄▄▄                       ▁▁▁▁                           |
|        ▅▅▅▅ ████ ▃▃▃▃      ████ ▇▇▇▇ ████ ▅▅▅▅        ▃▃▃▃ ▁▁▁▁ ████                       ▅▅▅▅ ████ ▃▃▃▃      ████ ▇▇▇▇ ████ ▅▅▅▅        ▃▃▃▃ ▁▁▁▁ ████                           |
|      0 ████ ████ ████ ▇▇▇▇ ████ ████ ████ ████   ▅▅▅▅ ████ ████ ████ ▄▄▄▄ ▃▃▃▃ ▇▇▇▇ ▆▆▆▆   ████ ████ ████ ▇▇▇▇ ████ ████ ████ ████   ▅▅▅▅ ████ ████ ████ ▄▄▄▄ ▃▃▃▃ ▇▇▇▇ ▆▆▆▆       |
|  busy%   54   88   46   28   76   62   84   55     22   44   38   72   18   12   31   24     54   88   46   28   76   62   84   55     22   44   38   72   18   12   31   24       |
|  core    00   01   02   03   04   05   06   07     08   09   10   11   12   13   14   15     16   17   18   19   20   21   22   23     24   25   26   27   28   29   30   31       |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|      PID  USER    GROVE              CPU% ↓  LOAD       MEM    IO/s  COMMAND                                                                                                       |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|▌    1842  tarek   ● alder-dev         148.0  █████▌    1.5G   13.5M  rustc --crate-name collet_proc --edition=2024 -C opt-level=2 src/lib.rs                                       |
|     1891  tarek   ● alder-dev          96.0  ███▋··    1.0G    8.0M  rustc --crate-name collet_diff --edition=2024 -C debuginfo=2 src/lib.rs                                       |
|     1840  tarek   ● alder-dev          29.0  █▏····    312M    3.9M  cargo test --workspace --all-targets                                                                          |
|     1622  tarek   ● alder-dev          15.0  ▌·····    1.1G    625K  rust-analyzer --log-file /tmp/ra.log                                                                          |
|     2104  pg      ● alder-dev           6.0  ▎·····    488M    2.6M  postgres -D /var/lib/postgresql/data -p 5432                                                                  |
|     2418  tarek   ● cadence             4.0  ▏·····    284M    125K  lake build Calculus.Laws --jobs 4                                                                             |
|     1120  tarek   session-2.scope       2.0  ······    186M   64.0K  strop crates/collet-proc/src/view.rs                                                                          |
|     2490  tarek   ● cadence             2.0  ······    126M       —  cadence serve --bind 127.0.0.1:3000                                                                           |
|      912  root    caddy.service         1.0  ······   48.0M   12.0K  caddy run --config /etc/caddy/Caddyfile                                                                       |
|        1  root    host                  0.0  ······   13.0M       —  /sbin/init splash                                                                                             |
|      618  root    caddy.service         0.0  ······   22.0M       —  podman system service --time=0                                                                                |
|     1802  tarek   ● alder-dev           0.0  ······   18.0M       —  conmon [grove:alder-dev]                                                                                      |
|     2401  tarek   ● cadence             0.0  ······   16.0M       —  conmon [grove:cadence]                                                                                        |
|                                                                                                                                                                                    |
|                                                                                                                                                                                    |
|                                                                                                                                                                                    |
|                                                                                                                                                                                    |
|                                                                                                                                                                                    |
|                                                                                                                                                                                    |
|                                                                                                                                                                                    |
|  /  filter   ↵  dossier   Tab  next view   ?  all keys   q  quit   x  signal                                                                                   13 tasks · 2 groves |

00: 1:-/focus 5:on_focus/focus+b 1:-/focus 2:-/surface 17:ink/surface+b 2:-/surface 1:muted/surface 2:-/surface 2:muted/surface 1:-/surface 2:muted/surface 1:-/surface 3:muted/surface 2:-/surface 1:muted/surface 2:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 2:-/surface 1:muted/surface 2:-/surface 3:muted/surface 58:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 5:focus/raised+b 1:-/raised 2:-/surface 1:ink/surface+b 1:-/surface 4:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 6:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 5:muted/surface 4:-/surface 1:ok/surface 1:-/surface 4:ok/surface 2:-/surface
01: 130:border/surface 9:focus/surface 41:border/surface
02: 180:-/surface
03: 3:-/surface 7:muted/surface+b 2:-/surface 5:ink/surface+b 2:-/surface 9:secondary/surface 22:-/surface 4:muted/surface 1:-/surface 1:muted/surface 1:-/surface 6:muted/surface 3:-/surface 1:border/surface 3:-/surface 6:muted/surface+b 2:-/surface 4:ink/surface+b 1:-/surface 3:ink/surface+b 1:-/surface 1:ink/surface+b 1:-/surface 4:ink/surface+b 1:-/surface 3:ink/surface+b 2:-/surface 1:border/surface 2:-/surface 5:info/surface+b 9:-/surface 4:muted/surface 1:-/surface 5:muted/surface 3:-/surface 1:border/surface 3:-/surface 6:muted/surface+b 2:-/surface 1:ok/surface+b 1:-/surface 6:ok/surface+b 16:-/surface 2:muted/surface 1:-/surface 1:muted/surface 1:-/surface 3:muted/surface 1:-/surface 3:muted/surface 3:-/surface
04: 3:-/surface 31:ok/surface 5:info/surface 1:warn/surface 23:border/surface 3:-/surface 1:border/surface 3:-/surface 9:ok/surface 17:info/surface 11:syn_string/surface 19:border/surface 3:-/surface 1:border/surface 3:-/surface 1:ok/surface 1:-/surface 9:ok/surface+b 1:-/surface 2:muted/surface 1:-/surface 1:muted/surface 1:-/surface 4:muted/surface 3:-/surface 1:info/surface 1:-/surface 7:info/surface+b 1:-/surface 2:muted/surface 1:-/surface 1:muted/surface 1:-/surface 4:muted/surface 4:-/surface
05: 3:-/surface 1:ok/surface 1:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 2:-/surface 1:info/surface 1:-/surface 3:secondary/surface 1:-/surface 2:secondary/surface 2:-/surface 1:warn/surface 1:-/surface 2:secondary/surface 1:-/surface 2:secondary/surface 35:-/surface 1:border/surface 3:-/surface 1:ok/surface 1:-/surface 6:secondary/surface 1:-/surface 4:secondary/surface 3:-/surface 1:info/surface 1:-/surface 4:secondary/surface 1:-/surface 4:secondary/surface 3:-/surface 1:syn_string/surface 1:-/surface 5:secondary/surface 1:-/surface 4:secondary/surface 17:-/surface 1:border/surface 3:-/surface 4:muted/surface 2:-/surface 6:secondary/surface 10:border/surface 2:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 4:-/surface 3:muted/surface 3:-/surface
06: 3:-/surface 5:muted/surface 2:-/surface 6:ok/surface 1:warn/surface 6:ok/surface 2:warn/surface 4:ok/surface 1:warn/surface 12:ok/surface 24:-/surface 1:border/surface 3:-/surface 4:muted/surface 4:-/surface 2:warn/surface 20:border/surface 2:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 3:-/surface 4:muted/surface 3:-/surface 1:border/surface 3:-/surface 3:muted/surface 3:-/surface 1:secondary/surface 1:-/surface 7:secondary/surface 2:-/surface 1:secondary/surface 2:-/surface 1:secondary/surface 1:-/surface 6:secondary/surface 19:-/surface
07: 3:-/surface 4:muted/surface 3:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 4:secondary/surface 2:-/surface 3:warn/surface+b 1:-/surface 3:warn/surface+b 2:-/surface 3:warn/surface+b 1:-/surface 3:warn/surface+b 2:-/surface 3:warn/surface+b 1:-/surface 3:warn/surface+b 2:-/surface 3:warn/surface+b 1:-/surface 3:warn/surface+b 8:-/surface 1:border/surface 3:-/surface 5:muted/surface 3:-/surface 4:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 11:secondary/surface 24:-/surface 1:border/surface 3:-/surface 3:muted/surface 3:-/surface 3:muted/surface 1:-/surface 4:ok/surface 2:-/surface 1:muted/surface 2:-/surface 3:muted/surface 1:-/surface 4:secondary/surface 2:-/surface 1:muted/surface 2:-/surface 2:muted/surface 1:-/surface 4:secondary/surface 8:-/surface
08: 2:border/surface 1:-/surface 5:ink/surface+b 1:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 137:border/surface 1:-/surface 1:muted/surface 1:-/surface 5:muted/surface 1:-/surface 2:border/surface
09: 4:-/surface 3:muted/surface 6:-/surface 4:warn/surface 11:-/surface 4:ok/surface 6:-/surface 4:warn/surface 23:-/surface 4:ok/surface 28:-/surface 4:warn/surface 11:-/surface 4:ok/surface 6:-/surface 4:warn/surface 23:-/surface 4:ok/surface 27:-/surface
10: 8:-/surface 4:ok/surface 1:-/surface 4:warn/surface 1:-/surface 4:ok/surface 6:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:warn/surface 1:-/surface 4:ok/surface 8:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 23:-/surface 4:ok/surface 1:-/surface 4:warn/surface 1:-/surface 4:ok/surface 6:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:warn/surface 1:-/surface 4:ok/surface 8:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 27:-/surface
11: 6:-/surface 1:muted/surface 1:-/surface 4:ok/surface 1:-/surface 4:warn/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:warn/surface 1:-/surface 4:ok/surface 3:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 3:-/surface 4:ok/surface 1:-/surface 4:warn/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:warn/surface 1:-/surface 4:ok/surface 3:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 1:-/surface 4:ok/surface 7:-/surface
12: 2:-/surface 5:muted/surface 3:-/surface 2:secondary/surface 3:-/surface 2:warn/surface+b 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:warn/surface+b 3:-/surface 2:secondary/surface 5:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 5:-/surface 2:secondary/surface 3:-/surface 2:warn/surface+b 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:warn/surface+b 3:-/surface 2:secondary/surface 5:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 3:-/surface 2:secondary/surface 7:-/surface
13: 2:-/surface 4:muted/surface 4:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 5:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 5:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 5:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 3:-/surface 2:muted/surface 7:-/surface
14: 180:border/ground
15: 6:-/ground 3:muted/ground+b 2:-/ground 4:muted/ground+b 4:-/ground 5:muted/ground+b 14:-/ground 4:focus/ground+b 1:-/ground 1:focus/ground+b 2:-/ground 4:muted/ground+b 7:-/ground 3:muted/ground+b 4:-/ground 4:muted/ground+b 2:-/ground 7:muted/ground+b 103:-/ground
16: 180:border/ground
17: 1:focus/selection 4:-/selection 4:ink/selection+b 2:-/selection 5:ink/selection 3:-/selection 1:ink/selection+b 1:-/selection 9:ink/selection+b 9:-/selection 5:ink/selection+b 2:-/selection 6:focus/selection 4:-/selection 4:ink/selection 3:-/selection 5:muted/selection 2:-/selection 5:ink/selection+b 1:-/selection 12:secondary/selection 1:-/selection 11:secondary/selection 1:-/selection 14:secondary/selection 1:-/selection 2:secondary/selection 1:-/selection 11:secondary/selection 1:-/selection 10:secondary/selection 39:-/selection
18: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:warn/ground+b 2:-/ground 4:warn/ground 2:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 5:ink/ground 1:-/ground 12:muted/ground 1:-/ground 11:muted/ground 1:-/ground 14:muted/ground 1:-/ground 2:muted/ground 1:-/ground 11:muted/ground 1:-/ground 10:muted/ground 39:-/ground
19: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:ink/ground 2:-/ground 2:ok/ground 4:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 5:ink/ground 1:-/ground 4:muted/ground 1:-/ground 11:muted/ground 1:-/ground 13:muted/ground 74:-/ground
20: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 10:-/ground 4:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 13:ink/ground 1:-/ground 10:muted/ground 1:-/ground 11:muted/ground 74:-/ground
21: 5:-/ground 4:muted/ground 2:-/ground 2:secondary/ground 6:-/ground 1:ok/ground 1:-/ground 9:ok/ground 11:-/ground 3:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 8:ink/ground 1:-/ground 2:muted/ground 1:-/ground 24:muted/ground 1:-/ground 2:muted/ground 1:-/ground 4:muted/ground 66:-/ground
22: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 1:ok/ground 5:border/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 4:ink/ground 1:-/ground 5:muted/ground 1:-/ground 13:muted/ground 1:-/ground 6:muted/ground 1:-/ground 1:muted/ground 77:-/ground
23: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 15:muted/ground 7:-/ground 3:secondary/ground 2:-/ground 6:border/ground 4:-/ground 4:secondary/ground 3:-/ground 5:muted/ground 2:-/ground 5:ink/ground 1:-/ground 30:muted/ground 74:-/ground
24: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 6:border/ground 4:-/ground 4:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 7:ink/ground 1:-/ground 5:muted/ground 1:-/ground 6:muted/ground 1:-/ground 14:muted/ground 75:-/ground
25: 6:-/ground 3:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 13:muted/ground 9:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 3:-/ground 5:muted/ground 2:-/ground 5:ink/ground 1:-/ground 3:muted/ground 1:-/ground 8:muted/ground 1:-/ground 20:muted/ground 71:-/ground
26: 8:-/ground 1:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 18:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 10:ink/ground 1:-/ground 6:muted/ground 93:-/ground
27: 6:-/ground 3:muted/ground 2:-/ground 4:secondary/ground 4:-/ground 13:muted/ground 9:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 6:muted/ground 1:-/ground 7:muted/ground 1:-/ground 8:muted/ground 80:-/ground
28: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:ok/ground 1:-/ground 9:ok/ground 11:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 17:muted/ground 86:-/ground
29: 5:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 3:-/ground 1:info/ground 1:-/ground 7:info/ground 13:-/ground 3:secondary/ground 2:-/ground 6:border/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 6:ink/ground 1:-/ground 15:muted/ground 88:-/ground
30: 180:-/ground
31: 180:-/ground
32: 180:-/ground
33: 180:-/ground
34: 180:-/ground
35: 180:-/ground
36: 180:-/ground
37: 1:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 6:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 7:muted/surface 2:-/surface 1:-/raised 3:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 3:muted/surface 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 6:muted/surface 83:-/surface 2:muted/surface 1:-/surface 5:muted/surface 1:-/surface 1:muted/surface 1:-/surface 1:muted/surface 1:-/surface 6:muted/surface 1:-/surface
`,
  g2_tree_dossier: `# plate: gauge/g2_tree_dossier · size: 120x31 · palette: strop-copper
| GAUGE   alder-workstation  · up 1d 14h · load 1.42 1.18 0.96          p Procs   t Tree   F Groves   o Ports    ● 1.0s  |
|────────────────────────────────────────────────────────────────────────────────━━━━━━━━────────────────────────────────|
|                                                                                                                        |
|  CPU  60.1%  2 of 16 busy  c01 88%  +1     │  MEM  ████████──── 14.7G / 32.0G        │  PSI  0.4 · 0.0 · 0.1%          |
|  GROVES  ● alder-dev 4.5G  ● cadence 426M  │  SWP  ▋─────────── 410M / 8.0G          │  I/O  R 18.0M/s · W 6.0M/s      |
|                                                                                                                        |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|      PID  CPU% ↓     MEM  PROCESS TREE                                  │  ─ DOSSIER · rustc ─────────────── PID 1842  |
|─────────────────────────────────────────────────────────────────────────│                                              |
|        1     0.0   13.0M  /sbin/init splash                             │  CPU 60s ▂▂▃▄▅▇█▇▆▇█▇▆▆▇█▇▆▇█████    148.0%  |
|     1120     2.0    186M  ├─ strop crates/collet-proc/src/view.rs       │                                              |
|      912     1.0   48.0M  ├─ caddy run --config /etc/caddy/Caddyfile    │  grove   ● alder-dev       R · 8 thr · ni 0  |
|      618     0.0   22.0M  └─ podman system service --time=0             │  pidfd   start 948120 · ppid 1840 · pgid 1…  |
|     1802     0.0   18.0M     ├─ conmon [grove:alder-dev]                │  owner   tarek (1000) · 47 open fds          |
|     1840    29.0    312M     │  ├─ cargo test --workspace --all-targets │                                              |
|▌    1842   148.0    1.5G     │  │  ├─ rustc --crate-name collet_proc -… │  ─ CGROUP v2 ──────────────────────────────  |
|     1891    96.0    1.0G     │  │  ├─ rustc --crate-name collet_diff -… │  /user.slice/user-1000.slice                 |
|     1622    15.0    1.1G     │  │  └─ rust-analyzer --log-file /tmp/ra… │  /libpod-8f3c1a9e.scope                      |
|     2104     6.0    488M     │  └─ postgres -D /var/lib/postgresql/dat… │                                              |
|     2401     0.0   16.0M     └─ conmon [grove:cadence]                  │  ─ MEMORY ──────────────────── smaps_rollup  |
|     2418     4.0    284M        ├─ lake build Calculus.Laws --jobs 4    │  PSS   1.4 GiB  █████████████████████████▌─  |
|     2490     2.0    126M        └─ cadence serve --bind 127.0.0.1:3000  │  RSS   1.5 GiB  ███████████████████████████  |
|                                                                         │  SHR   104 MiB  █▉─────────────────────────  |
|                                                                         │  SWP       0 B  ───────────────────────────  |
|                                                                         │                                              |
|                                                                         │                                              |
|                                                                         │                                              |
|                                                                         │  ─ SAFE SIGNAL (pidfd) ───────────── x / F9  |
|                                                                         │  Target bound to (1842, start 948120).       |
|                                                                         │  x SIGTERM, then p PGID 1840 · c cgroup.ki…  |
|  Esc  close dossier   j/k  select   /  filter   ?  all keys   q  quit   x  pidfd signal       pinned PID 1842 · 0.3 ms |

00: 1:-/focus 5:on_focus/focus+b 1:-/focus 2:-/surface 17:ink/surface+b 2:-/surface 1:muted/surface 1:-/surface 2:muted/surface 1:-/surface 2:muted/surface 1:-/surface 3:muted/surface 1:-/surface 1:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 10:-/surface 1:ink/surface+b 1:-/surface 5:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 4:focus/raised+b 1:-/raised 2:-/surface 1:ink/surface+b 1:-/surface 6:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 5:muted/surface 4:-/surface 1:ok/surface 1:-/surface 4:ok/surface 2:-/surface
01: 80:border/surface 8:focus/surface 32:border/surface
02: 120:-/surface
03: 2:-/surface 3:muted/surface+b 2:-/surface 5:ink/surface+b 2:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 4:secondary/surface 2:-/surface 3:warn/surface+b 1:-/surface 3:warn/surface+b 2:-/surface 2:secondary/surface 5:-/surface 1:border/surface 2:-/surface 3:muted/surface+b 2:-/surface 2:ok/surface 4:info/surface 2:syn_string/surface 4:border/surface 1:-/surface 5:ink/surface 1:-/surface 1:ink/surface 1:-/surface 5:ink/surface 8:-/surface 1:border/surface 2:-/surface 3:muted/surface+b 2:-/surface 3:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 10:-/surface
04: 2:-/surface 6:muted/surface 2:-/surface 1:ok/surface+b 1:-/surface 9:ok/surface+b 1:-/surface 4:muted/surface 2:-/surface 1:info/surface+b 1:-/surface 7:info/surface+b 1:-/surface 4:muted/surface 2:-/surface 1:border/surface 2:-/surface 3:muted/surface 2:-/surface 1:warn/surface 11:border/surface 1:-/surface 4:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 10:-/surface 1:border/surface 2:-/surface 3:muted/surface 2:-/surface 1:secondary/surface 1:-/surface 7:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 6:secondary/surface 6:-/surface
05: 120:-/surface
06: 120:border/ground
07: 6:-/ground 3:muted/ground+b 2:-/ground 4:focus/ground+b 1:-/ground 1:focus/ground+b 5:-/ground 3:muted/ground+b 2:-/ground 7:muted/ground+b 1:-/ground 4:muted/ground+b 34:-/ground 1:border/ground 2:-/surface 1:border/surface 1:-/surface 7:muted/surface+b 1:-/surface 1:muted/surface+b 1:-/surface 5:muted/surface+b 1:-/surface 15:border/surface 1:-/surface 3:muted/surface 1:-/surface 4:muted/surface 2:-/surface
08: 74:border/ground 46:-/surface
09: 8:-/ground 1:muted/ground 5:-/ground 3:secondary/ground 3:-/ground 5:secondary/ground 2:-/ground 10:ink/ground 1:-/ground 6:muted/ground 29:-/ground 1:border/ground 2:-/surface 3:muted/surface 1:-/surface 3:muted/surface 1:-/surface 5:ok/surface 8:warn/surface 1:ok/surface 10:warn/surface 4:-/surface 6:warn/surface+b 2:-/surface
10: 5:-/ground 4:muted/ground 5:-/ground 3:secondary/ground 4:-/ground 4:secondary/ground 2:-/ground 2:muted/ground 1:-/ground 5:ink/ground 1:-/ground 30:muted/ground 7:-/ground 1:border/ground 46:-/surface
11: 6:-/ground 3:muted/ground 5:-/ground 3:secondary/ground 3:-/ground 5:secondary/ground 2:-/ground 2:muted/ground 1:-/ground 5:ink/ground 1:-/ground 3:muted/ground 1:-/ground 8:muted/ground 1:-/ground 20:muted/ground 4:-/ground 1:border/ground 2:-/surface 5:muted/surface 3:-/surface 1:ok/surface+b 1:-/surface 9:ok/surface+b 7:-/surface 1:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 1:secondary/surface 2:-/surface
12: 6:-/ground 3:muted/ground 5:-/ground 3:secondary/ground 3:-/ground 5:secondary/ground 2:-/ground 2:muted/ground 1:-/ground 6:ink/ground 1:-/ground 6:muted/ground 1:-/ground 7:muted/ground 1:-/ground 8:muted/ground 13:-/ground 1:border/ground 2:-/surface 5:muted/surface 3:-/surface 5:secondary/surface 1:-/surface 6:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 2:secondary/surface 2:-/surface
13: 5:-/ground 4:muted/ground 5:-/ground 3:secondary/ground 3:-/ground 5:secondary/ground 5:-/ground 2:muted/ground 1:-/ground 6:ink/ground 1:-/ground 17:muted/ground 16:-/ground 1:border/ground 2:-/surface 5:muted/surface 3:-/surface 5:secondary/surface 1:-/surface 6:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 2:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 3:secondary/surface 10:-/surface
14: 5:-/ground 4:muted/ground 4:-/ground 4:ink/ground 4:-/ground 4:secondary/ground 5:-/ground 1:muted/ground 2:-/ground 2:muted/ground 1:-/ground 5:ink/ground 1:-/ground 4:muted/ground 1:-/ground 11:muted/ground 1:-/ground 13:muted/ground 1:-/ground 1:border/ground 46:-/surface
15: 1:focus/selection 4:-/selection 4:ink/selection+b 3:-/selection 5:ink/selection+b 4:-/selection 4:ink/selection 5:-/selection 1:muted/selection 2:-/selection 1:muted/selection 2:-/selection 2:muted/selection 1:-/selection 5:ink/selection+b 1:-/selection 12:secondary/selection 1:-/selection 11:secondary/selection 1:-/selection 2:secondary/selection 1:-/selection 1:border/ground 2:-/surface 1:border/surface 1:-/surface 6:muted/surface+b 1:-/surface 2:muted/surface+b 1:-/surface 30:border/surface 2:-/surface
16: 5:-/ground 4:muted/ground 4:-/ground 4:warn/ground+b 4:-/ground 4:secondary/ground 5:-/ground 1:muted/ground 2:-/ground 1:muted/ground 2:-/ground 2:muted/ground 1:-/ground 5:ink/ground 1:-/ground 12:muted/ground 1:-/ground 11:muted/ground 1:-/ground 2:muted/ground 1:-/ground 1:border/ground 2:-/surface 27:muted/surface 17:-/surface
17: 5:-/ground 4:muted/ground 4:-/ground 4:secondary/ground 4:-/ground 4:secondary/ground 5:-/ground 1:muted/ground 2:-/ground 1:muted/ground 2:-/ground 2:muted/ground 1:-/ground 13:ink/ground 1:-/ground 10:muted/ground 1:-/ground 8:muted/ground 1:-/ground 1:border/ground 2:-/surface 22:ink/surface 22:-/surface
18: 5:-/ground 4:muted/ground 5:-/ground 3:secondary/ground 4:-/ground 4:secondary/ground 5:-/ground 1:muted/ground 2:-/ground 2:muted/ground 1:-/ground 8:ink/ground 1:-/ground 2:muted/ground 1:-/ground 24:muted/ground 1:-/ground 1:border/ground 46:-/surface
19: 5:-/ground 4:muted/ground 5:-/ground 3:secondary/ground 3:-/ground 5:secondary/ground 5:-/ground 2:muted/ground 1:-/ground 6:ink/ground 1:-/ground 15:muted/ground 18:-/ground 1:border/ground 2:-/surface 1:border/surface 1:-/surface 6:muted/surface+b 1:-/surface 20:border/surface 1:-/surface 12:muted/surface 2:-/surface
20: 5:-/ground 4:muted/ground 5:-/ground 3:secondary/ground 4:-/ground 4:secondary/ground 8:-/ground 2:muted/ground 1:-/ground 4:ink/ground 1:-/ground 5:muted/ground 1:-/ground 13:muted/ground 1:-/ground 6:muted/ground 1:-/ground 1:muted/ground 4:-/ground 1:border/ground 2:-/surface 3:muted/surface 3:-/surface 3:ink/surface+b 1:-/surface 3:ink/surface+b 2:-/surface 26:info/surface 1:border/surface 2:-/surface
21: 5:-/ground 4:muted/ground 5:-/ground 3:secondary/ground 4:-/ground 4:secondary/ground 8:-/ground 2:muted/ground 1:-/ground 7:ink/ground 1:-/ground 5:muted/ground 1:-/ground 6:muted/ground 1:-/ground 14:muted/ground 2:-/ground 1:border/ground 2:-/surface 3:muted/surface 3:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 2:-/surface 27:secondary/surface 2:-/surface
22: 73:-/ground 1:border/ground 2:-/surface 3:muted/surface 3:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 2:-/surface 2:muted/surface 25:border/surface 2:-/surface
23: 73:-/ground 1:border/ground 2:-/surface 3:muted/surface 7:-/surface 1:secondary/surface 1:-/surface 1:secondary/surface 2:-/surface 27:border/surface 2:-/surface
24: 73:-/ground 1:border/ground 46:-/surface
25: 73:-/ground 1:border/ground 46:-/surface
26: 73:-/ground 1:border/ground 46:-/surface
27: 73:-/ground 1:border/ground 2:-/surface 1:border/surface 1:-/surface 4:muted/surface+b 1:-/surface 6:muted/surface+b 1:-/surface 7:muted/surface+b 1:-/surface 13:border/surface 1:-/surface 1:muted/surface 1:-/surface 1:muted/surface 1:-/surface 2:muted/surface 2:-/surface
28: 73:-/ground 1:border/ground 2:-/surface 6:muted/surface 1:-/surface 5:muted/surface 1:-/surface 2:muted/surface 1:-/surface 6:muted/surface 1:-/surface 5:muted/surface 1:-/surface 8:muted/surface 7:-/surface
29: 73:-/ground 1:border/ground 2:-/surface 1:secondary/surface 1:-/surface 8:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 4:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 10:secondary/surface 2:-/surface
30: 1:-/surface 1:-/raised 3:focus/raised+b 1:-/raised 1:-/surface 5:muted/surface 1:-/surface 7:muted/surface 2:-/surface 1:-/raised 3:focus/raised+b 1:-/raised 1:-/surface 6:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 6:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 3:muted/surface 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 5:muted/surface 1:-/surface 6:muted/surface 7:-/surface 6:muted/surface 1:-/surface 3:muted/surface 1:-/surface 4:muted/surface 1:-/surface 1:muted/surface 1:-/surface 3:muted/surface 1:-/surface 2:muted/surface 1:-/surface
`,
  g3a_groves: `# plate: gauge/g3a_groves · size: 120x31 · palette: strop-copper
| GAUGE   alder-workstation  · up 1d 14h · load 1.42 1.18 0.96          p Procs   t Tree   F Groves   o Ports    ● 1.0s  |
|─────────────────────────────────────────────────────────────────────────────────────────━━━━━━━━━━─────────────────────|
|                                                                                                                        |
|   GROVES  2 active  ·  9 procs  ·  300.0% CPU  ·  5.0 GiB RSS                             host 14.7G / 32.0G (46.2%)   |
|                                                                                                                        |
|   ● alder-dev  █████████▊───────  4.5G / 8.0G   57% · 6p   │   ● cadence  █▉────────────────  426M / 4.0G   10% · 3p   |
|                                                                                                                        |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|  GROUP / PROCESS                     KIND     TASKS  CPU% ↓     RSS    IO/s  LIMIT / CGROUP PATH                       |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|▌ ▾ grove:alder-dev                   grove        6   294.0    4.5G   28.7M  ████████────── 57% of 8.0G · /libpod-8f3… |
|    ├ 1842 rustc                                       148.0    1.5G   13.5M  --crate-name collet_proc --edition=2024 … |
|    ├ 1891 rustc                                        96.0    1.0G    8.0M  --crate-name collet_diff --edition=2024 … |
|    ├ 1840 cargo                                        29.0    312M    3.9M  test --workspace --all-targets            |
|    ├ 1622 rust-analyzer                                15.0    1.1G    625K  --log-file /tmp/ra.log                    |
|    ├ 2104 postgres                                      6.0    488M    2.6M  -D /var/lib/postgresql/data -p 5432       |
|    └ 1802 conmon                                        0.0   18.0M       —  [grove:alder-dev]                         |
|  ▾ grove:cadence                     grove        3     6.0    426M    125K  █▌──────────── 10% of 4.0G · /libpod-2a1… |
|    ├ 2418 lake                                          4.0    284M    125K  build Calculus.Laws --jobs 4              |
|    ├ 2490 cadence                                       2.0    126M       —  serve --bind 127.0.0.1:3000               |
|    └ 2401 conmon                                        0.0   16.0M       —  [grove:cadence]                           |
|  ▸ slice:session-2.scope             unit         1     2.0    186M   64.0K  /user.slice/user-1000.slice/session-2.sc… |
|  ▸ slice:caddy.service               unit         2     1.0   70.0M   12.0K  /system.slice/caddy.service               |
|  ▸ host                              host         1     0.0   13.0M       —  /init.scope                               |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|  Esc  Procs   /  find   ↵  fold   Tab  view   ?  keys   q  quit   f  mine                 5 groups · 13 tasks · 0.3 ms |

00: 1:-/focus 5:on_focus/focus+b 1:-/focus 2:-/surface 17:ink/surface+b 2:-/surface 1:muted/surface 1:-/surface 2:muted/surface 1:-/surface 2:muted/surface 1:-/surface 3:muted/surface 1:-/surface 1:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 10:-/surface 1:ink/surface+b 1:-/surface 5:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 6:focus/raised+b 1:-/raised 2:-/surface 1:ink/surface+b 1:-/surface 5:muted/surface 4:-/surface 1:ok/surface 1:-/surface 4:ok/surface 2:-/surface
01: 89:border/surface 10:focus/surface 21:border/surface
02: 120:-/surface
03: 3:-/surface 6:muted/surface+b 2:-/surface 1:ok/surface+b 1:-/surface 6:ok/surface+b 2:-/surface 1:secondary/surface 2:-/surface 1:secondary/surface 1:-/surface 5:secondary/surface 2:-/surface 1:secondary/surface 2:-/surface 6:secondary/surface 1:-/surface 3:secondary/surface 2:-/surface 1:secondary/surface 2:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 1:-/surface 3:secondary/surface 29:-/surface 4:muted/surface 1:-/surface 5:muted/surface 1:-/surface 1:muted/surface 1:-/surface 5:muted/surface 1:-/surface 7:muted/surface 3:-/surface
04: 120:-/surface
05: 3:-/surface 1:ok/surface 1:-/surface 9:ok/surface+b 2:-/surface 10:ok/surface 7:border/surface 2:-/surface 4:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 3:-/surface 3:muted/surface 1:-/surface 1:muted/surface 1:-/surface 2:muted/surface 3:-/surface 1:border/surface 3:-/surface 1:info/surface 1:-/surface 7:info/surface+b 2:-/surface 2:info/surface 16:border/surface 2:-/surface 4:secondary/surface 1:-/surface 1:secondary/surface 1:-/surface 4:secondary/surface 3:-/surface 3:muted/surface 1:-/surface 1:muted/surface 1:-/surface 2:muted/surface 3:-/surface
06: 120:-/surface
07: 120:border/ground
08: 2:-/ground 5:muted/ground+b 1:-/ground 1:muted/ground+b 1:-/ground 7:muted/ground+b 21:-/ground 4:muted/ground+b 5:-/ground 5:muted/ground+b 2:-/ground 4:focus/ground+b 1:-/ground 1:focus/ground+b 5:-/ground 3:muted/ground+b 4:-/ground 4:muted/ground+b 2:-/ground 5:muted/ground+b 1:-/ground 1:muted/ground+b 1:-/ground 6:muted/ground+b 1:-/ground 4:muted/ground+b 23:-/ground
09: 120:border/ground
10: 1:focus/selection 1:-/selection 1:ink/selection+b 1:-/selection 15:ink/selection+b 19:-/selection 5:secondary/selection 8:-/selection 1:ink/selection 3:-/selection 5:ink/selection+b 4:-/selection 4:ink/selection 3:-/selection 5:muted/selection 2:-/selection 8:focus/selection 6:border/selection 1:-/selection 3:secondary/selection 1:-/selection 2:secondary/selection 1:-/selection 4:secondary/selection 1:-/selection 1:secondary/selection 1:-/selection 12:secondary/selection 1:-/selection
11: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 5:ink/ground 39:-/ground 5:warn/ground+b 4:-/ground 4:secondary/ground 3:-/ground 5:muted/ground 2:-/ground 12:muted/ground 1:-/ground 11:muted/ground 1:-/ground 14:muted/ground 1:-/ground 1:muted/ground 1:-/ground
12: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 5:ink/ground 40:-/ground 4:warn/ground+b 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 12:muted/ground 1:-/ground 11:muted/ground 1:-/ground 14:muted/ground 1:-/ground 1:muted/ground 1:-/ground
13: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 5:ink/ground 40:-/ground 4:ink/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 4:muted/ground 1:-/ground 11:muted/ground 1:-/ground 13:muted/ground 12:-/ground
14: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 13:ink/ground 32:-/ground 4:secondary/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 10:muted/ground 1:-/ground 11:muted/ground 20:-/ground
15: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 8:ink/ground 38:-/ground 3:secondary/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 2:muted/ground 1:-/ground 24:muted/ground 1:-/ground 2:muted/ground 1:-/ground 4:muted/ground 7:-/ground
16: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 6:ink/ground 40:-/ground 3:secondary/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 17:muted/ground 25:-/ground
17: 2:-/surface 1:info/surface+b 1:-/surface 13:info/surface+b 21:-/surface 5:info/surface 8:-/surface 1:muted/surface 5:-/surface 3:secondary/surface 4:-/surface 4:secondary/surface 4:-/surface 4:muted/surface 2:-/surface 2:info/surface 12:border/surface 1:-/surface 3:muted/surface 1:-/surface 2:muted/surface 1:-/surface 4:muted/surface 1:-/surface 1:muted/surface 1:-/surface 12:muted/surface 1:-/surface
18: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 4:ink/ground 42:-/ground 3:secondary/ground 4:-/ground 4:secondary/ground 4:-/ground 4:muted/ground 2:-/ground 5:muted/ground 1:-/ground 13:muted/ground 1:-/ground 6:muted/ground 1:-/ground 1:muted/ground 14:-/ground
19: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 7:ink/ground 39:-/ground 3:secondary/ground 4:-/ground 4:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 5:muted/ground 1:-/ground 6:muted/ground 1:-/ground 14:muted/ground 15:-/ground
20: 4:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 6:ink/ground 40:-/ground 3:secondary/ground 3:-/ground 5:secondary/ground 7:-/ground 1:muted/ground 2:-/ground 15:muted/ground 27:-/ground
21: 2:-/surface 1:secondary/surface+b 1:-/surface 21:secondary/surface+b 13:-/surface 4:muted/surface 9:-/surface 1:muted/surface 5:-/surface 3:secondary/surface 4:-/surface 4:secondary/surface 3:-/surface 5:muted/surface 2:-/surface 41:muted/surface 1:-/surface
22: 2:-/surface 1:secondary/surface+b 1:-/surface 19:secondary/surface+b 15:-/surface 4:muted/surface 9:-/surface 1:muted/surface 5:-/surface 3:secondary/surface 3:-/surface 5:secondary/surface 3:-/surface 5:muted/surface 2:-/surface 27:muted/surface 15:-/surface
23: 2:-/surface 1:secondary/surface+b 1:-/surface 4:secondary/surface+b 30:-/surface 4:muted/surface 9:-/surface 1:muted/surface 5:-/surface 3:secondary/surface 3:-/surface 5:secondary/surface 7:-/surface 1:muted/surface 2:-/surface 11:muted/surface 31:-/surface
24: 120:-/ground
25: 120:-/ground
26: 120:-/ground
27: 120:-/ground
28: 120:-/ground
29: 120:-/ground
30: 1:-/surface 1:-/raised 3:focus/raised+b 1:-/raised 1:-/surface 5:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 3:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 17:-/surface 1:muted/surface 1:-/surface 6:muted/surface 1:-/surface 1:muted/surface 1:-/surface 2:muted/surface 1:-/surface 5:muted/surface 1:-/surface 1:muted/surface 1:-/surface 3:muted/surface 1:-/surface 2:muted/surface 1:-/surface
`,
  g3b_ports: `# plate: gauge/g3b_ports · size: 120x26 · palette: strop-copper
| GAUGE   alder-workstation  · up 1d 14h · load 1.42 1.18 0.96          p Procs   t Tree   F Groves   o Ports    ● 1.0s  |
|────────────────────────────────────────────────────────────────────────────────────────────────────━━━━━━━━━───────────|
|  PROTO  PORT ↑  BIND ADDRESS      GROVE               PID  USER     PROCESS / COMMAND                                  |
|────────────────────────────────────────────────────────────────────────────────────────────────────────────────────────|
|  tcp       443  0.0.0.0           caddy.service       912  root     caddy run --config /etc/caddy/Caddyfile            |
|  tcp6      443  ::                caddy.service       912  root     caddy run --config /etc/caddy/Caddyfile            |
|  tcp      3000  127.0.0.1         ● cadence          2490  tarek    cadence serve --bind 127.0.0.1:3000                |
|▌ tcp      5432  127.0.0.1         ● alder-dev        2104  pg       postgres -D /var/lib/postgresql/data -p 5432       |
|  udp      5353  0.0.0.0           —                     —  0        —                                                  |
|  tcp      8080  127.0.0.1         ● alder-dev        1842  tarek    rustc --crate-name collet_proc --edition=2024 -C … |
|  tcp6     8080  ::1               ● alder-dev        1842  tarek    rustc --crate-name collet_proc --edition=2024 -C … |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|                                                                                                                        |
|  ● Socket :5432 resolves via inode 84219 → PID 2104 (pidfd start 701440 · alder-dev).                                  |
|                                                                                                                        |
|  Esc  Procs   /  find   ↵  info   Tab  view   ?  keys   q  quit   f  mine   x  sig              7 sockets · 3 wildcard |

00: 1:-/focus 5:on_focus/focus+b 1:-/focus 2:-/surface 17:ink/surface+b 2:-/surface 1:muted/surface 1:-/surface 2:muted/surface 1:-/surface 2:muted/surface 1:-/surface 3:muted/surface 1:-/surface 1:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 1:-/surface 4:muted/surface 10:-/surface 1:ink/surface+b 1:-/surface 5:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 4:muted/surface 3:-/surface 1:ink/surface+b 1:-/surface 6:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 5:focus/raised+b 1:-/raised 3:-/surface 1:ok/surface 1:-/surface 4:ok/surface 2:-/surface
01: 100:border/ground 9:focus/ground 11:border/ground
02: 2:-/ground 5:muted/ground+b 2:-/ground 4:focus/ground+b 1:-/ground 1:focus/ground+b 2:-/ground 4:muted/ground+b 1:-/ground 7:muted/ground+b 6:-/ground 5:muted/ground+b 15:-/ground 3:muted/ground+b 2:-/ground 4:muted/ground+b 5:-/ground 7:muted/ground+b 1:-/ground 1:muted/ground+b 1:-/ground 7:muted/ground+b 34:-/ground
03: 120:border/ground
04: 2:-/ground 3:info/ground 7:-/ground 3:ink/ground+b 2:-/ground 7:warn/ground 11:-/ground 13:muted/ground 7:-/ground 3:muted/ground 2:-/ground 4:secondary/ground 5:-/ground 5:ink/ground 1:-/ground 3:muted/ground 1:-/ground 8:muted/ground 1:-/ground 20:muted/ground 12:-/ground
05: 2:-/ground 4:info/ground 6:-/ground 3:ink/ground+b 2:-/ground 2:warn/ground 16:-/ground 13:muted/ground 7:-/ground 3:muted/ground 2:-/ground 4:secondary/ground 5:-/ground 5:ink/ground 1:-/ground 3:muted/ground 1:-/ground 8:muted/ground 1:-/ground 20:muted/ground 12:-/ground
06: 2:-/ground 3:info/ground 6:-/ground 4:ink/ground+b 2:-/ground 9:ok/ground 9:-/ground 1:info/ground 1:-/ground 7:info/ground 10:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 4:-/ground 7:ink/ground 1:-/ground 5:muted/ground 1:-/ground 6:muted/ground 1:-/ground 14:muted/ground 16:-/ground
07: 1:focus/selection 1:-/selection 3:ink/selection 6:-/selection 4:ink/selection+b 2:-/selection 9:ink/selection 9:-/selection 1:ink/selection+b 1:-/selection 9:ink/selection+b 8:-/selection 4:ink/selection 2:-/selection 2:ink/selection 7:-/selection 8:ink/selection+b 1:-/selection 2:secondary/selection 1:-/selection 24:secondary/selection 1:-/selection 2:secondary/selection 1:-/selection 4:secondary/selection 7:-/selection
08: 2:-/ground 3:warn/ground 6:-/ground 4:ink/ground+b 2:-/ground 7:warn/ground 11:-/ground 1:muted/ground 21:-/ground 1:muted/ground 2:-/ground 1:secondary/ground 8:-/ground 1:ink/ground 50:-/ground
09: 2:-/ground 3:info/ground 6:-/ground 4:ink/ground+b 2:-/ground 9:ok/ground 9:-/ground 1:ok/ground 1:-/ground 9:ok/ground 8:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 4:-/ground 5:ink/ground 1:-/ground 12:muted/ground 1:-/ground 11:muted/ground 1:-/ground 14:muted/ground 1:-/ground 2:muted/ground 1:-/ground 1:muted/ground 1:-/ground
10: 2:-/ground 4:info/ground 5:-/ground 4:ink/ground+b 2:-/ground 3:ok/ground 15:-/ground 1:ok/ground 1:-/ground 9:ok/ground 8:-/ground 4:muted/ground 2:-/ground 5:secondary/ground 4:-/ground 5:ink/ground 1:-/ground 12:muted/ground 1:-/ground 11:muted/ground 1:-/ground 14:muted/ground 1:-/ground 2:muted/ground 1:-/ground 1:muted/ground 1:-/ground
11: 120:-/ground
12: 120:-/ground
13: 120:-/ground
14: 120:-/ground
15: 120:-/ground
16: 120:-/ground
17: 120:-/ground
18: 120:-/ground
19: 120:-/ground
20: 120:-/ground
21: 120:-/ground
22: 120:-/ground
23: 2:-/ground 1:ok/ground 1:-/ground 6:muted/ground 1:-/ground 5:muted/ground 1:-/ground 8:muted/ground 1:-/ground 3:muted/ground 1:-/ground 5:muted/ground 1:-/ground 5:muted/ground 1:-/ground 1:muted/ground 1:-/ground 3:muted/ground 1:-/ground 4:muted/ground 1:-/ground 6:muted/ground 1:-/ground 5:muted/ground 1:-/ground 6:muted/ground 1:-/ground 1:muted/ground 1:-/ground 11:muted/ground 34:-/ground
24: 120:-/ground
25: 1:-/surface 1:-/raised 3:focus/raised+b 1:-/raised 1:-/surface 5:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 3:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 4:muted/surface 2:-/surface 1:-/raised 1:focus/raised+b 1:-/raised 1:-/surface 3:muted/surface 14:-/surface 1:muted/surface 1:-/surface 7:muted/surface 1:-/surface 1:muted/surface 1:-/surface 1:muted/surface 1:-/surface 8:muted/surface 1:-/surface
`,
  g3c_summary: `# plate: gauge/g3c_summary · size: 106x8 · palette: strop-copper
|                                                                                                          |
| host    alder-workstation · Linux 6.12.9 · x86_64 · up 1d 14h 22m                                        |
| cpu     █████████───── 60.1% avg (usr 51.2% · sys 8.9% · io 1.7%) · load 1.42 1.18 0.96                  |
| mem     █████████───── 14.7 GiB / 32.0 GiB (46.2%) · swap 410 MiB / 8.0 GiB · zram 3.1:1                 |
| disk    █████───────── /  184 GiB / 512 GiB (36.0%)                                                      |
| psi     cpu some 0.4% · mem some 0.0% · io some 0.1%                                                     |
| groves  ● alder-dev (6 procs · 4.5G) · ● cadence (3 procs · 426M)                                        |
|                                                                                                          |

00: 106:-/ground
01: 1:-/ground 4:muted/ground+b 4:-/ground 17:ink/ground+b 1:-/ground 1:secondary/ground 1:-/ground 5:secondary/ground 1:-/ground 6:secondary/ground 1:-/ground 1:secondary/ground 1:-/ground 6:secondary/ground 1:-/ground 1:secondary/ground 1:-/ground 2:secondary/ground 1:-/ground 2:secondary/ground 1:-/ground 3:secondary/ground 1:-/ground 3:secondary/ground 40:-/ground
02: 1:-/ground 3:muted/ground+b 5:-/ground 7:ok/ground 1:info/ground 1:warn/ground 5:border/ground 1:-/ground 5:ink/ground+b 1:-/ground 3:ink/ground+b 1:-/ground 4:secondary/ground 1:-/ground 5:secondary/ground 1:-/ground 1:secondary/ground 1:-/ground 3:secondary/ground 1:-/ground 4:secondary/ground 1:-/ground 1:secondary/ground 1:-/ground 2:secondary/ground 1:-/ground 5:secondary/ground 1:-/ground 1:secondary/ground 1:-/ground 4:secondary/ground 1:-/ground 4:secondary/ground 1:-/ground 4:secondary/ground 1:-/ground 4:secondary/ground 18:-/ground
03: 1:-/ground 3:muted/ground+b 5:-/ground 2:ok/ground 4:info/ground 3:syn_string/ground 5:border/ground 1:-/ground 4:ink/ground 1:-/ground 3:ink/ground 1:-/ground 1:ink/ground 1:-/ground 4:ink/ground 1:-/ground 3:ink/ground 1:-/ground 7:ink/ground 1:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 3:muted/ground 1:-/ground 3:muted/ground 1:-/ground 1:muted/ground 1:-/ground 3:muted/ground 1:-/ground 3:muted/ground 1:-/ground 1:muted/ground 1:-/ground 4:muted/ground 1:-/ground 5:muted/ground 17:-/ground
04: 1:-/ground 4:muted/ground+b 4:-/ground 5:secondary/ground 9:border/ground 1:-/ground 1:secondary/ground 2:-/ground 3:secondary/ground 1:-/ground 3:secondary/ground 1:-/ground 1:secondary/ground 1:-/ground 3:secondary/ground 1:-/ground 3:secondary/ground 1:-/ground 7:secondary/ground 54:-/ground
05: 1:-/ground 3:muted/ground+b 5:-/ground 3:muted/ground 1:-/ground 4:muted/ground 1:-/ground 4:ok/ground 1:-/ground 1:muted/ground 1:-/ground 3:muted/ground 1:-/ground 4:muted/ground 1:-/ground 4:secondary/ground 1:-/ground 1:muted/ground 1:-/ground 2:muted/ground 1:-/ground 4:muted/ground 1:-/ground 4:secondary/ground 53:-/ground
06: 1:-/ground 6:muted/ground+b 2:-/ground 1:ok/ground+b 1:-/ground 9:ok/ground+b 1:-/ground 2:secondary/ground 1:-/ground 5:secondary/ground 1:-/ground 1:secondary/ground 1:-/ground 5:secondary/ground 1:-/ground 1:muted/ground 1:-/ground 1:info/ground+b 1:-/ground 7:info/ground+b 1:-/ground 2:secondary/ground 1:-/ground 5:secondary/ground 1:-/ground 1:secondary/ground 1:-/ground 5:secondary/ground 40:-/ground
07: 106:-/ground
`,
};

import { mkdirSync, writeFileSync } from 'node:fs';

const call =
  'BTC closes tomorrow at $45,850: hot CPI keeps the Fed hawkish, ETF outflows extend, and the $46,000 floor gives way before bargain hunters step in.';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', call);

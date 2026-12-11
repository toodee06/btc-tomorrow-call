import { mkdirSync, writeFileSync } from 'node:fs';

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', "BTC closes tomorrow at $45,850: hot CPI keeps the Fed hawkish, ETF outflows extend, and the $46,000 support gives way before bargain hunters step in.");

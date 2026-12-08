// Owner: C (Dispatch and Service). Streams stdin to stdout, one JSON line each way.
// Minimal version so run.sh works end to end; C owns buffering and the 1M-order tuning.
import { createInterface } from 'node:readline';
import { loadData } from './data/load.js';
import { createEngine } from './engine.js';
import type { Order } from './types.js';

const dataDir = process.argv[2] ?? './data';
const engine = createEngine(loadData(dataDir));

const lines = createInterface({ input: process.stdin, crlfDelay: Infinity });
for await (const line of lines) {
  if (line.trim() === '') continue;
  const order = JSON.parse(line) as Order;
  process.stdout.write(JSON.stringify(engine.quote(order)) + '\n');
}

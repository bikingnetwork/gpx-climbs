#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { findClimbs, parseTrack } from './index.js';

const args = process.argv.slice(2), json = args.includes('--json'), files = args.filter((a) => a !== '--json');
if (!files.length) {
  console.error('Usage: gpx-climbs <file.gpx> [more files] [--json]');
  process.exit(1);
}
const found = {};
for (const file of files) {
  let points;
  try { points = parseTrack(readFileSync(file, 'utf8')); } catch (e) { console.error(`${file}: ${e.message}`); process.exitCode = 1; continue; }
  if (!points.some((p) => Number.isFinite(p.ele))) { console.error(`${file}: no heights in this file`); process.exitCode = 1; continue; }
  const climbs = (found[file] = findClimbs(points));
  if (json) continue;
  console.log(`${file}: ${climbs.length === 1 ? '1 climb' : `${climbs.length} climbs`}`);
  if (climbs.length) console.table(climbs.map((c) => ({ 'from km': c.startKm, km: c.lengthKm, 'gain m': c.gainM, 'avg %': c.avgGrade, 'max %': c.maxGrade, 'top m': c.topEleM, cat: c.category ?? '' })));
}
if (json) console.log(JSON.stringify(files.length === 1 ? found[files[0]] ?? [] : found, null, 2));

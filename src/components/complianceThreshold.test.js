/**
 * Guards the lead service line compliance threshold.
 *
 * Dec 8 2026: the expanded-row sentence said "below the 20% replacement
 * requirement" while the status badges said "<25%". This test makes sure
 * the narrative constant and the badge labels keep saying the same number.
 */
import { readFileSync } from 'fs';
import { join } from 'path';
import { COMPLIANCE_THRESHOLD } from './WaterSystemDirectory';

const rankingTableSource = readFileSync(join(__dirname, 'RankingTable.js'), 'utf8');
const directoryCss = readFileSync(join(__dirname, 'WaterSystemDirectory.css'), 'utf8');

test('compliance threshold is the state requirement, 25%', () => {
  expect(COMPLIANCE_THRESHOLD).toBe(25);
});

test('status badge labels use the same threshold as the narrative sentence', () => {
  expect(rankingTableSource).toContain(`<${COMPLIANCE_THRESHOLD}% average replacement`);
  expect(rankingTableSource).toContain(`≥${COMPLIANCE_THRESHOLD}% average replacement`);
});

test('progress bar tick label matches the threshold', () => {
  expect(directoryCss).toContain(`content: '${COMPLIANCE_THRESHOLD}%';`);
});

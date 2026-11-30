import { GameEngine } from '../src/engine.js';
import { decidePcCommand, getDefaultPreMatch } from '../src/pcCommander.js';
import { computeMatchScores, createScoreTracker, snapshotForScoreTracker, updateScoreTracker } from '../src/scoring.js';

function percentile(sorted, p) {
  if (sorted.length === 0) return 0;
  const idx = Math.min(sorted.length - 1, Math.max(0, Math.floor((sorted.length - 1) * p)));
  return sorted[idx];
}

function runBatch(count = 200) {
  const allScores = [];
  const winScores = [];
  const loseScores = [];

  for (let i = 0; i < count; i++) {
    const mapId = i % 2 === 0 ? 'fortress' : 'taiji';
    const bLvl = (i % 3) + 1;
    const rLvl = ((i + 1) % 3) + 1;
    const budgets =
      mapId === 'fortress'
        ? i % 4 === 0
          ? { blue: 70, red: 100 }
          : { blue: 100, red: 120 }
        : { blue: 100, red: 100 };

    const eng = new GameEngine({
      mapId,
      seed: 1000 + i * 37,
      budgets,
      preMatch: {
        blue: getDefaultPreMatch(mapId, 'blue', budgets.blue, bLvl),
        red: getDefaultPreMatch(mapId, 'red', budgets.red, rLvl),
      },
    });
    const tracker = createScoreTracker();
    while (!eng.finished) {
      const prev = snapshotForScoreTracker(eng);
      eng.step();
      updateScoreTracker(tracker, eng, prev);
      if (eng.lockRemaining.blue <= 0 && eng.tick % 10 === 1) {
        const c = decidePcCommand(eng, 'blue', bLvl);
        if (c) eng.submitCommand('blue', c);
      }
      if (eng.lockRemaining.red <= 0 && eng.tick % 10 === 1) {
        const c = decidePcCommand(eng, 'red', rLvl);
        if (c) eng.submitCommand('red', c);
      }
    }
    const sc = computeMatchScores(eng, tracker);
    allScores.push(sc.blue.total, sc.red.total);
    if (eng.winner === 'blue') {
      winScores.push(sc.blue.total);
      loseScores.push(sc.red.total);
    } else if (eng.winner === 'red') {
      winScores.push(sc.red.total);
      loseScores.push(sc.blue.total);
    } else {
      winScores.push(sc.blue.total, sc.red.total);
    }
  }

  allScores.sort((a, b) => a - b);
  winScores.sort((a, b) => a - b);
  loseScores.sort((a, b) => a - b);

  const summarize = (arr) => ({
    n: arr.length,
    min: arr[0],
    p10: percentile(arr, 0.1),
    p25: percentile(arr, 0.25),
    p50: percentile(arr, 0.5),
    p75: percentile(arr, 0.75),
    p90: percentile(arr, 0.9),
    p95: percentile(arr, 0.95),
    max: arr[arr.length - 1],
  });

  console.log('=== 200-Match Empirical Score Calibration ===');
  console.log('All teams :', summarize(allScores));
  console.log('Winners   :', summarize(winScores));
  console.log('Losers    :', summarize(loseScores));
}

runBatch(200);

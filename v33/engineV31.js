import { MAX_TICKS, clamp } from '../v3/src/constants.js';
import { GameEngine } from '../v3/src/engine.js';

export class GameEngineV31 extends GameEngine {
  submitCommand(team, payload, record = true) {
    if (payload && payload.forfeit === true) {
      if (this.finished) {
        return { accepted: false, status: 'finished', lockRemaining: 0 };
      }
      const winner = team === 'blue' ? 'red' : 'blue';
      const winReason =
        typeof payload.reason === 'string' && payload.reason
          ? payload.reason
          : `${team === 'blue' ? '藍方' : '紅方'}投降｜${winner === 'blue' ? '藍方' : '紅方'}獲勝`;

      this.finished = true;
      this.winner = winner;
      this.winReason = winReason;

      if (record) {
        this.replayCommands.push({
          tick: this.tick,
          team,
          payload: {
            forfeit: true,
            reason: winReason,
            thought: typeof payload.thought === 'string' ? payload.thought.slice(0, 120) : '投降認輸',
          },
        });
      }
      return {
        accepted: true,
        status: 'forfeited',
        winner,
      };
    }

    return super.submitCommand(team, payload, record);
  }

  static fromReplay(replay) {
    return new GameEngineV31({
      mapId: replay.mapId,
      seed: replay.seed,
      budgets: replay.budgets,
      preMatch: replay.preMatch,
    });
  }

  seekToTick(targetTick, replayCommands) {
    const cmds = Array.isArray(replayCommands) ? replayCommands : this.replayCommands;
    const saved = structuredClone(cmds);
    this.configureMatch({
      mapId: this.mapId,
      seed: this.seed,
      budgets: this.budgets,
      preMatch: this.preMatch,
    });
    this.replayCommands = saved;

    let cmdIdx = 0;
    const clampedTarget = clamp(Math.floor(targetTick), 0, MAX_TICKS);
    while (this.tick < clampedTarget && !this.finished) {
      while (cmdIdx < saved.length && saved[cmdIdx].tick === this.tick) {
        this.submitCommand(saved[cmdIdx].team, saved[cmdIdx].payload, false);
        cmdIdx++;
      }
      if (this.finished) break;
      this.step();
    }

    // Drain any commands recorded right at the target terminal tick (e.g. forfeit at tick === totalTicks)
    while (cmdIdx < saved.length && saved[cmdIdx].tick === this.tick && !this.finished) {
      this.submitCommand(saved[cmdIdx].team, saved[cmdIdx].payload, false);
      cmdIdx++;
    }
  }
}

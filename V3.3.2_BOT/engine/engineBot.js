/**
 * V3.3.2_BOT：在 V3.1 引擎上加「交戰紀錄」，只記錄、不改變任何模擬結果
 * （不使用亂數、不改血量），所以回放仍可用 GameEngineV31 重算出完全相同的結果。
 */
import { GameEngineV31 } from './engineV31.js';

export const HIT_WINDOW_TICKS = 10 * 20; // 保留最近 10 秒（20 Hz）

export class GameEngineBot extends GameEngineV31 {
  configureMatch(config = {}) {
    super.configureMatch(config);
    /** @type {{tick:number, attackerId:string, attackerTeam:string, attackerType:string, targetId:string, dmg:number, killed:boolean}[]} */
    this.hitLog = [];
  }

  _applyAttackDamage(attacker, target, baseDamage) {
    const before = target.hp;
    const ret = super._applyAttackDamage(attacker, target, baseDamage);
    if (!this.hitLog) this.hitLog = [];
    this.hitLog.push({
      tick: this.tick,
      attackerId: attacker.id,
      attackerTeam: attacker.team,
      attackerType: attacker.type,
      targetId: target.id,
      dmg: Math.max(0, before - target.hp),
      killed: before > 0 && target.hp <= 0,
    });
    // 只保留最近一段，避免整局累積
    const cutoff = this.tick - HIT_WINDOW_TICKS * 2;
    if (this.hitLog.length > 4000 || (this.hitLog[0] && this.hitLog[0].tick < cutoff)) {
      this.hitLog = this.hitLog.filter((h) => h.tick >= cutoff);
    }
    return ret;
  }
}

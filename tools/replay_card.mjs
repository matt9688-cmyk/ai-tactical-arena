/**
 * 回放影片共用的名稱、標題與片頭資訊卡（render_all_replays / recard_replays / make_upload_list 共用）
 * 標題格式固定「藍在左、紅在右」：看圖對戰｜藍（Gemini 3.6 Flash・中・有提示詞）vs 紅（PC2）｜第 1 場｜AI 敗
 */

// 模型設定（index.csv 的「模型設定」欄）→ 顯示名稱
export const MODEL_LABEL = {
  '3.6 Flash・首戰・要塞': 'Gemini 3.6 Flash・首戰',
  '3.6 Flash・中・有提示詞': 'Gemini 3.6 Flash・中・有提示詞',
  '3.6 Flash・中・無提示詞': 'Gemini 3.6 Flash・中・無提示詞',
  '3.8 Flash・中': 'Gemini 3.8 Flash・中',
  '4 Hydrogen・中': 'Gemini 4 Hydrogen・中',
  '4 Hydrogen・高': 'Gemini 4 Hydrogen・高',
  '3.8 Flash・中・Antigravity': 'Gemini 3.8 Flash・中',
  '4 Hydrogen・中・Antigravity': 'Gemini 4 Hydrogen・中',
  'Sonnet 5.5・Claude 桌面版': 'Claude Sonnet 5.5',
};
export const VERSION_SHORT = { 看圖決策版: '看圖對戰', 資訊決策版: '資訊對戰' };
const VERSION_NOTE = { 看圖決策版: 'AI 只看迷霧截圖下令', 資訊決策版: 'AI 每 10 秒讀文字戰報下令' };

/** 由一列資料算出藍、紅雙方名稱與勝方 */
export function sides(r) {
  const ai = MODEL_LABEL[r.short] || r.short;
  const aiBlue = r.side === 'aiblue' || r.side === 'AI藍方';
  const blue = aiBlue ? ai : r.pc;
  const red = aiBlue ? r.pc : ai;
  const winner = r.result === '平' ? null : (r.result === '勝') === aiBlue ? 'blue' : 'red';
  return { ai, aiBlue, blue, red, winner };
}

/** YouTube 標題：看圖對戰｜藍（…）vs 紅（…）｜第 N 場｜AI 勝 */
export function matchTitle(r) {
  const s = sides(r);
  return `${VERSION_SHORT[r.version] || r.version}｜藍（${s.blue}）vs 紅（${s.red}）｜第 ${r.idx} 場｜AI ${r.result}`.slice(0, 100);
}

const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** 1920×1080 片頭資訊卡 HTML（r: version, short, pc, side, idx, result, reason, score, id, map） */
export function cardHtml(r) {
  const s = sides(r);
  const BLUE = '#3b82f6', RED = '#ef4444';
  const resColor = r.result === '勝' ? '#22c55e' : r.result === '敗' ? '#ef4444' : '#eab308';
  const tag = (isAi) => (isAi ? `<span style="font-size:36px;font-weight:700;background:#f8fafc;color:#0f172a;border-radius:10px;padding:4px 14px;margin-left:24px;vertical-align:middle">AI</span>` : '');
  const winTxt = s.winner ? `${s.winner === 'blue' ? '藍方' : '紅方'}勝` : '平手';
  return `<html><body style="margin:0;width:1920px;height:1080px;background:#0f172a;color:#f8fafc;font-family:'Microsoft JhengHei','Noto Sans CJK TC','Noto Sans TC',sans-serif;box-sizing:border-box;padding:0 150px;display:flex;flex-direction:column;justify-content:center;border-left:18px solid ${r.version === '看圖決策版' ? '#38bdf8' : '#f59e0b'}">
  <div style="font-size:42px;color:#94a3b8">AI 視覺戰術沙盤競技場｜<b style="color:#f8fafc">${esc(VERSION_SHORT[r.version] || r.version)}</b>（${esc(VERSION_NOTE[r.version] || '')}）</div>
  <div style="margin-top:40px;font-size:84px;font-weight:700;color:${BLUE}">藍　${esc(s.blue)}${tag(s.aiBlue)}</div>
  <div style="font-size:48px;color:#64748b;margin:6px 0 6px 12px">vs</div>
  <div style="font-size:84px;font-weight:700;color:${RED}">紅　${esc(s.red)}${tag(!s.aiBlue)}</div>
  <div style="font-size:50px;margin-top:40px">第 ${esc(r.idx)} 場｜地圖 ${r.map === 'fortress' ? '要塞破襲' : '太極雙環'}</div>
  <div style="font-size:58px;margin-top:22px">結果：<b style="color:${resColor}">AI ${esc(r.result)}</b>　<span style="color:#cbd5e1">${winTxt}${r.reason ? `｜${esc(r.reason)}` : ''}</span></div>
  <div style="font-size:36px;color:#94a3b8;margin-top:22px">${r.score ? `終局評分 ${esc(r.score)}　｜　` : ''}回放 ${esc(r.id)}</div>
  </body></html>`;
}

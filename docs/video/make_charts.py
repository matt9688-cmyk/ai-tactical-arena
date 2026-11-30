import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib import font_manager as fm
import os
FONT='/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
BOLD='/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
fm.fontManager.addfont(FONT); fm.fontManager.addfont(BOLD)
plt.rcParams['font.family']='Noto Sans CJK TC'
BG='#191919'; T1='#efefef'; T2='#9c9c9c'; GRID='#333333'
C={'3.6 Flash':'#338ced','3.8 Flash':'#e76624','Hydrogen 高':'#00a888','Hydrogen 中':'#d28e05','Hydrogen':'#d28e05','Sonnet 5.5':'#e24d8b','mock':'#6b6b6b','無提示詞':'#6b6b6b','有提示詞':'#338ced'}
GOOD='#0aac23'; BAD='#eb6263'
OUT='/home/claude/arena/video_assets'

def fig(title, sub=None, ncols=1):
    f,axs=plt.subplots(1,ncols,figsize=(16,9),dpi=120,facecolor=BG)
    if ncols==1: axs=[axs]
    f.text(0.06,0.92,title,color=T1,fontsize=34,fontweight='bold')
    if sub: f.text(0.06,0.865,sub,color=T2,fontsize=18)
    for a in axs:
        a.set_facecolor(BG)
        for s in ['top','right','left']: a.spines[s].set_visible(False)
        a.spines['bottom'].set_color(GRID)
        a.tick_params(colors=T2,labelsize=16,length=0)
        a.yaxis.grid(True,color=GRID,lw=1); a.set_axisbelow(True)
    f.subplots_adjust(left=0.07,right=0.96,top=0.78,bottom=0.16,wspace=0.25)
    return f,axs

def bars(a,labels,vals,colors,fmt,title=None,ymax=None,hatches=None,note=None):
    x=range(len(vals))
    b=a.bar(x,vals,width=0.6,color=colors,edgecolor=BG,linewidth=2)
    if hatches:
        for r,h in zip(b,hatches):
            if h: r.set_hatch(h); r.set_edgecolor(BG)
    a.set_xticks(list(x)); a.set_xticklabels(labels,color=T1,fontsize=17)
    top=ymax or max(vals)*1.2
    a.set_ylim(0,top)
    for i,v in enumerate(vals):
        a.text(i,v+top*0.02,fmt(v),ha='center',va='bottom',color=T1,fontsize=22,fontweight='bold')
    if title: a.set_title(title,color=T1,fontsize=20,pad=14,loc='left')
    if note:
        for i,n in enumerate(note):
            if n: a.text(i,top*0.02,n,ha='center',va='bottom',color=BG,fontsize=15,fontweight='bold')

def save(f,name,foot=None):
    if foot: f.text(0.06,0.04,foot,color=T2,fontsize=14)
    f.savefig(os.path.join(OUT,name),facecolor=BG); plt.close(f)

# 01 NZXLA7 hero card
f=plt.figure(figsize=(16,9),dpi=120,facecolor=BG)
f.text(0.06,0.86,'第一場慘敗：藍方主營的傷害從哪來？',color=T1,fontsize=34,fontweight='bold')
f.text(0.06,0.80,'回放 NZXLA7（要塞地圖，AI 藍方 vs PC2）｜回放重算',color=T2,fontsize=18)
for i,(big,small) in enumerate([('1,260','藍方主營總損失'),('100%','來自中繼點軌道打擊'),('21 × 60','打擊次數 × 每次傷害'),('0','紅方部隊直接攻擊主營')]):
    x=[0.06,0.29,0.52,0.80][i]
    f.text(x,0.48,big,color=T1 if i!=1 else '#338ced',fontsize=64,fontweight='bold')
    f.text(x,0.40,small,color=T2,fontsize=20)
f.text(0.06,0.16,'紅方 116.5 秒佔領 H6 後，每 6 秒打一次 60；時間到時主營 1140 vs 2400 判負。',color=T2,fontsize=18)
f.savefig(f'{OUT}/01_NZXLA7_傷害來源.png',facecolor=BG); plt.close(f)

# 02 A/B
f,(a1,a2)=fig('一句戰術提示詞的差別','同一模型（Gemini 3.6 Flash，思考中）｜太極地圖｜PC1/PC2 × 藍/紅，各 12 場',2)
bars(a1,['無提示詞','有提示詞'],[1,5],[C['無提示詞'],C['有提示詞']],lambda v:f'{v} / 12 勝','勝場',ymax=12)
bars(a2,['無提示詞','有提示詞'],[48,156],[C['無提示詞'],C['有提示詞']],lambda v:f'{v:.0f} 秒','AI 平均持有中繼點時間',ymax=200)
save(f,'02_AB_提示詞.png','勝場差距 Fisher p≈0.15（尚未顯著）；控點時間在 4 個組合全部改善。')

# 03 four models wins
f,(a,)=fig('純視覺模式：四組各 12 場','太極地圖｜有戰術提示詞｜API 呼叫')
ms=['3.6 Flash','3.8 Flash','Hydrogen 高','Hydrogen 中']
bars(a,['3.6 Flash\n（思考中）','3.8 Flash\n（思考中）','4 Hydrogen\n（思考高）','4 Hydrogen\n（思考中）'],[5,6,11,11],[C[m] for m in ms],lambda v:f'{v} 勝',ymax=12)
a.set_ylabel('勝場（共 12 場）',color=T2,fontsize=16)
save(f,'03_純視覺_四模型勝場.png','Hydrogen vs 3.6 Flash：Fisher p≈0.027；Hydrogen 高 vs 中：p=1.0')

# 04 Hydrogen high vs mid
f,axs=fig('Hydrogen：思考「高」vs「中」','同一模型、純視覺、各 12 場',3)
cols=[C['Hydrogen 高'],C['Hydrogen 中']]
bars(axs[0],['高','中'],[11,11],cols,lambda v:f'{v} 勝','勝場',ymax=12)
bars(axs[1],['高','中'],[19.3,12.8],cols,lambda v:f'{v} 秒','平均延遲',ymax=24)
bars(axs[2],['高','中'],[4.74,4.28],cols,lambda v:f'US${v:.2f}','12 場費用',ymax=6)
save(f,'04_Hydrogen_高vs中.png','勝率相同；「中」反應快 6.5 秒、費用省約 10%。高思考的主營剩餘略多（1,826 vs 1,619）。')

# 05 cost per win
f,(a,)=fig('每贏一場要花多少錢？','純視覺 12 場｜實心＝現在價格（Flash 優惠到 2026/12/31）｜斜線＝2027 年起')
import numpy as np
ms=['3.6 Flash','3.8 Flash','Hydrogen 高','Hydrogen 中']
now=[0.36,0.25,0.43,0.39]; y27=[0.72,0.50,0.43,0.39]
x=np.arange(4); w=0.36
b1=a.bar(x-w/2-0.01,now,w,color=[C[m] for m in ms],edgecolor=BG,linewidth=2)
b2=a.bar(x+w/2+0.01,y27,w,color=[C[m] for m in ms],edgecolor=BG,linewidth=2,hatch='//',alpha=0.55)
for i in range(4):
    a.text(x[i]-w/2,now[i]+0.015,f'${now[i]:.2f}',ha='center',color=T1,fontsize=19,fontweight='bold')
    a.text(x[i]+w/2,y27[i]+0.015,f'${y27[i]:.2f}',ha='center',color=T1,fontsize=19,fontweight='bold')
a.set_xticks(x); a.set_xticklabels(['3.6 Flash（中）','3.8 Flash（中）','Hydrogen（高）','Hydrogen（中）'],color=T1,fontsize=17)
a.set_ylim(0,0.85); a.set_ylabel('USD／勝',color=T2,fontsize=16)
a.text(-0.4,0.79,'■ 現在   ▨ 2027 年',color=T2,fontsize=16)
save(f,'05_每勝成本.png','3.6 Flash 為 AI Studio 用量圖估算；其餘為程式依 token 計算。Hydrogen 無優惠期，價格不變。')

# 06 mode C PC2
f,(a1,a2)=fig('模式 C：對 PC2 的 6 場（同種子）','文字戰報＋同步回合｜mock＝只會「全隊衝向非己方中繼點」的固定程式',2)
ms=['Hydrogen','3.8 Flash','Sonnet 5.5','mock']
labs=['4 Hydrogen\n6/6 勝','3.8 Flash\n5/6 勝','Sonnet 5.5*\n5/6 勝','mock\n5/6 勝']
bars(a1,labs,[1522,1142,1250,970],[C[m] for m in ms],lambda v:f'{v:,}','AI 主營剩餘（平均，越高越好）',ymax=2000)
bars(a2,labs,[20,144,371,480],[C[m] for m in ms],lambda v:f'{v:,}','對手主營剩餘（平均，越低越好）',ymax=600)
save(f,'06_模式C_PC2六場.png','* Sonnet 5.5 在 Claude 桌面執行，其餘在 Antigravity；跨平台僅供參考。每模型 6 場，勝場差 1 場不具統計意義。')

# 07 seed grid
rows=[('01 藍',('勝','1130'),('勝','1921'),('敗','0')),
      ('02 藍',('敗','0'),('勝','139'),('勝','1020')),
      ('03 藍',('勝','840'),('勝','1991'),('勝','2400')),
      ('01 紅',('勝','2040'),('勝','1406'),('勝','1620')),
      ('02 紅',('勝','680'),('勝','1924'),('勝','1500')),
      ('03 紅',('勝','2160'),('勝','1752'),('勝','960'))]
f=plt.figure(figsize=(16,9),dpi=120,facecolor=BG)
f.text(0.06,0.90,'同一個種子，三個模型的結果',color=T1,fontsize=34,fontweight='bold')
f.text(0.06,0.845,'模式 C｜對 PC2｜數字為 AI 主營剩餘血量',color=T2,fontsize=18)
heads=['種子／AI 方','3.8 Flash','4 Hydrogen','Sonnet 5.5*']
xs=[0.08,0.33,0.56,0.79]
for x,h in zip(xs,heads): f.text(x,0.75,h,color=T1,fontsize=22,fontweight='bold')
for r,row in enumerate(rows):
    y=0.66-r*0.095
    f.text(xs[0],y,row[0],color=T2,fontsize=22)
    for k in range(3):
        res,hp=row[k+1]
        col=GOOD if res=='勝' else BAD
        f.text(xs[k+1],y,('● ' if res=='勝' else '× ')+res,color=col,fontsize=22,fontweight='bold')
        f.text(xs[k+1]+0.08,y,hp,color=T1,fontsize=22)
f.text(0.06,0.06,'* Sonnet 5.5 在 Claude 桌面執行，其餘在 Antigravity。種子 02 藍方最難：一敗、一險勝 19 血、一勝。',color=T2,fontsize=15)
f.savefig(f'{OUT}/07_模式C_同種子逐場.png',facecolor=BG); plt.close(f)
print('ok')

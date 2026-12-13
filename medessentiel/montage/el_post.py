#!/usr/bin/env python3
"""MP3 ElevenLabs + texte -> wav + words.json (timings estimés : bornes de phrases calées sur les silences détectés,
mots répartis proportionnellement aux caractères). Usage: el_post.py <in.mp3> <texte.txt> <out_prefix>"""
import json, re, subprocess, sys
mp3, txt, pre = sys.argv[1:4]
subprocess.run(['ffmpeg','-v','error','-y','-i',mp3,'-ar','44100','-ac','1',pre+'.wav'],check=True)
D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',pre+'.wav'],capture_output=True,text=True).stdout)
r=subprocess.run(['ffmpeg','-v','info','-i',pre+'.wav','-af','silencedetect=noise=-38dB:d=0.16','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',r)]; en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',r)]
sil=[(a,b) for a,b in zip(st,en) if a>0.05 and b<D-0.05]
text=open(txt,encoding='utf-8').read().strip()
sents=[s for s in re.split(r'(?<=[\.\?\!:])\s+',text.replace('\n',' ')) if s]
# début/fin de parole
lead=0.0; tail=D
try:
    if st and st[0]<0.05: lead=en[0]
    if len(st)>len(en): tail=st[-1]
except: pass
tot=sum(len(s) for s in sents)
cum=0; exps=[]
for s_ in sents[:-1]:
    cum+=len(s_); exps.append(lead+(tail-lead)*cum/tot)
# alignement monotone par programmation dynamique : chaque borne de phrase -> un silence distinct, dans l'ordre
n=len(exps); m=len(sil); NONE=25.0; INF=1e18
mids=[(a+b)/2 for a,b in sil]
dp=[[INF]*(m+1) for _ in range(n+1)]   # dp[i][j] : i bornes placées, dernier silence utilisé j-1 (j=0 : aucun)
back=[[None]*(m+1) for _ in range(n+1)]
dp[0][0]=0
for i in range(n):
    for j in range(m+1):
        if dp[i][j]>=INF: continue
        c=dp[i][j]+NONE
        if c<dp[i+1][j]: dp[i+1][j]=c; back[i+1][j]=(j,None)
        for k in range(j,m):
            c=dp[i][j]+(mids[k]-exps[i])**2
            if c<dp[i+1][k+1]: dp[i+1][k+1]=c; back[i+1][k+1]=(j,k)
j=min(range(m+1),key=lambda x:dp[n][x]); choice=[None]*n
for i in range(n,0,-1):
    pj,k=back[i][j]; choice[i-1]=k; j=pj
bounds=[]; prev_end=lead
for i in range(n):
    if choice[i] is None:
        a_=max(exps[i]-0.05,prev_end+0.3); bounds.append((a_,a_+0.1)); prev_end=a_+0.1
    else:
        a_,b_=sil[choice[i]]
        if a_<prev_end+0.2: a_=prev_end+0.2; b_=max(b_,a_+0.05)
        bounds.append((a_,b_)); prev_end=b_
words=[]; start=lead
for k,s in enumerate(sents):
    end=bounds[k][0] if k<len(bounds) else tail
    ws=s.split(); L=sum(len(w) for w in ws); t=start
    for w in ws:
        d=(end-start)*len(w)/L; words.append((w,round(t,3),round(t+d*0.95,3))); t+=d
    if k<len(bounds): start=bounds[k][1]
json.dump(words,open(pre+'_words.json','w'),ensure_ascii=False)
print(pre,'durée',round(D,2),'phrases',len(sents),'silences',len(sil),'mots',len(words))

#!/usr/bin/env python3
"""Ghép src/*.js + shell thành buoi-9-5-video.html và xuất cues.json cho TTS."""
import glob,json,os,re,sys
root=os.path.dirname(os.path.abspath(__file__)); src=os.path.join(root,'src')
head=open(os.path.join(src,'shell_head.html'),encoding='utf8').read()
parts=['const CUES_SRC=[];const ACTS=[];']
for pat in ['cues_*.js','10_core.js','20_common.js','acts_*.js','99_boot.js']:
    for f in sorted(glob.glob(os.path.join(src,pat))):
        if pat=='99_boot.js' or True: parts.append(open(f,encoding='utf8').read())
html=head+'\n'.join(parts)
# 99_boot đã chứa phần đóng </script>; đảm bảo thứ tự: cues, core, acts, boot
open(os.path.join(root,'buoi-9-5-video.html'),'w',encoding='utf8').write(html)
# xuất cues.json
txt=open(os.path.join(src,'cues_a.js'),encoding='utf8').read()+open(os.path.join(src,'cues_b.js'),encoding='utf8').read()+open(os.path.join(src,'cues_c.js'),encoding='utf8').read()
rows=re.findall(r"\['(b\d+_\d+)','(.*?)'\],?\n?",txt,re.S)
os.makedirs(os.path.join(root,'audio','b95'),exist_ok=True)
out=[]
for cid,raw in rows:
    say=re.sub(r"\{[^|}]*\|([^}]*)\}",r"\1",raw); say=say.replace('[[','').replace(']]','')
    out.append({'id':cid,'text':say})
json.dump(out,open(os.path.join(root,'audio','b95','cues.json'),'w',encoding='utf8'),ensure_ascii=False,indent=1)
open(os.path.join(root,'kich-ban-buoi-9-5.txt'),'w',encoding='utf8').write('\n\n'.join(f"[{o['id']}] {o['text']}" for o in out))
print('cues',len(out),'words',sum(len(o['text'].split()) for o in out))

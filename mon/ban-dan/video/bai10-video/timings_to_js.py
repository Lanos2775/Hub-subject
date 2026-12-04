import json
d=json.load(open('audio/b10/timings.json',encoding='utf8'))
open('audio/b10/timings.js','w',encoding='utf8').write('window.B10_TIMINGS='+json.dumps(d,ensure_ascii=False)+';')
print('ok',len(d.get('cues',[])))

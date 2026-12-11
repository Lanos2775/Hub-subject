import json,sys
d=json.load(open('audio/b6/timings.json'))
m={c['id']:{'file':c.get('file'),'start':c['start'],'dur':c['dur']} for c in d['cues']}
open('audio/b6/timings.js','w').write('window.B6_TIMINGS='+json.dumps(m)+';')
print('ok',len(m))

#!/usr/bin/env python3
"""Sinh giọng đọc đối thoại 2 nhân vật (Trâm & Phúc) bằng VieNeu TTS local cho video Bán dẫn.

Cách dùng:
  /home/lanos/.venv-vieneu/bin/python mon/ban-dan/video/gen_bd_dialogue.py 4 --tram "Đoan Trang" --phuc "Hải Đăng"
  /home/lanos/.venv-vieneu/bin/python mon/ban-dan/video/gen_bd_dialogue.py 4 --tram "Trúc Ly" --phuc "Hải Đăng"

Quy tắc:
  - Giữ đủ công thức khi đọc bằng TÊN VẬT LÝ tiếng Việt, ngắt nghỉ nhịp nhàng, không đánh vần ký hiệu.
  - Phụ đề bỏ công thức thô; số để là số, ký tự/đơn vị để là ký tự.
  - MP3 64kbps mono 24kHz, khoảng lặng 200ms đầu cue và 220ms giữa hai lượt thoại.
  - Xuất timings.json + timings.js đúng chuẩn window.B{n}_TIMINGS = { total, cues: [...] }.
"""
import argparse
import json
import os
import re
import subprocess
import wave

import imageio_ffmpeg

ROOT = os.path.dirname(os.path.abspath(__file__))
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
LEAD_MS = 200
TURN_GAP_MS = 220
TAIL_MS = 320
CUE_GAP_SEC = 0.25

# Ánh xạ {formula|old_spoken} -> (tên_vật_lý_đọc_nhịp_nhàng, ký_tự_ngắn_phụ_đề_hoặc_rỗng)
TOKEN_MAP = {
    # --- Bài 4: Vùng năng lượng, Kronig-Penney, E-k, m*, lỗ trống, g(E), f(E) ---
    "a": ("bề rộng giếng thế", "a"),
    "b": ("bề rộng hàng rào", "b"),
    "V_0": ("độ cao hàng rào thế", "V₀"),
    "a + b": ("chu kỳ mạng tinh thể", "a + b"),
    "α² = 2mE/ħ²": ("bình phương số sóng trong giếng, bằng hai lần khối lượng nhân năng lượng, chia bình phương hằng số Planck rút gọn", ""),
    "β² = 2m(V_0 − E)/ħ²": ("bình phương hệ số suy giảm trong rào, bằng hai lần khối lượng, nhân độ chênh từ năng lượng tới đỉnh rào, chia bình phương hằng số Planck rút gọn", ""),
    "ψ(x) = u(x)·e^(jkx)": ("hàm sóng Bloch, bằng hàm tuần hoàn theo mạng tinh thể, nhân sóng phẳng", ""),
    "u": ("hàm biên độ tuần hoàn", "u"),
    "P·sin(αa)/(αa) + cos(αa) = cos(ka)": ("phương trình Kronig–Penney: cường độ rào thế nhân hàm sin của tham số trong giếng chia chính nó, cộng cô-sin tham số đó, bằng cô-sin tích số sóng và chu kỳ mạng", ""),
    "P": ("cường độ hàng rào thế", "P"),
    "P = 12": ("cường độ hàng rào bằng mười hai", "P = 12"),
    "P = 8": ("cường độ hàng rào bằng tám", "P = 8"),
    "ka = π": ("tích số sóng và chu kỳ mạng bằng pi", "ka = π"),
    "ka = nπ": ("tích số sóng và chu kỳ mạng bằng số nguyên lần pi", "ka = nπ"),
    "E = ħ²k²/2m": ("năng lượng, bằng bình phương hằng số Planck rút gọn, nhân bình phương số sóng, chia hai lần khối lượng", ""),
    "k = ±π/a": ("số sóng bằng cộng trừ pi chia chu kỳ mạng", ""),
    "k": ("số sóng", "k"),
    "k + 2π/a": ("số sóng dịch thêm một chu kỳ mạng nghịch đảo", ""),
    "ω = E/ħ": ("tần số góc, bằng năng lượng chia hằng số Planck rút gọn", ""),
    "v = dω/dk = (1/ħ)·dE/dk": ("vận tốc nhóm, bằng độ dốc của tần số góc theo số sóng, tức một chia hằng số Planck rút gọn, nhân độ dốc năng lượng theo số sóng", ""),
    "v = (1/ħ)·dE/dk": ("vận tốc electron, bằng một chia hằng số Planck rút gọn, nhân độ dốc năng lượng theo số sóng", ""),
    "m* = ħ²/(d²E/dk²)": ("khối lượng hiệu dụng, bằng bình phương hằng số Planck rút gọn, chia cho độ cong của đường năng lượng theo số sóng", ""),
    "m* = 0,067 m₀": ("khối lượng hiệu dụng chỉ bằng không phẩy không sáu bảy lần khối lượng electron tự do", "m* = 0,067 m₀"),
    "m₀": ("khối lượng electron tự do", "m₀"),
    "+e": ("điện tích dương", "+e"),
    "m_p* = |m*|, ở silic bằng 0,56 m₀": ("khối lượng hiệu dụng lỗ trống bằng trị tuyệt đối khối lượng hiệu dụng âm, ở silic bằng không phẩy năm sáu lần khối lượng electron tự do", ""),
    "v": ("vận tốc", "v"),
    "λ_max ≈ 1,24/E_g": ("bước sóng lớn nhất, xấp xỉ một phẩy hai bốn chia cho độ rộng vùng cấm", ""),
    "g(E)": ("mật độ trạng thái theo năng lượng", "g(E)"),
    "E": ("năng lượng", "E"),
    "E^(3/2)": ("năng lượng lũy thừa ba phần hai", "E^(3/2)"),
    "g_c(E) = 4π(2m_n*)^(3/2)/h³ · √(E − E_c)": ("mật độ trạng thái dải dẫn, tỉ lệ với căn bậc hai của độ cao phía trên đáy dải dẫn", ""),
    "g_v(E) = 4π(2m_p*)^(3/2)/h³ · √(E_v − E)": ("mật độ trạng thái dải hóa trị, tỉ lệ với căn bậc hai của độ sâu phía dưới đỉnh dải hóa trị", ""),
    "kT": ("năng lượng nhiệt", "kT"),
    "m*": ("khối lượng hiệu dụng", "m*"),
    "E − E_F": ("độ chênh năng lượng so với mức Fermi", ""),
    "Δ": ("độ chênh năng lượng", "Δ"),
    "e^(−Δ/kT)": ("hàm mũ của âm độ chênh năng lượng chia năng lượng nhiệt", ""),
    "e^(−x)": ("hàm mũ âm x", ""),
    "x = (E − E_F)/kT": ("biến không thứ nguyên, bằng độ chênh năng lượng so với mức Fermi chia năng lượng nhiệt", ""),
    "f = 1/(1 + e^x)": ("xác suất chiếm chỗ, bằng một chia cho một cộng hàm mũ của biến đó", ""),
    "E_F": ("mức Fermi", "E_F"),
    "f_F(E) = 1/(1 + e^((E − E_F)/kT))": ("hàm Fermi–Dirac, bằng một chia cho một cộng hàm mũ của độ chênh năng lượng so với mức Fermi, chia năng lượng nhiệt", ""),
    "E = E_F": ("năng lượng bằng đúng mức Fermi", "E = E_F"),
    "ΔE": ("bề rộng vùng chuyển tiếp", "ΔE"),
    "3kT": ("ba lần năng lượng nhiệt", "3kT"),
    "1/(1 + e³) = 0,0474": ("một chia cho một cộng e mũ ba, bằng khoảng bốn phẩy bảy phần trăm", ""),
    "f_F ≈ e^(−(E − E_F)/kT)": ("hàm Fermi xấp xỉ hàm mũ của âm độ chênh năng lượng so với mức Fermi, chia năng lượng nhiệt", ""),
    "x ≈ 3": ("tỉ số khoảng ba", "x ≈ 3"),
    "E − E_F ≥ 3kT": ("năng lượng cao hơn mức Fermi ít nhất ba lần năng lượng nhiệt", ""),
    "N(E) = g_c(E)·f_F(E)": ("mật độ electron ở mỗi mức năng lượng, bằng mật độ trạng thái dải dẫn nhân xác suất chiếm chỗ Fermi", ""),
    "g_v(E)·[1 − f_F(E)]": ("mật độ trạng thái dải hóa trị nhân xác suất còn trống", ""),

    # --- Bài 5: Nồng độ hạt dẫn cân bằng ---
    "f(E)": ("hàm phân bố Fermi", "f(E)"),
    "n(E) = g_c(E) · f_F(E)": ("mật độ electron ở mỗi mức năng lượng, bằng mật độ trạng thái dải dẫn, nhân với xác suất chiếm chỗ Fermi", ""),
    "p(E) = g_v(E) · [1 − f_F(E)]": ("mật độ lỗ trống ở mỗi mức năng lượng, bằng mật độ trạng thái dải hóa trị, nhân với xác suất còn trống, tức một trừ hàm Fermi", ""),
    "n₀": ("nồng độ electron cân bằng", "n₀"),
    "p₀": ("nồng độ lỗ trống cân bằng", "p₀"),
    "f ≈ e^(−(E−E_F)/kT)": ("xác suất chiếm chỗ xấp xỉ hàm mũ của âm, khoảng cách năng lượng tới mức Fermi, chia cho năng lượng nhiệt", ""),
    "n₀ = N_c e^(−(E_c−E_F)/kT)": ("nồng độ electron cân bằng, bằng mật độ trạng thái hiệu dụng dải dẫn, nhân hàm mũ của âm, khoảng cách từ đáy dải dẫn đến mức Fermi, chia cho năng lượng nhiệt", ""),
    "p₀ = N_v e^(−(E_F−E_v)/kT)": ("nồng độ lỗ trống cân bằng, bằng mật độ trạng thái hiệu dụng dải hóa trị, nhân hàm mũ của âm, khoảng cách từ mức Fermi đến đỉnh dải hóa trị, chia cho năng lượng nhiệt", ""),
    "N_c": ("mật độ trạng thái hiệu dụng dải dẫn", "N_c"),
    "N_c = 2(2π m* kT / h²)^(3/2)": ("mật độ trạng thái hiệu dụng dải dẫn, bằng hai nhân với căn bậc hai lập phương của, hai pi nhân khối lượng hiệu dụng, nhân năng lượng nhiệt, chia bình phương hằng số Planck", ""),
    "n₀ = p₀ = n_i": ("nồng độ electron cân bằng, bằng nồng độ lỗ trống cân bằng, và bằng nồng độ hạt tải nội tại", ""),
    "n₀p₀ = n_i² = N_c N_v e^(−E_g/kT)": ("tích nồng độ electron và lỗ trống cân bằng, bằng bình phương nồng độ nội tại, bằng tích mật độ trạng thái hiệu dụng hai dải, nhân hàm mũ của âm độ rộng vùng cấm, chia năng lượng nhiệt", ""),
    "n_i = √(N_c N_v) · e^(−E_g/2kT)": ("nồng độ hạt tải nội tại, bằng căn bậc hai của tích mật độ trạng thái hiệu dụng hai dải, nhân hàm mũ của âm độ rộng vùng cấm, chia hai lần năng lượng nhiệt", ""),
    "n_i": ("nồng độ hạt tải nội tại", "n_i"),
    "E_g/kT": ("tỉ số độ rộng vùng cấm trên năng lượng nhiệt", "E_g/kT"),
    "E_Fi": ("mức Fermi nội tại", "E_Fi"),
    "E_Fi − E_mid = ½ kT ln(N_v/N_c) = ¾ kT ln(m_p*/m_n*)": ("độ lệch của mức Fermi nội tại so với chính giữa vùng cấm, bằng nửa năng lượng nhiệt, nhân lô-ga-rít tự nhiên của tỉ số mật độ trạng thái dải hóa trị trên dải dẫn, hay ba phần tư năng lượng nhiệt, nhân lô-ga-rít tỉ số khối lượng hiệu dụng lỗ trống trên electron", ""),
}
try:
    import sys as _sys
    if ROOT not in _sys.path:
        _sys.path.insert(0, ROOT)
    import gen_bd_audio as _gba
    for _k, _v in _gba.TOKEN_MAP.items():
        if _k not in TOKEN_MAP:
            _is_long = bool(re.search(r"[=≈∝≠≪≫∂/]|·|\s[+−]\s", _k))
            TOKEN_MAP[_k] = (_v[0], "" if _is_long else _k)
except Exception:
    pass

# Chuẩn hóa thêm cách đọc ký hiệu nếu xuất hiện ngoài {...}
PLAIN_REPL = [
    (r"\bga-li a-xe-nít\b", "GaAs"),
    (r"\bgali asenua\b", "GaAs"),
    (r"\ben không\b", "nồng độ electron cân bằng"),
    (r"\bpê không\b", "nồng độ lỗ trống cân bằng"),
    (r"\ben xê\b", "mật độ trạng thái hiệu dụng dải dẫn"),
    (r"\ben vê\b", "mật độ trạng thái hiệu dụng dải hóa trị"),
    (r"\bka tê\b", "năng lượng nhiệt"),
    (r"\bca ta\b", "năng lượng nhiệt"),
    (r"\be gờ\b", "năng lượng vùng cấm"),
    (r"\be ép\b", "mức Fermi"),
    (r"\bem sao\b", "khối lượng hiệu dụng"),
]

JS_CLEAN_SUB = r"""function _cleanSub(s){
  const D={không:'0',một:'1',mốt:'1',hai:'2',ba:'3',bốn:'4',tư:'4',năm:'5',lăm:'5',sáu:'6',bảy:'7',tám:'8',chín:'9'};
  const SUP={'0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻'};
  const toSup=x=>String(x).split('').map(c=>SUP[c]||c).join('');
  const pInt=str=>{
    const w=str.trim().toLowerCase().split(/\s+/);
    if(w.length===1&&D[w[0]]!==undefined)return parseInt(D[w[0]],10);
    if(w.length===1&&w[0]==='mười')return 10;
    let total=0,cur=0,ok=false;
    for(let i=0;i<w.length;i++){
      const t=w[i];
      if(D[t]!==undefined){cur=parseInt(D[t],10);ok=true;}
      else if(t==='mười'){total+=10;cur=0;ok=true;}
      else if(t==='mươi'){total+=(cur||1)*10;cur=0;ok=true;}
      else if(t==='trăm'){total+=(cur||1)*100;cur=0;ok=true;}
      else if(t==='nghìn'||t==='ngàn'){total=(total+cur||1)*1000;cur=0;ok=true;}
      else return null;
    }
    return ok?total+cur:null;
  };
  const B='(^|[\\s,.;:!?()\\[\\]—–-])';
  const E='(?=$|[\\s,.;:!?()\\[\\]—–-])';
  const wr=pat=>new RegExp(B+'('+pat+')'+E,'gi');
  const nw='(?:không|một|mốt|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín|mười|mươi|trăm|nghìn|ngàn)';
  const numP=`(${nw}(?:\\s+${nw}){0,4})`;
  s=s.replace(new RegExp(B+'mười mũ (trừ )?(hai mươi hai|hai mươi ba|mười lăm|mười sáu|mười bảy|mười tám|mười chín|hai mươi|mười|hai|ba|bốn|năm|sáu|bảy|tám|chín|một)'+E,'gi'),(m,pre,neg,p)=>{
    const v=pInt(p);return v===null?m:pre+'10'+toSup((neg?'-':'')+v);
  });
  s=s.replace(new RegExp(B+numP+'\\s+phẩy\\s+((?:không|một|hai|ba|bốn|năm|lăm|sáu|bảy|tám|chín|mười|mươi|tư|mốt)(?:\\s+(?:không|một|hai|ba|bốn|năm|lăm|sáu|bảy|tám|chín|mười|mươi|tư|mốt)){0,3})'+E,'gi'),(m,pre,a,b)=>{
    const ia=pInt(a);if(ia===null)return m;
    const bt=b.trim().toLowerCase().split(/\s+/);
    let ds='';
    if(bt.length===1){const v=pInt(b);ds=v!==null?String(v):b;}
    else if(bt.length>=3&&D[bt[0]]!==undefined&&bt[1]==='mười'){
      const v=pInt(bt.slice(1).join(' '));ds=v!==null?(D[bt[0]]+String(v)):bt.map(x=>D[x]!==undefined?D[x]:x).join('');
    } else if(bt.includes('mươi')||bt.includes('mười')){
      const v=pInt(b);ds=v!==null?String(v):bt.map(x=>D[x]!==undefined?D[x]:x).join('');
    } else {ds=bt.map(x=>D[x]!==undefined?D[x]:x).join('');}
    return /^\d+$/.test(ds)?(pre+ia+','+ds):m;
  });
  s=s.replace(new RegExp(B+'(\\d+(?:,\\d+)?|'+nw+'(?:\\s+'+nw+'){0,2})\\s+nhân\\s+(10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)','gi'),(m,pre,a,p10)=>{
    const v=/^\d/.test(a)?a:pInt(a);return v===null?m:(pre+v+'×'+p10);
  });
  s=s.replace(new RegExp(B+numP+'(?=\\s*(?:kenvin|K\\b|xen-ti-mét|nano-mét|micro[\\s-]mét|micro[\\s-]giây|ăng-xtơ-rôm|mili electron vôn|electron vôn|vôn|ôm|giây|phần trăm|lần|độ|bậc|electron|trạng thái|liên kết|dải|mức|cấp|N\\b))','gi'),(m,pre,a)=>{
    const v=pInt(a);return v===null?m:(pre+v);
  });
  const rep=[
    ['không\\s+độ\\s+tuyệt\\s+đối','0 K'],
    ['một\\s+ét','1s'],['hai\\s+ét','2s'],['ba\\s+ét','3s'],['bốn\\s+ét','4s'],
    ['hai\\s+pê','2p'],['ba\\s+pê','3p'],['bốn\\s+pê','4p'],
    ['ba\\s+đê','3d'],['bốn\\s+đê','4d'],
    ['ôm\\s+xen-ti-mét','Ω·cm'],
    ['xen-ti-mét\\s+vuông\\s+trên\\s+giây','cm²/s'],
    ['xen-ti-mét\\s+trên\\s+giây','cm/s'],
    ['vôn\\s+trên\\s+xen-ti-mét','V/cm'],
    ['xen-ti-mét\\s+khối','cm³'],
    ['xen-ti-mét','cm'],
    ['nano-mét','nm'],
    ['micro[\\s-]mét','μm'],
    ['micro[\\s-]giây','μs'],
    ['ăng-xtơ-rôm','Å'],
    ['mili\\s+electron\\s+vôn','meV'],
    ['electron\\s+vôn','eV'],
    ['kenvin','K'],
    ['phần\\s+trăm','%'],
    ['ga-li\\s+a-xe-nít','GaAs'],
    ['gali\\s+asenua','GaAs'],
    ['géc-ma-ni','Ge'],
    ['lô-ga-rít','ln'],
    ['e\\s+ép','E_F'],
    ['e\\s+gờ','E_g'],
    ['en\\s+không','n₀'],
    ['pê\\s+không','p₀'],
    ['en\\s+xê','N_c'],
    ['en\\s+vê','N_v'],
    ['ka\\s+tê','kT'],
    ['ca\\s+ta','kT'],
  ];
  for(const [pat,to] of rep){ s=s.replace(wr(pat),(m,pre)=>pre+to); }
  s=s.replace(/(\d)\s+%/g,'$1%');
  s=s.replace(/(\d)\s+×/g,'$1×');
  s=s.replace(/(\d)\s+(N\b)/g,'$1$2');
  s=s.replace(/(\d)\s+phẩy\s+(\d)/g,'$1,$2');
  s=s.replace(/\s+([,.;:?!])/g,'$1');
  s=s.replace(/:\s*([.?!]|$)/g,'$1');
  s=s.replace(/\s{2,}/g,' ');
  return s.trim();
}"""


def clean_spoken_segment(seg: str) -> str:
    s = re.sub(r"⟪[^⟫]*⟫", "", seg)
    def repl(m):
        f, old = m.group(1), m.group(2)
        if f in TOKEN_MAP:
            return f" {TOKEN_MAP[f][0]} "
        sp = old
        sp = sp.replace(" mở ngoặc ", ", ").replace(" đóng ngoặc", ", ")
        sp = re.sub(r"\s+bằng\s+", ", bằng ", sp)
        sp = re.sub(r"\s+chia\s+", ", chia ", sp)
        sp = re.sub(r"\s+nhân\s+", ", nhân ", sp)
        return f" {sp} "
    s = re.sub(r"\{([^|}]*)\|([^}]*)\}", repl, s)
    s = s.replace("[[", "").replace("]]", "")
    for pat, to in PLAIN_REPL:
        s = re.sub(pat, to, s, flags=re.I)
    s = re.sub(r",\s*,+", ", ", s)
    s = re.sub(r"\s+([,.;:?!])", r"\1", s)
    s = re.sub(r"\s{2,}", " ", s).strip()
    return s


def split_turns(raw: str):
    """Tách cue thành danh sách [(speaker, spoken_text)]. Speaker: 'Trâm' | 'Phúc'."""
    no_mark = re.sub(r"⟪[^⟫]*⟫", "", raw)
    parts = re.split(r"\[\[(Trâm|Phúc):\]\]", no_mark)
    turns = []
    cur_spk = "Phúc"
    if parts and parts[0].strip():
        txt = clean_spoken_segment(parts[0])
        if txt:
            turns.append((cur_spk, txt))
    for i in range(1, len(parts), 2):
        spk = parts[i]
        body = parts[i + 1] if i + 1 < len(parts) else ""
        txt = clean_spoken_segment(body)
        if txt:
            turns.append((spk, txt))
    return turns


def patch_html_subtitles(lesson: int):
    html_path = os.path.join(ROOT, f"bai{lesson}-video", f"buoi-{lesson}-video.html")
    txt = open(html_path, encoding="utf-8").read()
    # Đảm bảo đường dẫn nhạc nền đúng
    txt = re.sub(r"new Audio\('(?:\.\./)+nhac-nen\.mp3'\)", "new Audio('../../../../bgm/nhac-nen.mp3')", txt)

    sym_map = {k: v[1] for k, v in TOKEN_MAP.items() if v[1]}
    say_map = {k: v[0] for k, v in TOKEN_MAP.items()}
    sym_js = json.dumps(sym_map, ensure_ascii=False)
    say_js = json.dumps(say_map, ensure_ascii=False)
    marker = "/*BD_SUB_CLEAN*/"
    new_block = (
        f"{marker}{JS_CLEAN_SUB}const _SM={sym_js};const _AM={say_js};"
        "const fms=[];"
        "const _rawNoSpk=raw.replace(/\\[\\[(Trâm|Phúc):\\]\\]/g,'');"
        "const _saySents=(_rawNoSpk.replace(/\\{([^|}]*)\\|([^}]*)\\}/g,(m,f,o)=>_AM[f]||o).replace(/\\[\\[|\\]\\]/g,'').match(/[^.?!]+[.?!]?/g)||[]).map(s=>s.trim()).filter(Boolean);"
        "const sub=_cleanSub(raw.replace(/\\s*\\{([^|}]*)\\|[^}]*\\}\\s*/g,(m,f)=>_SM[f]?(' '+_SM[f]+' '):' '));"
    )
    if marker in txt:
        txt_new = re.sub(
            rf"{re.escape(marker)}.*?const sub=.*?;\s*(?=\n|CID\[)",
            lambda _: new_block + "\n",
            txt,
            count=1,
            flags=re.S,
        )
    else:
        old_line = "const fms=[];const sub=raw.replace(/\\{([^|}]*)\\|[^}]*\\}/g,(m,f)=>'\\u0001'+(fms.push(f)-1)+'\\u0002');"
        if old_line not in txt:
            raise RuntimeError(f"Không tìm thấy dòng sub trong {html_path}")
        txt_new = txt.replace(old_line, new_block, 1)

    # Trọng số chia thời gian phụ đề 1-1 theo từng câu gốc (split câu dài giữ tỉ lệ)
    old_split = (
        "const sents=c.sub.match(/[^.?!]+[.?!]?/g).map(s=>s.trim()).filter(Boolean); const chunks=[];\n"
        "  sents.forEach(s=>{ if(s.length<=96){chunks.push(s);return;} const mid=s.length/2; let best=-1,bd=1e9;\n"
        "    for(let k=0;k<s.length;k++) if(',:;'.includes(s[k])&&Math.abs(k-mid)<bd){bd=Math.abs(k-mid);best=k;}\n"
        "    if(best<0){const sp=s.indexOf(' ',mid);best=sp<0?s.length-1:sp;} chunks.push(s.slice(0,best+1).trim(),s.slice(best+1).trim()); });"
    )
    new_split = (
        "const sents=c.sub.match(/[^.?!]+[.?!]?/g).map(s=>s.trim()).filter(Boolean); const chunks=[]; const _cw=[];\n"
        "  sents.forEach((s,si)=>{ const sw=Math.max(4,(c.saySents&&c.saySents[si])?c.saySents[si].length:s.replace(/\\[\\[(Trâm|Phúc):\\]\\]/g,'').length);"
        " if(s.length<=96){chunks.push(s);_cw.push(sw);return;} const mid=s.length/2; let best=-1,bd=1e9;\n"
        "    for(let k=0;k<s.length;k++) if(',:;'.includes(s[k])&&Math.abs(k-mid)<bd){bd=Math.abs(k-mid);best=k;}\n"
        "    if(best<0){const sp=s.indexOf(' ',mid);best=sp<0?s.length-1:sp;} const a=s.slice(0,best+1).trim(),b=s.slice(best+1).trim(),al=a.length+b.length||1;"
        " chunks.push(a,b); _cw.push(Math.max(2,sw*a.length/al),Math.max(2,sw*b.length/al)); });"
    )
    txt_new = txt_new.replace(old_split, new_split)
    txt_new = txt_new.replace(
        "const _w=chunks.map((s,k)=>{const sw=(c.saySents&&c.saySents[k])?c.saySents[k].length:s.replace(/\\[\\[(Trâm|Phúc):\\]\\]/g,'').length;return Math.max(4,sw);});const _tot=_w.reduce((a,b)=>a+b,0)||1;let _acc=0;const _lead=Math.min(.04,0.20/Math.max(1,c.dur));c.parts=chunks.map((s,k)=>{const p={f:_lead+(1-_lead)*(_acc/_tot),h:html[k]};_acc+=_w[k];return p;});",
        "const _w=(typeof _cw!=='undefined'&&_cw.length===chunks.length)?_cw:chunks.map(s=>Math.max(4,s.length));const _tot=_w.reduce((a,b)=>a+b,0)||1;let _acc=0;const _lead=Math.min(.03,0.18/Math.max(1,c.dur));c.parts=chunks.map((s,k)=>{const p={f:_lead+(1-_lead)*(_acc/_tot),h:html[k]};_acc+=_w[k];return p;});",
    )
    txt_new = txt_new.replace(
        "const tot=chunks.reduce((a,s)=>a+s.length,0); let acc=0; c.parts=chunks.map((s,k)=>{const p={f:acc/tot,h:html[k]};acc+=s.length;return p;});",
        "const _w=(typeof _cw!=='undefined'&&_cw.length===chunks.length)?_cw:chunks.map(s=>Math.max(4,s.length));const _tot=_w.reduce((a,b)=>a+b,0)||1;let _acc=0;const _lead=Math.min(.03,0.18/Math.max(1,c.dur));c.parts=chunks.map((s,k)=>{const p={f:_lead+(1-_lead)*(_acc/_tot),h:html[k]};_acc+=_w[k];return p;});",
    )
    txt_new = txt_new.replace(
        "const pf=cl((f-f0)/Math.max(0.05,(f1-f0)*0.88));",
        "const pf=cl((f-f0)/Math.max(0.05,(f1-f0)*0.96));",
    )
    # Khóa cứng audio currentTime nếu trình duyệt buffer trễ và không cắt cụt đuôi clip
    txt_new = txt_new.replace(
        "if(seek&&Math.abs(vo.currentTime-off)>.3){try{vo.currentTime=off}catch(_){}}",
        "if((seek||(!vo.paused&&vo.readyState>=2))&&Math.abs(vo.currentTime-off)>.28){try{vo.currentTime=off}catch(_){}}",
    )
    txt_new = txt_new.replace("t<CUES[i].end-.02", "t<CUES[i].end")
    txt_new = txt_new.replace("off<CUES[idx].dur-.12", "off<CUES[idx].dur-.02")

    with open(html_path, "w", encoding="utf-8") as f:
        f.write(txt_new)
    print(f"Patched subtitles in {html_path}", flush=True)


def concat_wavs(wav_items, out_wav: str, lead_ms=LEAD_MS, gap_ms=TURN_GAP_MS, tail_ms=TAIL_MS):
    params = None
    chunks = []
    tail_pad = b""
    for i, wp in enumerate(wav_items):
        with wave.open(wp, "rb") as wf:
            if params is None:
                params = wf.getparams()
                lead_pad = int(params.framerate * lead_ms / 1000) * params.sampwidth * params.nchannels
                gap_pad = int(params.framerate * gap_ms / 1000) * params.sampwidth * params.nchannels
                tail_pad = b"\x00" * (int(params.framerate * tail_ms / 1000) * params.sampwidth * params.nchannels)
                chunks.append(b"\x00" * lead_pad)
            elif gap_ms > 0:
                chunks.append(b"\x00" * gap_pad)
            chunks.append(wf.readframes(wf.getnframes()))
    if tail_pad:
        chunks.append(tail_pad)
    with wave.open(out_wav, "wb") as wf:
        wf.setparams(params)
        wf.writeframes(b"".join(chunks))
    dur = (sum(len(c) for c in chunks) / (params.sampwidth * params.nchannels)) / float(params.framerate)
    return round(dur + 0.08, 2)


def wav_to_mp3(wav_path: str, mp3_path: str):
    subprocess.run(
        [
            FFMPEG, "-y", "-loglevel", "error", "-i", wav_path,
            "-af", "loudnorm=I=-14:TP=-1.5:LRA=9",
            "-ac", "1", "-ar", "24000", "-b:a", "64k", mp3_path,
        ],
        check=True,
    )
    os.remove(wav_path)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("lessons", nargs="+", type=int)
    ap.add_argument("--tram", default="deepseek")
    ap.add_argument("--phuc", default="Hải Đăng")
    args = ap.parse_args()

    from vieneu import Vieneu
    v = Vieneu()
    ref_ds = os.path.abspath(os.path.join(ROOT, "..", "..", "xstk", "video", "voices", "deepseek_tram.wav"))
    use_ds = args.tram.lower() == "deepseek" and os.path.exists(ref_ds)
    voices = {
        "Trâm": None if use_ds else v.get_preset_voice(args.tram),
        "Phúc": v.get_preset_voice(args.phuc),
    }
    print(f"Voices: Trâm={'DeepSeek clone (0-8s)' if use_ds else args.tram}, Phúc='{args.phuc}'", flush=True)

    for n in args.lessons:
        patch_html_subtitles(n)
        lesson_dir = os.path.join(ROOT, f"bai{n}-video")
        html_path = os.path.join(lesson_dir, f"buoi-{n}-video.html")
        audio_dir = os.path.join(lesson_dir, "audio", f"b{n}")
        os.makedirs(audio_dir, exist_ok=True)

        # Xóa mp3 cũ của bài để đồng bộ 100% với bản đối thoại mới
        for old_f in os.listdir(audio_dir):
            if old_f.endswith((".mp3", ".wav")):
                os.remove(os.path.join(audio_dir, old_f))

        txt = open(html_path, encoding="utf-8").read()
        mc = re.search(r"const CUES_SRC=\[\];[\s\S]*?(?=/\* ================= LÕI)", txt)
        if not mc:
            mc = re.search(r"const CUES_SRC=\[\];[\s\S]*?const CUES=", txt)
        cues = re.findall(r"\['([a-z0-9_]+)','(.*?)'\]", mc.group(0))
        print(f"\n=== BAI {n}: {len(cues)} dialogue cues -> {audio_dir} ===", flush=True)

        timings = []
        cursor = 0.0
        for idx, (cid, raw) in enumerate(cues, 1):
            turns = split_turns(raw)
            tmp_wavs = []
            for ti, (spk, seg_txt) in enumerate(turns):
                tw = os.path.join(audio_dir, f"_tmp_{cid}_{ti}.wav")
                if spk == "Trâm" and use_ds:
                    audio = v.infer(text=seg_txt, ref_audio=ref_ds, denoise=False, temperature=0.65)
                else:
                    audio = v.infer(text=seg_txt, voice=voices[spk])
                v.save(audio, tw)
                tmp_wavs.append(tw)

            full_wav = os.path.join(audio_dir, f"{cid}.wav")
            mp3_name = f"{cid}.mp3"
            mp3_path = os.path.join(audio_dir, mp3_name)
            dur = concat_wavs(tmp_wavs, full_wav)
            for tw in tmp_wavs:
                os.remove(tw)
            wav_to_mp3(full_wav, mp3_path)

            start = round(cursor, 2)
            end = round(start + dur, 2)
            timings.append({"id": cid, "file": mp3_name, "start": start, "end": end, "dur": dur})
            cursor = end + CUE_GAP_SEC

            if idx % 10 == 0 or idx == len(cues):
                print(f"  [B{n} {idx}/{len(cues)}] {cid} ({len(turns)} turns) dur={dur:.2f}s (total={end:.1f}s)", flush=True)

        data = {"total": round(cursor + 1.2, 2), "cues": timings}
        with open(os.path.join(audio_dir, "timings.json"), "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        with open(os.path.join(audio_dir, "timings.js"), "w", encoding="utf-8") as f:
            f.write(f"window.B{n}_TIMINGS=" + json.dumps(data, ensure_ascii=False) + ";\n")
        print(f"DONE BAI {n}: {len(timings)} clips, total={data['total']}s", flush=True)


if __name__ == "__main__":
    main()

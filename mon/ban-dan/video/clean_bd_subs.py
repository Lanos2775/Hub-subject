#!/usr/bin/env python3
"""Chỉ chỉnh sửa phụ đề (sub) trong buoi-5..9-video.html — KHÔNG đụng audio/giọng đọc.

- Đổi mọi phiên âm ký tự/đơn vị (en không, ka tê, xen-ti-mét, kenvin, gali asenua...) thành ký tự chuẩn (n₀, kT, cm, K, GaAs...).
- Đổi các số viết bằng chữ trong phụ đề thành chữ số chuẩn (300 K, 0,25 eV, 2,8×10¹⁹...).
- Vẫn ẩn các công thức/phương trình đầy đủ khỏi phụ đề.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.abspath(__file__))

# Ký tự ngắn cho phụ đề (không dùng chữ phiên âm tiếng Việt)
SUB_SYM_MAP = {
    "g(E)": "g(E)",
    "f(E)": "f(E)",
    "n₀": "n₀",
    "p₀": "p₀",
    "kT": "kT",
    "N_c": "N_c",
    "n_i": "n_i",
    "E_Fi": "E_Fi",
    "n_i²": "n_i²",
    "η_F": "η_F",
    "E_d": "E_d",
    "E_a": "E_a",
    "g": "g",
    "μ": "μ",
    "v_d": "v_d",
    "τ_c": "τ_c",
    "L": "L",
    "A": "A",
    "N_d": "N_d",
    "N_a": "N_a",
    "v_sat": "v_sat",
    "ℓ": "ℓ",
    "D": "D",
    "x": "x",
    "d": "d",
    "E_g": "E_g",
    "α_r": "α_r",
    "δn²": "δn²",
    "p_0": "p₀",
    "n_0": "n₀",
    "τ": "τ",
    "g′": "g′",
    "dx": "dx",
    "E": "E",
    "D′": "D′",
    "μ′": "μ′",
    "t_0": "t₀",
    "E_Fn": "E_Fn",
    "E_Fp": "E_Fp",
    "e": "e",
    "σ²": "σ²",
    "V_bi": "V_bi",
    "V_t": "V_t",
    "x_p": "x_p",
    "x_n": "x_n",
    "E_max": "E_max",
    "W": "W",
    "N": "N",
    "V_R": "V_R",
    "C": "C",
    "W²": "W²",
    "V_B": "V_B",
    "E_crit": "E_crit",
    "N_B": "N_B",
    "kT ln10 ≈ 0,0596 eV": "≈ 0,0596 eV",
    "g = 4": "g = 4",
    "E_g/kT": "E_g/kT",
    "T^(3/2)": "T^(3/2)",
    "T^(−3/2)": "T^(−3/2)",
    "V_T / L": "V_T/L",
    "V_bi + V_R": "V_bi + V_R",
}

# Bổ sung JS helper đổi số/phiên âm tiếng Việt trong phụ đề sang số & ký tự chuẩn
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
  const wr=(pat,to)=>new RegExp(B+'('+pat+')'+E,'gi');
  const nw='(?:không|một|mốt|hai|ba|bốn|tư|năm|lăm|sáu|bảy|tám|chín|mười|mươi|trăm|nghìn|ngàn)';
  const numP=`(${nw}(?:\\s+${nw}){0,4})`;
  // 1. mười mũ (trừ) Z -> 10^Z
  s=s.replace(new RegExp(B+'mười mũ (trừ )?(mười lăm|mười sáu|mười bảy|mười tám|mười chín|hai mươi|mười|hai|ba|bốn|năm|sáu|bảy|tám|chín|một)'+E,'gi'),(m,pre,neg,p)=>{
    const v=pInt(p);return v===null?m:pre+'10'+toSup((neg?'-':'')+v);
  });
  // 2. Số thập phân tiếng Việt: "không phẩy bảy mười ba" -> "0,713", "không phẩy hai lăm" -> "0,25"
  s=s.replace(new RegExp(B+numP+'\\s+phẩy\\s+((?:không|một|hai|ba|bốn|năm|lăm|sáu|bảy|tám|chín|mười|mươi|tư|mốt)(?:\\s+(?:không|một|hai|ba|bốn|năm|lăm|sáu|bảy|tám|chín|mười|mươi|tư|mốt)){0,3})'+E,'gi'),(m,pre,a,b)=>{
    const ia=pInt(a);if(ia===null)return m;
    const bt=b.trim().toLowerCase().split(/\s+/);
    let ds='';
    if(bt.length===1){const v=pInt(b);ds=v!==null?String(v):b;}
    else if(bt.length>=3&&D[bt[0]]!==undefined&&bt[1]==='mười'){
      const v=pInt(bt.slice(1).join(' '));ds=v!==null?(D[bt[0]]+String(v)):bt.map(x=>D[x]!==undefined?D[x]:x).join('');
    } else if(bt.includes('mươi')||bt.includes('mười')){
      const v=pInt(b);ds=v!==null?String(v):bt.map(x=>D[x]!==undefined?D[x]:x).join('');
    } else {
      ds=bt.map(x=>D[x]!==undefined?D[x]:x).join('');
    }
    return /^\d+$/.test(ds)?(pre+ia+','+ds):m;
  });
  // 3. "X nhân 10^Y" -> "X×10^Y"
  s=s.replace(new RegExp(B+'(\\d+(?:,\\d+)?|'+nw+'(?:\\s+'+nw+'){0,2})\\s+nhân\\s+(10[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+)','gi'),(m,pre,a,p10)=>{
    const v=/^\d/.test(a)?a:pInt(a);return v===null?m:(pre+v+'×'+p10);
  });
  // 4. Số nguyên trước đơn vị / từ đếm
  s=s.replace(new RegExp(B+numP+'(?=\\s*(?:kenvin|K\\b|xen-ti-mét|nano-mét|micro[\\s-]mét|micro[\\s-]giây|ăng-xtơ-rôm|mili electron vôn|electron vôn|vôn|ôm|giây|phần trăm|lần|độ|bậc|tau))','gi'),(m,pre,a)=>{
    const v=pInt(a);return v===null?m:(pre+v);
  });
  // 5. Số nguyên sau từ so sánh/ước lượng
  s=s.replace(new RegExp(B+'(cỡ|bằng|khoảng|còn|sau|gấp|hơn|dưới|trên|âm|cộng)\\s+'+numP+E,'gi'),(m,pre,kw,a)=>{
    const v=pInt(a);return v===null?m:(pre+kw+' '+v);
  });
  // 6. Đơn vị & ký hiệu phiên âm -> ký tự chuẩn (Unicode-safe)
  const rep=[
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
    ['vôn','V'],
    ['phần\\s+trăm','%'],
    ['gali\\s+asenua','GaAs'],
    ['géc-ma-ni','Ge'],
    ['lô-ga-rít','ln'],
    ['lôga','ln'],
    ['e\\s+ép\\s+i','E_Fi'],
    ['e\\s+ép\\s+en','E_Fn'],
    ['e\\s+ép\\s+pê','E_Fp'],
    ['e\\s+ép','E_F'],
    ['e\\s+gờ','E_g'],
    ['e\\s+xê','E_c'],
    ['e\\s+vê','E_v'],
    ['e\\s+tới\\s+hạn','E_crit'],
    ['en\\s+không','n₀'],
    ['pê\\s+không','p₀'],
    ['en\\s+xê','N_c'],
    ['en\\s+vê','N_v'],
    ['en\\s+đê','N_d'],
    ['en\\s+a','N_a'],
    ['en\\s+bê','N_B'],
    ['en\\s+i','n_i'],
    ['ka\\s+tê','kT'],
    ['vê\\s+bi','V_bi'],
    ['vê\\s+tê','V_t'],
    ['vê\\s+bê','V_B'],
    ['vê\\s+đê','v_d'],
    ['ê-sờ','ε'],
    ['tau','τ'],
    ['xích\\s+ma','σ'],
    ['muy','μ'],
  ];
  for(const [pat,to] of rep){
    s=s.replace(wr(pat,to),(m,pre)=>pre+to);
  }
  s=s.replace(/(\d)\s+%/g,'$1%');
  s=s.replace(/(\d)\s+×/g,'$1×');
  s=s.replace(/\s+([,.;:?!])/g,'$1');
  s=s.replace(/:\s*([.?!]|$)/g,'$1');
  s=s.replace(/\s{2,}/g,' ');
  return s.trim();
}"""


def patch_file(lesson: int):
    html_path = os.path.join(ROOT, f"bai{lesson}-video", f"buoi-{lesson}-video.html")
    txt = open(html_path, encoding="utf-8").read()

    sym_js = json.dumps(SUB_SYM_MAP, ensure_ascii=False)
    marker_start = "/*BD_SUB_CLEAN*/"
    new_block = (
        f"{marker_start}{JS_CLEAN_SUB}const _SM={sym_js};"
        "const fms=[];const sub=_cleanSub(raw.replace(/\\s*\\{([^|}]*)\\|[^}]*\\}\\s*/g,(m,f)=>_SM[f]?(' '+_SM[f]+' '):' ')"
        ".replace(/hàm Fermi–Dirac f\\(E\\)/g,'hàm Fermi–Dirac'));"
    )

    if marker_start in txt:
        # Thay thế toàn bộ block /*BD_SUB_CLEAN*/...; (tới hết câu lệnh const fms=...;)
        txt_new = re.sub(
            rf"{re.escape(marker_start)}.*?const fms=\[\];const sub=.*?;\s*(?=\n|CID\[)",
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

    if txt_new == txt:
        print(f"No change needed for {html_path}")
    else:
        with open(html_path, "w", encoding="utf-8") as f:
            f.write(txt_new)
        print(f"Updated clean subtitles in {html_path}")


if __name__ == "__main__":
    for n in [5, 6, 7, 8, 9]:
        patch_file(n)

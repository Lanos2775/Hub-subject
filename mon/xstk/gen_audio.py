#!/usr/bin/env python3
"""Sinh giọng đọc VieNeu TTS (Hải Đăng) cho các tuần XSTK, tự nén sang MP3 64kbps mono (nhẹ ~10x)."""
import json
import os
import re
import subprocess
import sys
import wave

import imageio_ffmpeg

BASE = os.path.dirname(os.path.abspath(__file__))
AUDIO_DIR = os.path.join(BASE, "audio")
DATA_AUDIO = os.path.join(BASE, "data-audio.js")
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
WEEKS = [int(x) for x in sys.argv[1:]] or [1, 2, 3, 4]


def clean_latex_expr(expr: str) -> str:
    s = expr
    s = s.replace(r"\{", " ").replace(r"\}", " ")
    s = re.sub(r"\\text\{([^}]*)\}", r" \1 ", s)
    s = re.sub(r"\\operatorname\{([^}]*)\}", r" \1 ", s)
    s = re.sub(r"\\texttt\{([^}]*)\}", r" \1 ", s)
    s = re.sub(r"\\frac\{([^}]*)\}\{([^}]*)\}", r" \1 phần \2 ", s)
    s = re.sub(r"\\dfrac\{([^}]*)\}\{([^}]*)\}", r" \1 phần \2 ", s)
    s = re.sub(r"\\binom\{([^}]*)\}\{([^}]*)\}", r" tổ hợp \1 chập \2 ", s)
    s = re.sub(r"\\sqrt\{([^}]*)\}", r" căn bậc hai của \1 ", s)
    s = re.sub(r"\\bar\{?([a-zA-Z])\}?", r" \1 trung bình ", s)
    s = re.sub(r"\\hat\{?([a-zA-Z])\}?", r" \1 mũ ", s)
    s = re.sub(r"\\overline\{([^}]*)\}", r" phần bù \1 ", s)
    latex_map = [
        (r"\leq", " nhỏ hơn hoặc bằng "), (r"\le", " nhỏ hơn hoặc bằng "),
        (r"\geq", " lớn hơn hoặc bằng "), (r"\ge", " lớn hơn hoặc bằng "),
        (r"\neq", " khác "), (r"\ne", " khác "),
        (r"\approx", " xấp xỉ "), (r"\sim", " theo phân phối "),
        (r"\mid", " khi biết "), (r"\cap", " giao "), (r"\cup", " hợp "),
        (r"\subset", " nằm trong "), (r"\in", " thuộc "),
        (r"\implies", " suy ra "), (r"\iff", " tương đương "),
        (r"\rightarrow", " suy ra "), (r"\to", " tới "),
        (r"\times", " nhân "), (r"\cdot", " nhân "), (r"\div", " chia "),
        (r"\pm", " cộng trừ "), (r"\sum", " tổng "), (r"\int", " tích phân "),
        (r"\infty", " vô cùng "), (r"\dots", " vân vân "), (r"\ldots", " vân vân "),
        (r"\qquad", " "), (r"\quad", " "), (r"\;", " "), (r"\,", " "), (r"\!", ""),
        (r"\%", " phần trăm "), (r"\{,\}", " phẩy "),
        (r"\Phi", " phi "), (r"\mu", " muy "), (r"\sigma", " sigma "),
        (r"\rho", " rô "), (r"\lambda", " lambda "), (r"\alpha", " alpha "),
        (r"\beta", " beta "), (r"\chi", " khi "), (r"\tau", " tô "), (r"\eta", " ê-ta "),
        (r"\max", " max "), (r"\min", " min "), (r"\ln", " logarit tự nhiên "),
        (r"\log", " log "), (r"\exp", " hàm mũ "), (r"\mathbb{E}", " E "),
        (r"\mathbb{P}", " P "), (r"\mathrm{Var}", " Var "), (r"\mathrm{Cov}", " Cov "),
        (r"\mathrm{SE}", " SE "), (r"\mathrm{SD}", " SD "),
        (r"^\ast", " sao "), (r"^*", " sao "), (r"^{*}", " sao "),
        ("^2", " bình phương "), ("^3", " lập phương "), ("^0", " mũ không "),
    ]
    for old, new in latex_map:
        s = s.replace(old, new)
    s = re.sub(r"\\[a-zA-Z]+", " ", s)
    s = s.replace("{", "").replace("}", "").replace("$", "").replace("^", " mũ ")
    return s


def clean_spoken(text: str) -> str:
    t = str(text or "")
    # 0. Chuyển toàn bộ công thức nội dòng $...$, backtick `...` và in đậm **...**
    t = re.sub(r"\$([^$]+)\$", lambda m: " " + clean_latex_expr(m.group(1)) + " ", t)
    t = t.replace("**2", " bình phương").replace("**3", " lập phương")
    t = t.replace("`", " ").replace("**", " ").replace("$", " ").replace("{", " ").replace("}", " ")
    # 1. Xóa ký tự xuống dòng/khoảng trắng thừa
    t = re.sub(r"\s+", " ", t).strip()

    # 2. Biểu thức Python & identifier phổ biến trước khi xử lý dấu chấm/gạch dưới
    py_map = [
        ("df.shape", "đê ép chấm shape"),
        ("df.dtypes", "đê ép chấm đê types"),
        ("df.head()", "đê ép chấm head"),
        ("df.groupby", "đê ép chấm group by"),
        ("df.loc", "đê ép chấm lốc"),
        ("df.", "đê ép chấm "),
        ("np.polyfit", "nờ pê chấm poly fit"),
        ("np.corrcoef", "nờ pê chấm corr coef"),
        ("np.median", "nờ pê chấm median"),
        ("np.mean", "nờ pê chấm mean"),
        ("np.ceil", "nờ pê chấm ceil"),
        ("np.sqrt", "nờ pê chấm căn bậc hai"),
        ("np.quantile", "nờ pê chấm quantile"),
        ("np.average", "nờ pê chấm average"),
        ("np.diff", "nờ pê chấm diff"),
        ("np.array", "nờ pê chấm array"),
        ("np.arange", "nờ pê chấm arange"),
        ("np.exp", "nờ pê chấm exp"),
        ("np.log", "nờ pê chấm log"),
        ("np.argmin", "nờ pê chấm arg min"),
        ("np.", "nờ pê chấm "),
        ("pd.crosstab", "pê đê chấm cross tab"),
        ("pd.", "pê đê chấm "),
        ("plt.ylim", "pê lờ tê chấm y lim"),
        ("plt.bar", "pê lờ tê chấm bar"),
        ("plt.scatter", "pê lờ tê chấm scatter"),
        ("plt.", "pê lờ tê chấm "),
        ("rng.choice", "rờ nờ gờ chấm choice"),
        ("rng.binomial", "rờ nờ gờ chấm binomial"),
        ("rng.permutation", "rờ nờ gờ chấm permutation"),
        ("rng.", "rờ nờ gờ chấm "),
        ("hypergeom.pmf", "hyper geom chấm p m f"),
        ("poisson.pmf", "poisson chấm p m f"),
        ("poisson.cdf", "poisson chấm c d f"),
        ("poisson.sf", "poisson chấm s f"),
        ("norm.cdf", "norm chấm c d f"),
        ("norm.sf", "norm chấm s f"),
        ("binom.cdf", "binom chấm c d f"),
        ("t.sf", "tê chấm s f"),
        ("t.ppf", "tê chấm p p f"),
        ("ddof=1", "bậc tự do hiệu chỉnh bằng 1"),
        ("ddof=0", "bậc tự do hiệu chỉnh bằng 0"),
        ("axis=1", "theo hàng"),
        ("axis=0", "theo cột"),
        ("replace=False", "không hoàn lại"),
        ("replace=True", "có hoàn lại"),
        (".is_unique", " chấm is unique"),
        (".nunique()", " số giá trị phân biệt"),
        (".sum()", " lấy tổng"),
        (".mean()", " lấy trung bình"),
        (".var(", " phương sai("),
        (".std(", " độ lệch chuẩn("),
        ("student_id", "mã sinh viên"),
        ("ma_pin", "mã pin"),
        ("ma_lop", "mã lớp"),
        ("nhiet_do", "nhiệt độ"),
        ("khoi_luong", "khối lượng"),
        ("thiet_bi", "thiết bị"),
        ("gian_lan", "gian lận"),
        ("tai_pham", "tái phạm"),
        ("dieu_tri", "điều trị"),
        ("nam_hoc", "năm học"),
        ("phuong_phap", "phương pháp"),
        ("n_cols", "số cột"),
        ("n_rows", "số hàng"),
        ("S_xx", "S x x"), ("S_xy", "S x y"), ("S_yy", "S y y"),
        ("NaN/null", "giá trị thiếu"), ("NaN", "giá trị thiếu"),
        ("missing/NaN", "giá trị thiếu"),
        ("int64", "số nguyên 64 bit"), ("float64", "số thực 64 bit"),
        ("object", "chuỗi ký tự"),
        ("Boolean", "đúng sai"),
        ("**2", " bình phương"), ("**3", " lập phương"),
        (" / ", " chia "), ("*", " nhân "), ("+", " cộng "),
    ]
    for old, new in py_map:
        t = t.replace(old, new)

    # 3. Ký hiệu Hy Lạp, chỉ số trên/dưới, thống kê
    sym_map = [
        ("°C", " độ C"), ("%", " phần trăm"),
        ("→", " suy ra "), ("⇒", " suy ra "), ("⇔", " tương đương "),
        ("≠", " khác "), ("≤", " nhỏ hơn hoặc bằng "), ("≥", " lớn hơn hoặc bằng "),
        ("==", " bằng "), ("=", " bằng "), ("<", " nhỏ hơn "), (">", " lớn hơn "),
        ("∩", " giao "), ("∪", " hợp "), ("±", " cộng trừ "),
        ("×", " nhân "), ("÷", " chia "), ("−", " trừ "),
        ("√", " căn bậc hai của "), ("≈", " xấp xỉ "),
        ("∑", "tổng "), ("∫", "tích phân "),
        ("x̄", "x trung bình"), ("ȳ", "y trung bình"), ("ŷ", "y mũ"), ("p̂", "p mũ"),
        ("χ²", "khi bình phương"), ("²", " bình phương"), ("³", " lập phương"),
        ("₀", " không"), ("₁", " một"), ("₂", " hai"), ("₃", " ba"), ("₄", " bốn"),
        ("ᵢ", " thứ i"), ("ⱼ", " thứ j"), ("ₙ", " thứ n"),
        ("μ", "muy"), ("σ", "sigma"), ("ρ", "rô"), ("Φ", "phi"),
        ("λ", "lambda"), ("α", "alpha"), ("β", "beta"), ("τ", "tô"), ("η", "ê-ta"),
        ("IQR", "I Q R"), ("OLS", "O L S"), ("SSE", "S S E"), ("RSS", "R S S"),
        ("TSS", "T S S"), ("RSE", "R S E"), ("RMSE", "R M S E"), ("CLT", "C L T"),
        ("ATE", "A T E"), ("ATT", "A T T"), ("ATC", "A T C"),
        ("PPV", "P P V"), ("PMF", "P M F"), ("PDF", "P D F"), ("CDF", "C D F"),
        ("SUTVA", "S U T V A"),
    ]
    for old, new in sym_map:
        t = t.replace(old, new)

    # 4. Chuyển phân số số/số thành "a phần b", gạch chéo giữa từ thành "hoặc"
    t = re.sub(r"(\d+)\s*/\s*(\d+)", r"\1 phần \2", t)
    t = re.sub(r"([a-zA-ZÀ-ỹ])\s*/\s*([a-zA-ZÀ-ỹ])", r"\1 hoặc \2", t)

    # 5. Dấu chấm giữa hai số (1.5 -> 1 phẩy 5), KHÔNG biến thành "chấm"!
    t = re.sub(r"(\d)\.(\d)", r"\1 phẩy \2", t)
    # Dấu chấm giữa chữ (thuộc tính code còn sót) -> " chấm "
    t = re.sub(r"([a-zA-Z])\.([a-zA-Z])", r"\1 chấm \2", t)

    # 6. Dấu gạch đứng | trong xác suất có điều kiện
    t = re.sub(r"P\(([^)|]+)\|([^)]+)\)", r"xác suất \1 khi biết \2", t)
    t = t.replace("|", " ").replace("_", " ").replace("&", " và ")
    t = re.sub(r"\s+", " ", t).strip()
    return t


def export_clips(weeks):
    js = r"""
global.window = {};
require('./data-bank.js');
require('./data-guides.js');
require('./data-explanations.js');
require('./data-theory.js');
const weeks = JSON.parse(process.argv[1]);
const P = window.XSTK_PORTAL, E = window.XSTK_EXPLANATIONS, G = window.XSTK_GUIDES, TH = window.XSTK_THEORY;
const fmt = v => typeof v === 'number' ? String(+v.toFixed(4)).replace('.', ',') : String(v);
const out = [];
for (const w of weeks) {
  let qnum = 0;
  P.filter(g => g.week === w).forEach(g => {
    const thKey = g.week + '.' + g.topic;
    (TH[thKey] || []).forEach((it, i) => {
      const hasTex = Array.isArray(it);
      const p = hasTex ? it[0] : it;
      out.push({ w, uid: thKey + '|theory|' + i, kind: hasTex ? 'formula' : 'theory', text: p });
    });
    g.items.forEach((it, pi) => {
      qnum++;
      const qid = w + '.' + qnum;
      out.push({ w, uid: qid + '|prime|0', kind: 'prime', text: it[0] });
      const gu = G(g, 'abcde'[pi], Array.isArray(it[1]) ? it[1] : null);
      let sIdx = 0;
      if (gu && gu.hint) {
        const htxt = gu.hint.lines ? gu.hint.lines.map(([c, p]) => c + ': ' + p).join('. ') : gu.hint.text;
        out.push({ w, uid: qid + '|solve|' + sIdx, kind: 'solve', text: htxt });
        sIdx++;
      }
      const x = E.get(qid);
      if (x) {
        if (x.principle) {
          out.push({ w, uid: qid + '|solve|' + sIdx, kind: 'solve', text: x.principle });
          sIdx++;
        }
        x.steps.forEach(st => {
          const hasTex = Array.isArray(st);
          const p = hasTex ? st[0] : st;
          out.push({ w, uid: qid + '|solve|' + sIdx, kind: hasTex ? 'formula' : 'solve', text: p });
          sIdx++;
        });
      }
      const ans = fmt(Array.isArray(it[1]) ? it[1][0] : it[1]);
      out.push({ w, uid: qid + '|solve|' + sIdx, kind: 'answer_intro', text: 'Đáp án đúng là ' + ans + '. Bây giờ bạn chọn đáp án nhé.' });
    });
  });
}
process.stdout.write(JSON.stringify(out));
"""
    res = subprocess.run(["node", "-e", js, json.dumps(weeks)], cwd=BASE, capture_output=True, text=True, check=True)
    return json.loads(res.stdout)


def prepend_silence(wav_path: str, lead_ms: int = 250):
    with wave.open(wav_path, "rb") as wf:
        params = wf.getparams()
        frames = wf.readframes(wf.getnframes())
    pad = int(params.framerate * lead_ms / 1000) * params.sampwidth * params.nchannels
    with wave.open(wav_path, "wb") as wf:
        wf.setparams(params)
        wf.writeframes(b"\x00" * pad + frames)


def wav_to_mp3(wav_path: str, mp3_path: str):
    subprocess.run(
        [FFMPEG, "-y", "-loglevel", "error", "-i", wav_path, "-ac", "1", "-ar", "24000", "-b:a", "64k", mp3_path],
        check=True,
    )
    os.remove(wav_path)


def save_mapping(mapping: dict):
    with open(DATA_AUDIO, "w", encoding="utf-8") as f:
        f.write("// Map giọng đọc VieNeu TTS (Hải Đăng, MP3 64kbps mono) theo uid của từng bước.\n")
        f.write("window.XSTK_AUDIO = " + json.dumps(mapping, ensure_ascii=False, indent=2) + ";\n")


def convert_existing_wavs(mapping: dict):
    wavs = sorted(f for f in os.listdir(AUDIO_DIR) if f.endswith(".wav"))
    if not wavs:
        return
    print(f"Converting {len(wavs)} existing WAVs to MP3...", flush=True)
    for wf in wavs:
        wp = os.path.join(AUDIO_DIR, wf)
        mf = wf[:-4] + ".mp3"
        mp = os.path.join(AUDIO_DIR, mf)
        try:
            wav_to_mp3(wp, mp)
        except Exception as exc:
            print(f"Convert ERR {wf}: {exc}", flush=True)
    # Cập nhật đường dẫn cũ .wav -> .mp3 trong mapping
    for k, val in list(mapping.items()):
        if isinstance(val, str) and val.endswith(".wav"):
            mp = val[:-4] + ".mp3"
            if os.path.exists(os.path.join(BASE, mp)):
                mapping[k] = mp
    save_mapping(mapping)


def main():
    from vieneu import Vieneu

    os.makedirs(AUDIO_DIR, exist_ok=True)
    mapping = {}
    if os.path.exists(DATA_AUDIO):
        raw = open(DATA_AUDIO, "r", encoding="utf-8").read()
        if "{" in raw and "}" in raw:
            mapping = json.loads(raw[raw.index("{") : raw.rindex("}") + 1])

    convert_existing_wavs(mapping)

    clips = export_clips(WEEKS)
    print(f"Target weeks {WEEKS}: {len(clips)} total clips", flush=True)

    v = Vieneu()
    voice = v.get_preset_voice("Hải Đăng")

    done = 0
    skipped = 0
    cur_w = None
    for i, c in enumerate(clips, 1):
        uid = c["uid"]
        base_name = uid.replace("|", "_").replace(".", "-")
        mp3_name = base_name + ".mp3"
        mp3_path = os.path.join(AUDIO_DIR, mp3_name)
        wav_path = os.path.join(AUDIO_DIR, base_name + ".wav")

        if os.path.exists(mp3_path) and os.path.getsize(mp3_path) > 1024:
            mapping[uid] = "audio/" + mp3_name
            skipped += 1
            continue

        spoken = clean_spoken(c["text"])

        try:
            audio = v.infer(text=spoken, voice=voice)
            v.save(audio, wav_path)
            prepend_silence(wav_path, 250)
            wav_to_mp3(wav_path, mp3_path)
            mapping[uid] = "audio/" + mp3_name
            done += 1
            if done % 15 == 0 or c["w"] != cur_w:
                cur_w = c["w"]
                save_mapping(mapping)
                print(f"[{i}/{len(clips)}] W{c['w']} saved {done} new (skipped {skipped}): {mp3_name}", flush=True)
        except Exception as exc:
            if os.path.exists(wav_path):
                os.remove(wav_path)
            print(f"ERR {uid}: {exc}", flush=True)

    save_mapping(mapping)
    print(f"FINISHED! new={done}, skipped={skipped}, total_mapped={len(mapping)}", flush=True)


if __name__ == "__main__":
    main()

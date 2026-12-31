#!/usr/bin/env python3
"""Sinh giọng đọc đối thoại (Trâm & Phúc) bằng VieNeu TTS local cho Triết học Bài 2 (B6).

- Trâm: DeepSeek clone (mon/xstk/video/voices/deepseek_tram.wav)
- Phúc: Hải Đăng (preset VieNeu)
- Chuẩn hóa phát âm thuật ngữ, tên riêng, số La Mã, năm, từ mượn sang tiếng Việt trôi chảy.
- Xuất MP3 64kbps mono 24kHz có khoảng lặng đầu/cuối tự nhiên + timings.json + timings.js.
"""
import json
import os
import re
import subprocess
import wave

import imageio_ffmpeg

ROOT = os.path.dirname(os.path.abspath(__file__))
HTML_PATH = os.path.join(ROOT, "triet-b2-mac-lenin-b6.html")
AUDIO_DIR = os.path.join(ROOT, "audio", "b2")
REF_DS = os.path.abspath(os.path.join(ROOT, "..", "..", "xstk", "video", "voices", "deepseek_tram.wav"))
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()

LEAD_MS = 180
TAIL_MS = 280
CUE_GAP_SEC = 0.28

# Thay thế chính xác (theo ranh giới từ/cụm) để TTS đọc trôi chảy thuật ngữ & tên riêng
PHONETIC_MAP = [
    ("Adam Smith", "A-đam Xmít"),
    ("Saint-Simon", "Xanh Xi-mông"),
    ("Feuerbach", "Phoi-ơ-bắc"),
    ("Ricardo", "Ri-các-đô"),
    ("Fourier", "Phu-ri-ê"),
    ("Silesia", "Xi-lê-di"),
    ("Hegel", "Hê-ghen"),
    ("Darwin", "Đác-uyn"),
    ("Newton", "Niu-tơn"),
    ("Lyon", "Li-ông"),
    ("TikTok", "tích tốc"),
    ("deadline", "đét-lai"),
    ("viral", "vai-rồ"),
    ("trend", "tren"),
    ("Mác – Lênin", "Mác, Lê-nin"),
    ("Mác–Lênin", "Mác, Lê-nin"),
    ("Ăngghen", "Ăng-ghen"),
    ("Lênin", "Lê-nin"),
    ("thế kỷ XIX", "thế kỷ mười chín"),
    ("năm 40", "năm bốn mươi"),
    ("1841", "một nghìn tám trăm bốn mươi mốt"),
    ("1844", "một nghìn tám trăm bốn mươi tư"),
    ("1848", "một nghìn tám trăm bốn mươi tám"),
    ("1895", "một nghìn tám trăm chín mươi lăm"),
]


def normalize_tts_text(text: str) -> str:
    s = text.strip()
    s = s.replace("“", "").replace("”", "").replace('"', "")
    s = s.replace("–", ", ").replace("—", ", ")
    for src, dst in PHONETIC_MAP:
        s = s.replace(src, dst)
    # Ngắt nghỉ tự nhiên sau dấu hai chấm giữa câu
    s = re.sub(r"\s*:\s*", ", ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def parse_speaker_text(raw: str):
    m = re.match(r"^\[\[(Trâm|Phúc):\]\]\s*(.*)$", raw.strip())
    if m:
        return m.group(1), m.group(2).strip()
    return "Phúc", re.sub(r"\[\[|\]\]", "", raw).strip()


def pad_wav(src_wav: str, dst_wav: str, lead_ms=LEAD_MS, tail_ms=TAIL_MS) -> float:
    with wave.open(src_wav, "rb") as w:
        params = w.getparams()
        fr = params.framerate
        sw = params.sampwidth
        ch = params.nchannels
        frames = w.readframes(w.getnframes())
    lead = b"\x00" * int(fr * lead_ms / 1000.0) * sw * ch
    tail = b"\x00" * int(fr * tail_ms / 1000.0) * sw * ch
    out_frames = lead + frames + tail
    with wave.open(dst_wav, "wb") as w:
        w.setparams(params)
        w.writeframes(out_frames)
    return len(out_frames) / float(fr * sw * ch)


def wav_to_mp3(src_wav: str, dst_mp3: str) -> None:
    subprocess.run(
        [
            FFMPEG, "-y", "-loglevel", "error",
            "-i", src_wav,
            "-ar", "24000", "-ac", "1",
            "-b:a", "64k",
            dst_mp3,
        ],
        check=True,
    )


def get_mp3_dur(mp3_path: str, fallback: float) -> float:
    tmp_wav = mp3_path + ".chk.wav"
    try:
        subprocess.run(
            [FFMPEG, "-y", "-loglevel", "error", "-i", mp3_path, tmp_wav],
            check=True,
        )
        with wave.open(tmp_wav, "rb") as w:
            return w.getnframes() / float(w.getframerate())
    except Exception:
        return fallback
    finally:
        if os.path.exists(tmp_wav):
            os.remove(tmp_wav)


def main():
    os.makedirs(AUDIO_DIR, exist_ok=True)
    for old_f in os.listdir(AUDIO_DIR):
        if old_f.endswith((".mp3", ".wav")):
            os.remove(os.path.join(AUDIO_DIR, old_f))

    html = open(HTML_PATH, encoding="utf-8").read()
    m = re.search(r"const CUES_SRC\s*=\s*\[(.*?)\];", html, re.S)
    if not m:
        raise RuntimeError("Không tìm thấy CUES_SRC trong HTML")
    cues = re.findall(r"\['(c\d+)',\s*'(.*?)'\]", m.group(1))
    print(f"=== TRIET B2 (B6): {len(cues)} cues -> {AUDIO_DIR} ===", flush=True)

    from vieneu import Vieneu
    v = Vieneu()
    use_ds = os.path.exists(REF_DS)
    voice_phuc = v.get_preset_voice("Hải Đăng")
    print(f"Voices: Trâm={'DeepSeek clone' if use_ds else 'preset'}, Phúc='Hải Đăng'", flush=True)

    timings = []
    cursor = 0.4
    for idx, (cid, raw) in enumerate(cues, 1):
        spk, disp_txt = parse_speaker_text(raw)
        tts_txt = normalize_tts_text(disp_txt)
        raw_wav = os.path.join(AUDIO_DIR, f"_raw_{cid}.wav")
        pad_path = os.path.join(AUDIO_DIR, f"_pad_{cid}.wav")
        mp3_name = f"{cid}.mp3"
        mp3_path = os.path.join(AUDIO_DIR, mp3_name)

        if spk == "Trâm" and use_ds:
            audio = v.infer(text=tts_txt, ref_audio=REF_DS, denoise=False, temperature=0.65)
        else:
            audio = v.infer(text=tts_txt, voice=voice_phuc)
        v.save(audio, raw_wav)

        dur_wav = pad_wav(raw_wav, pad_path)
        wav_to_mp3(pad_path, mp3_path)
        dur = round(get_mp3_dur(mp3_path, dur_wav), 3)

        os.remove(raw_wav)
        os.remove(pad_path)

        start = round(cursor, 3)
        end = round(start + dur, 3)
        timings.append({"id": cid, "file": mp3_name, "start": start, "end": end, "dur": dur})
        cursor = end + CUE_GAP_SEC

        if idx % 10 == 0 or idx == len(cues) or idx == 1:
            print(f"  [B2 {idx}/{len(cues)}] {cid} ({spk}) dur={dur:.2f}s | {tts_txt[:60]}", flush=True)

    data = {"total": round(cursor + 1.0, 2), "cues": timings}
    with open(os.path.join(AUDIO_DIR, "timings.json"), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    with open(os.path.join(AUDIO_DIR, "timings.js"), "w", encoding="utf-8") as f:
        f.write("window.TRIET_TIMINGS=" + json.dumps(data, ensure_ascii=False) + ";\n")
    print(f"DONE TRIET B2: {len(timings)} clips, total={data['total']}s", flush=True)


if __name__ == "__main__":
    main()

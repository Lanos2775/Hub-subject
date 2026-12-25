#!/usr/bin/env python3
"""Sinh giọng đọc đối thoại 2 nhân vật (Trâm & Phúc) bằng VieNeu TTS local cho video ngắn XSTK.

Cách dùng:
  /home/lanos/.venv-vieneu/bin/python mon/xstk/video/gen_xstk_b41.py xstk-t4-1.html b41 B41_TIMINGS
"""
import json
import os
import re
import subprocess
import sys
import wave

import imageio_ffmpeg

ROOT = os.path.dirname(os.path.abspath(__file__))
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
LEAD_MS = 200
TURN_GAP_MS = 220
TAIL_MS = 320
CUE_GAP_SEC = 0.25


def clean_spoken(text: str) -> str:
    # Bỏ marker đồng bộ cảnh ⟪...⟫
    t = re.sub(r"⟪[^⟫]*⟫", "", text)
    # Lấy phần đọc sau dấu | trong {§display|spoken} hoặc {display|spoken}
    t = re.sub(r"\{(?:§)?[^|}]*\|([^}]*)\}", r"\1", t)
    t = t.replace("[[", "").replace("]]", "")
    t = re.sub(r"\s+", " ", t).strip()
    return t


def split_turns(raw: str):
    parts = re.split(r"(\[\[(?:Trâm|Phúc):\]\])", raw)
    turns = []
    cur_spk = "Phúc"
    for p in parts:
        p = p.strip()
        if not p:
            continue
        m = re.match(r"^\[\[(Trâm|Phúc):\]\]$", p)
        if m:
            cur_spk = m.group(1)
            continue
        txt = clean_spoken(p)
        if txt:
            turns.append((cur_spk, txt))
    return turns


def concat_wavs(wav_items, out_wav: str):
    params = None
    chunks = []
    tail_pad = b""
    for wp in wav_items:
        with wave.open(wp, "rb") as wf:
            if params is None:
                params = wf.getparams()
                lead_pad = int(params.framerate * LEAD_MS / 1000) * params.sampwidth * params.nchannels
                gap_pad = int(params.framerate * TURN_GAP_MS / 1000) * params.sampwidth * params.nchannels
                tail_pad = b"\x00" * (int(params.framerate * TAIL_MS / 1000) * params.sampwidth * params.nchannels)
                chunks.append(b"\x00" * lead_pad)
            elif TURN_GAP_MS > 0:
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
    html_name = sys.argv[1] if len(sys.argv) > 1 else "xstk-t4-1.html"
    audio_key = sys.argv[2] if len(sys.argv) > 2 else "b41"
    global_name = sys.argv[3] if len(sys.argv) > 3 else "B41_TIMINGS"

    html_path = os.path.join(ROOT, html_name)
    audio_dir = os.path.join(ROOT, "audio", audio_key)
    os.makedirs(audio_dir, exist_ok=True)

    txt = open(html_path, encoding="utf-8").read()
    mc = re.search(r"CUES_SRC\.push\(([\s\S]*?)\);", txt)
    if not mc:
        raise RuntimeError(f"Không tìm thấy CUES_SRC.push trong {html_path}")
    cues = re.findall(r"\['([a-z0-9_]+)','(.*?)'\]", mc.group(1))
    print(f"=== {html_name}: {len(cues)} cues -> {audio_dir} ({global_name}) ===", flush=True)

    from vieneu import Vieneu
    v = Vieneu()
    ref_ds = os.path.join(ROOT, "voices", "deepseek_tram.wav")
    use_ds = os.path.exists(ref_ds)
    voice_tram = None if use_ds else v.get_preset_voice("Mai Anh")
    voice_phuc = v.get_preset_voice("Hải Đăng")
    print(f"Voices: Trâm={'DeepSeek clone (0-8s)' if use_ds else 'Mai Anh'}, Phúc='Hải Đăng'", flush=True)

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
                audio = v.infer(text=seg_txt, voice=voice_phuc if spk == "Phúc" else voice_tram)
            v.save(audio, tw)
            tmp_wavs.append(tw)

        full_wav = os.path.join(audio_dir, f"{cid}.wav")
        mp3_name = f"{cid}.mp3"
        mp3_path = os.path.join(audio_dir, mp3_name)
        dur = concat_wavs(tmp_wavs, full_wav)
        for tw in tmp_wavs:
            os.remove(tw)
        wav_to_mp3(full_wav, mp3_path)

        timings.append({"id": cid, "file": mp3_name, "start": round(cursor, 2), "dur": dur})
        print(f"  [{idx}/{len(cues)}] {cid}: {dur:.2f}s ({len(turns)} turns)", flush=True)
        cursor += dur + CUE_GAP_SEC

    total = round(cursor, 2)
    payload = {"total": total, "cues": timings}
    with open(os.path.join(audio_dir, "timings.json"), "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    with open(os.path.join(audio_dir, "timings.js"), "w", encoding="utf-8") as f:
        f.write(f"window.{global_name} = {json.dumps(payload, ensure_ascii=False)};\n")
    print(f"DONE! Total duration: {total:.2f}s ({total/60:.2f} min) -> timings.js", flush=True)


if __name__ == "__main__":
    main()

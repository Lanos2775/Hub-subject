#!/usr/bin/env python3
"""Batch-generate synced Vietnamese voiceover MP3s via edge-tts and report cue timings."""

import argparse
import asyncio
import json
import os
import sys
import edge_tts

DEFAULT_VOICE = "vi-VN-HoaiMyNeural"
FALLBACK_VOICE = "vi-VN-NamMinhNeural"
CBR_BYTES_PER_SEC = 48000 / 8  # edge-tts outputs 24kHz mono 48kbps MP3


async def synth_one(text: str, out_path: str, voice: str, rate: str) -> str:
    for attempt in range(7):
        try:
            comm = edge_tts.Communicate(text, voice, rate=rate, receive_timeout=25)
            await comm.save(out_path)
            if os.path.getsize(out_path) > 1024:
                return voice
        except Exception:
            if os.path.exists(out_path) and os.path.getsize(out_path) == 0:
                os.remove(out_path)
            if attempt == 6:
                raise
            await asyncio.sleep(2.0 * (attempt + 1))
    return voice


async def run(cues_path: str, out_dir: str, voice: str, rate: str, resume: bool = False) -> None:
    os.makedirs(out_dir, exist_ok=True)
    with open(cues_path, "r", encoding="utf-8") as f:
        cues = json.load(f)

    t_cursor = 0.0
    timeline = []
    active_voice = voice
    synthesized = []

    for idx, item in enumerate(cues, 1):
        cid = item.get("id") or f"cue{idx}"
        fn = f"{cid}.mp3"
        out_path = os.path.join(out_dir, fn)
        if resume and os.path.exists(out_path) and os.path.getsize(out_path) > 1024:
            synthesized.append((item, out_path, cid))
            continue
        await synth_one(item["text"], out_path, active_voice, rate)
        await asyncio.sleep(0.45)
        synthesized.append((item, out_path, cid))

    for item, out_path, cid in synthesized:
        fn = os.path.basename(out_path)
        dur = os.path.getsize(out_path) / CBR_BYTES_PER_SEC
        gap = float(item.get("gap", 0.14))
        start = round(t_cursor, 2)
        end = round(t_cursor + dur, 2)
        t_cursor = round(end + gap, 2)
        timeline.append({"id": cid, "file": fn, "start": start, "end": end, "dur": round(dur, 2)})
        print(f"{fn} ({active_voice}): start={start:.2f}s end={end:.2f}s dur={dur:.2f}s")

    print(f"TOTAL_DURATION={t_cursor:.2f}s")
    manifest_path = os.path.join(out_dir, "timings.json")
    with open(manifest_path, "w", encoding="utf-8") as f:
        json.dump({"total": round(t_cursor, 2), "cues": timeline}, f, ensure_ascii=False, indent=2)
    print(f"Wrote {manifest_path}")


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate synced edge-tts voiceover cues.")
    parser.add_argument("cues_json", help="JSON array of {id?, text, gap?}")
    parser.add_argument("out_dir", help="Output folder for .mp3 files and timings.json")
    parser.add_argument("--voice", default=DEFAULT_VOICE)
    parser.add_argument("--rate", default="+15%")
    parser.add_argument("--resume", action="store_true", help="Keep existing non-empty mp3 cues")
    args = parser.parse_args()
    asyncio.run(run(args.cues_json, args.out_dir, args.voice, args.rate, resume=args.resume))
    return 0


if __name__ == "__main__":
    sys.exit(main())

VIDEO BAI 10 - HUONG DAN
1. Mo buoi-11-video.html (thu muc phai co vendor/three.min.js). Chay duoc ngay voi thoi luong uoc tinh (~14:45), chua co giong.
2. Lam giong: dung audio/b11/cues.json (id + text) -> chay generate_tts.py cues.json audio/b11 (moi cue ra <id>.mp3 va timings.json).
3. Chay: python3 timings_to_js.py  -> tao audio/b11/timings.js, video tu dong canh lai hinh theo giong that.
4. Muon sua: sua file trong src/ roi python3 build.py.
Phim: Space = phat/dung, mui ten = tua.

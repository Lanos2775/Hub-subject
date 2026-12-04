VIDEO BAI 10 - HUONG DAN
1. Mo buoi-10-video.html (thu muc phai co vendor/three.min.js). Chay duoc ngay voi thoi luong uoc tinh (~14:45), chua co giong.
2. Lam giong: dung audio/b10/cues.json (id + text) -> chay generate_tts.py cues.json audio/b10 (moi cue ra <id>.mp3 va timings.json).
3. Chay: python3 timings_to_js.py  -> tao audio/b10/timings.js, video tu dong canh lai hinh theo giong that.
4. Muon sua: sua file trong src/ roi python3 build.py.
Phim: Space = phat/dung, mui ten = tua.

#!/usr/bin/env python3
"""Sinh giọng đọc VieNeu TTS (Hải Đăng) cho các video bán dẫn đã sửa (bài 5, 6, 7, 8).

- Chuyển mọi công thức `{formula|spoken}` sang tên vật lý tiếng Việt tự nhiên, ngắt nghỉ nhịp nhàng.
- Cập nhật `sub` trong HTML để bỏ công thức thô ở phụ đề (chỉ giữ tên tiếng Việt ngắn khi là danh từ trong câu).
- Xuất MP3 64kbps mono 24kHz (thêm 250ms khoảng lặng đầu) + timings.json + timings.js.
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
TARGET_LESSONS = [int(x) for x in sys.argv[1:] if x.isdigit()] or [5, 6, 7, 8]
GAP_SEC = 0.22  # khoảng nghỉ nhỏ giữa hai cue liên tiếp

# Ánh xạ khóa `formula` (phần trước dấu |) -> (lời_đọc_tên_vật_lý_nhịp_nhàng, phụ_đề_sạch)
# Nếu phụ_đề_sạch == "" thì sẽ bỏ hẳn công thức khỏi phụ đề (vì công thức đã hiện trên bảng/3D).
TOKEN_MAP = {
    # --- Bài 5: Nồng độ hạt dẫn cân bằng ---
    "g(E)": ("mật độ trạng thái theo năng lượng", "mật độ trạng thái"),
    "f(E)": ("hàm phân bố Fermi", "hàm Fermi"),
    "n(E) = g_c(E) · f_F(E)": (
        "mật độ electron ở mỗi mức năng lượng, bằng mật độ trạng thái dải dẫn, nhân với xác suất chiếm chỗ Fermi",
        "",
    ),
    "p(E) = g_v(E) · [1 − f_F(E)]": (
        "mật độ lỗ trống ở mỗi mức năng lượng, bằng mật độ trạng thái dải hóa trị, nhân với xác suất còn trống, tức một trừ hàm Fermi",
        "",
    ),
    "n₀": ("nồng độ electron cân bằng", "nồng độ electron cân bằng"),
    "p₀": ("nồng độ lỗ trống cân bằng", "nồng độ lỗ trống cân bằng"),
    "kT": ("năng lượng nhiệt", "năng lượng nhiệt"),
    "f ≈ e^(−(E−E_F)/kT)": (
        "xác suất chiếm chỗ xấp xỉ hàm mũ của âm, khoảng cách năng lượng tới mức Fermi, chia cho năng lượng nhiệt",
        "",
    ),
    "n₀ = N_c e^(−(E_c−E_F)/kT)": (
        "nồng độ electron cân bằng, bằng mật độ trạng thái hiệu dụng dải dẫn, nhân hàm mũ của âm, khoảng cách từ đáy dải dẫn đến mức Fermi, chia cho năng lượng nhiệt",
        "",
    ),
    "p₀ = N_v e^(−(E_F−E_v)/kT)": (
        "nồng độ lỗ trống cân bằng, bằng mật độ trạng thái hiệu dụng dải hóa trị, nhân hàm mũ của âm, khoảng cách từ mức Fermi đến đỉnh dải hóa trị, chia cho năng lượng nhiệt",
        "",
    ),
    "N_c": ("mật độ trạng thái hiệu dụng dải dẫn", "mật độ trạng thái hiệu dụng dải dẫn"),
    "N_c = 2(2π m* kT / h²)^(3/2)": (
        "mật độ trạng thái hiệu dụng dải dẫn, bằng hai nhân với căn bậc hai lập phương của, hai pi nhân khối lượng hiệu dụng, nhân năng lượng nhiệt, chia bình phương hằng số Planck",
        "",
    ),
    "n₀ = p₀ = n_i": (
        "nồng độ electron cân bằng, bằng nồng độ lỗ trống cân bằng, và bằng nồng độ hạt tải nội tại",
        "",
    ),
    "n₀p₀ = n_i² = N_c N_v e^(−E_g/kT)": (
        "tích nồng độ electron và lỗ trống cân bằng, bằng bình phương nồng độ nội tại, bằng tích mật độ trạng thái hiệu dụng hai dải, nhân hàm mũ của âm độ rộng vùng cấm, chia năng lượng nhiệt",
        "",
    ),
    "n_i = √(N_c N_v) · e^(−E_g/2kT)": (
        "nồng độ hạt tải nội tại, bằng căn bậc hai của tích mật độ trạng thái hiệu dụng hai dải, nhân hàm mũ của âm độ rộng vùng cấm, chia hai lần năng lượng nhiệt",
        "",
    ),
    "n_i": ("nồng độ hạt tải nội tại", "nồng độ nội tại"),
    "E_Fi": ("mức Fermi nội tại", "mức Fermi nội tại"),
    "E_Fi − E_mid = ½ kT ln(N_v/N_c) = ¾ kT ln(m_p*/m_n*)": (
        "độ lệch của mức Fermi nội tại so với chính giữa vùng cấm, bằng nửa năng lượng nhiệt, nhân lô-ga-rít tự nhiên của tỉ số mật độ trạng thái dải hóa trị trên dải dẫn, hay ba phần tư năng lượng nhiệt, nhân lô-ga-rít tỉ số khối lượng hiệu dụng lỗ trống trên electron",
        "",
    ),

    # --- Bài 6: Bán dẫn pha tạp & suy biến ---
    "n₀ = n_i e^((E_F−E_Fi)/kT)": (
        "nồng độ electron cân bằng, bằng nồng độ nội tại, nhân hàm mũ của độ chênh từ mức Fermi nội tại lên mức Fermi, chia năng lượng nhiệt",
        "",
    ),
    "p₀ = n_i e^(−(E_F−E_Fi)/kT)": (
        "nồng độ lỗ trống cân bằng, bằng nồng độ nội tại, nhân hàm mũ của âm, độ chênh từ mức Fermi nội tại lên mức Fermi, chia năng lượng nhiệt",
        "",
    ),
    "kT ln10 ≈ 0,0596 eV": (
        "năng lượng nhiệt nhân lô-ga-rít tự nhiên của mười, xấp xỉ không phẩy không năm chín sáu electron vôn",
        "khoảng 0,0596 eV",
    ),
    "n₀p₀ = n_i²": (
        "tích nồng độ electron và lỗ trống cân bằng, bằng bình phương nồng độ nội tại",
        "",
    ),
    "n_i²": ("bình phương nồng độ nội tại", "bình phương nồng độ nội tại"),
    "N_d + n_i": ("tổng nồng độ donor và nồng độ nội tại", "nồng độ donor cộng nội tại"),
    "n₀ = (2/√π) N_c F_½(η_F)": (
        "nồng độ electron cân bằng, bằng hai chia căn pi, nhân mật độ trạng thái hiệu dụng dải dẫn, nhân tích phân Fermi bậc một phần hai",
        "",
    ),
    "η_F": ("mức Fermi quy đổi", "mức Fermi quy đổi"),
    "n₀p₀": ("tích nồng độ electron và lỗ trống cân bằng", "tích nồng độ hai loại hạt"),
    "E_d": ("mức năng lượng donor", "mức donor"),
    "E_a": ("mức năng lượng acceptor", "mức acceptor"),
    "n_d = N_d / [1 + ½ e^((E_d−E_F)/kT)]": (
        "nồng độ electron còn kẹt trên donor, bằng nồng độ donor, chia cho một cộng nửa, hàm mũ của hiệu mức donor trừ mức Fermi, chia năng lượng nhiệt",
        "",
    ),
    "g": ("hệ số suy biến", "hệ số suy biến"),
    "g = 4": ("hệ số suy biến bằng bốn", "hệ số suy biến bằng 4"),
    "N_c/(2N_d) · e^(−(E_c−E_d)/kT)": (
        "tỉ số mật độ trạng thái hiệu dụng dải dẫn, chia hai lần nồng độ donor, nhân hàm mũ của âm năng lượng ion hóa, chia năng lượng nhiệt",
        "",
    ),
    "n₀ ≈ N_d": ("nồng độ electron cân bằng, xấp xỉ bằng nồng độ donor", ""),
    "n₀ + N_a⁻ = p₀ + N_d⁺": (
        "tổng nồng độ electron tự do và ion acceptor âm, bằng tổng nồng độ lỗ trống và ion donor dương",
        "",
    ),
    "p₀ = n_i²/n₀": (
        "nồng độ lỗ trống cân bằng, bằng bình phương nồng độ nội tại, chia cho nồng độ electron cân bằng",
        "",
    ),
    "n₀ = (N_d−N_a)/2 + √[((N_d−N_a)/2)² + n_i²]": (
        "nồng độ electron cân bằng, bằng nửa hiệu nồng độ donor trừ acceptor, cộng căn bậc hai của, bình phương nửa hiệu đó, cộng bình phương nồng độ nội tại",
        "",
    ),
    "N_d − N_a": ("hiệu nồng độ donor trừ acceptor", "hiệu nồng độ donor trừ acceptor"),
    "n₀ ≈ N_d − N_a": (
        "nồng độ electron cân bằng, xấp xỉ bằng hiệu nồng độ donor trừ acceptor",
        "",
    ),
    "E_c − E_F = kT ln(N_c/n₀) ≈ kT ln[N_c/(N_d−N_a)]": (
        "khoảng cách từ đáy dải dẫn đến mức Fermi, bằng năng lượng nhiệt, nhân lô-ga-rít tự nhiên của mật độ trạng thái hiệu dụng dải dẫn, chia cho hiệu nồng độ donor trừ acceptor",
        "",
    ),
    "E_F − E_v = kT ln[N_v/(N_a−N_d)]": (
        "khoảng cách từ mức Fermi đến đỉnh dải hóa trị, bằng năng lượng nhiệt, nhân lô-ga-rít tự nhiên của mật độ trạng thái hiệu dụng dải hóa trị, chia cho hiệu nồng độ acceptor trừ donor",
        "",
    ),
    "T^(3/2)": ("nhiệt độ lũy thừa ba phần hai", "nhiệt độ mũ ba phần hai"),
    "n_i ≪ N_d−N_a": (
        "nồng độ nội tại nhỏ hơn rất nhiều, so với hiệu nồng độ donor trừ acceptor",
        "",
    ),
    "n_i ≫ N_d−N_a": (
        "nồng độ nội tại lớn hơn rất nhiều, so với hiệu nồng độ donor trừ acceptor",
        "",
    ),
    "qV_bi = kT ln(N_d N_a / n_i²)": (
        "chiều cao hàng rào thế tiếp giáp p–n, bằng năng lượng nhiệt, nhân lô-ga-rít tự nhiên của tích nồng độ donor và acceptor, chia bình phương nồng độ nội tại",
        "",
    ),

    # --- Bài 7: Hiện tượng vận chuyển (Trôi, Khuếch tán, Einstein, Hall) ---
    "qE": ("lực điện trường", "lực điện trường"),
    "v_d = μE": ("vận tốc trôi, bằng độ linh động nhân với điện trường", ""),
    "μ": ("độ linh động", "độ linh động"),
    "v_d": ("vận tốc trôi", "vận tốc trôi"),
    "J = ρ v_d": ("mật độ dòng điện, bằng mật độ điện tích nhân với vận tốc trôi", ""),
    "J = q(nμ_n + pμ_p)E": (
        "mật độ dòng điện trôi, bằng điện tích nguyên tố, nhân tổng độ dẫn góp từ electron và lỗ trống, rồi nhân với điện trường",
        "",
    ),
    "v_d = (e τ_c / m*) E": (
        "vận tốc trôi, bằng điện tích nguyên tố, nhân thời gian trung bình giữa hai va chạm, chia khối lượng hiệu dụng, rồi nhân điện trường",
        "",
    ),
    "μ = e τ_c / m*": (
        "độ linh động, bằng điện tích nguyên tố, nhân thời gian giữa hai va chạm, chia khối lượng hiệu dụng",
        "",
    ),
    "τ_c": ("thời gian trung bình giữa hai va chạm", "thời gian giữa hai va chạm"),
    "T^(−3/2)": ("tỉ lệ nghịch nhiệt độ lũy thừa ba phần hai", "tỉ lệ nghịch nhiệt độ"),
    "μ_I ∝ T^(3/2) / N_I": (
        "độ linh động do tán xạ ion, tỉ lệ thuận với nhiệt độ mũ ba phần hai, và tỉ lệ nghịch với nồng độ tạp ion hóa",
        "",
    ),
    "1/μ = 1/μ_L + 1/μ_I": (
        "nghịch đảo độ linh động tổng, bằng nghịch đảo độ linh động tán xạ mạng, cộng nghịch đảo độ linh động tán xạ ion",
        "",
    ),
    "σ = q(nμ_n + pμ_p)": (
        "độ dẫn điện, bằng điện tích nguyên tố, nhân tổng tích nồng độ với độ linh động của electron và lỗ trống",
        "",
    ),
    "J = σE": ("mật độ dòng điện, bằng độ dẫn điện nhân với điện trường", ""),
    "ρ = 1/σ": ("điện trở suất, bằng nghịch đảo độ dẫn điện", ""),
    "L": ("chiều dài mẫu", "chiều dài mẫu"),
    "A": ("tiết diện ngang", "tiết diện ngang"),
    "E = V/L": ("điện trường, bằng hiệu điện thế chia cho chiều dài mẫu", ""),
    "I = σEA": (
        "cường độ dòng điện, bằng độ dẫn điện, nhân điện trường, nhân tiết diện ngang",
        "",
    ),
    "R = ρL/A": (
        "điện trở, bằng điện trở suất, nhân chiều dài mẫu, chia tiết diện ngang",
        "",
    ),
    "n = p = n_i": (
        "nồng độ electron bằng nồng độ lỗ trống, và bằng nồng độ nội tại",
        "",
    ),
    "σ ≈ q N_d μ_n": (
        "độ dẫn điện xấp xỉ bằng điện tích nguyên tố, nhân nồng độ donor, nhân độ linh động electron",
        "",
    ),
    "N_d": ("nồng độ donor", "nồng độ donor"),
    "μE": ("độ linh động nhân điện trường", "tích độ linh động và điện trường"),
    "v_d = μ_0 E / (1 + (μ_0 E / v_sat)^n)^(1/n)": (
        "vận tốc trôi thực tế, bằng độ linh động trường yếu nhân điện trường, chia cho căn bậc n của, một cộng lũy thừa bậc n tỉ số giữa vận tốc tuyến tính và vận tốc bão hòa",
        "",
    ),
    "v_sat": ("vận tốc bão hòa", "vận tốc bão hòa"),
    "ℓ": ("quãng đường tự do trung bình", "quãng đường tự do trung bình"),
    "F = −D dn/dx": (
        "dòng khuếch tán hạt, bằng trừ hệ số khuếch tán, nhân độ dốc nồng độ theo vị trí",
        "",
    ),
    "D = v_th ℓ": (
        "hệ số khuếch tán, bằng vận tốc nhiệt nhân quãng đường tự do trung bình",
        "",
    ),
    "J_p = −q D_p dp/dx": (
        "mật độ dòng khuếch tán lỗ trống, bằng trừ điện tích nguyên tố, nhân hệ số khuếch tán lỗ trống, nhân độ dốc nồng độ lỗ trống theo vị trí",
        "",
    ),
    "J_n = +q D_n dn/dx": (
        "mật độ dòng khuếch tán electron, bằng cộng điện tích nguyên tố, nhân hệ số khuếch tán electron, nhân độ dốc nồng độ electron theo vị trí",
        "",
    ),
    "e^(−x/L)": ("hàm mũ tắt dần theo khoảng cách chia độ dài đặc trưng", ""),
    "n ≈ N_d": ("nồng độ electron xấp xỉ bằng nồng độ donor", ""),
    "E = −(kT/q)(1/N_d) dN_d/dx": (
        "điện trường nội tại, bằng trừ điện áp nhiệt, nhân độ dốc tương đối của nồng độ donor theo vị trí",
        "",
    ),
    "D_n/μ_n = kT/q": (
        "tỉ số giữa hệ số khuếch tán và độ linh động electron, bằng năng lượng nhiệt chia điện tích nguyên tố",
        "",
    ),
    "D/μ = kT/q = V_T": (
        "hệ thức Einstein: tỉ số hệ số khuếch tán trên độ linh động, bằng điện áp nhiệt",
        "",
    ),
    "D": ("hệ số khuếch tán", "hệ số khuếch tán"),
    "E_F − E_Fi = kT ln(N_d / n_i)": (
        "độ chênh mức Fermi so với mức nội tại, bằng năng lượng nhiệt, nhân lô-ga-rít tự nhiên của tỉ số nồng độ donor trên nồng độ nội tại",
        "",
    ),
    "x": ("vị trí", "vị trí"),
    "E = −V_T (1/N_d) dN_d/dx": (
        "điện trường nội tại, bằng trừ điện áp nhiệt, nhân độ dốc tương đối của nồng độ pha tạp theo vị trí",
        "",
    ),
    "V_T / L": ("điện áp nhiệt chia chiều dài mẫu", "điện áp nhiệt chia chiều dài"),
    "V_H = v_d B W": (
        "điện áp Hall, bằng vận tốc trôi, nhân từ trường, nhân chiều rộng mẫu",
        "",
    ),
    "V_H = I B / (q p d)": (
        "điện áp Hall, bằng cường độ dòng điện nhân từ trường, chia cho tích điện tích nguyên tố, nồng độ lỗ trống, và bề dày mẫu",
        "",
    ),
    "R_H = V_H d / (I B)": (
        "hệ số Hall, bằng điện áp Hall nhân bề dày mẫu, chia cho tích cường độ dòng và từ trường",
        "",
    ),
    "qp": ("mật độ điện tích lỗ trống", "điện tích lỗ trống"),
    "qn": ("mật độ điện tích electron", "điện tích electron"),
    "d": ("bề dày mẫu", "bề dày mẫu"),

    # --- Bài 8: Hạt tải dư không cân bằng ---
    "E_g": ("năng lượng vùng cấm", "năng lượng vùng cấm"),
    "n_0 p_0 = n_i²": (
        "tích nồng độ electron và lỗ trống cân bằng, bằng bình phương nồng độ nội tại",
        "",
    ),
    "δn = δp": ("nồng độ electron dư bằng nồng độ lỗ trống dư", ""),
    "n = n_0 + δn": (
        "nồng độ electron tổng, bằng nồng độ cân bằng cộng nồng độ electron dư",
        "",
    ),
    "p = p_0 + δp": (
        "nồng độ lỗ trống tổng, bằng nồng độ cân bằng cộng nồng độ lỗ trống dư",
        "",
    ),
    "n p": ("tích nồng độ electron và lỗ trống", "tích nồng độ hai loại hạt"),
    "dn/dt = α_r (n_i² − n p)": (
        "tốc độ thay đổi nồng độ electron theo thời gian, bằng hệ số tái hợp, nhân với hiệu giữa bình phương nồng độ nội tại, và tích nồng độ electron với lỗ trống",
        "",
    ),
    "α_r": ("hệ số tái hợp", "hệ số tái hợp"),
    "δn²": ("bình phương nồng độ hạt dư", "bình phương nồng độ hạt dư"),
    "δn ≪ p_0": ("nồng độ hạt dư nhỏ hơn rất nhiều so với nồng độ lỗ trống cân bằng", ""),
    "p_0": ("nồng độ lỗ trống cân bằng", "nồng độ lỗ trống cân bằng"),
    "n_0": ("nồng độ electron cân bằng", "nồng độ electron cân bằng"),
    "δn(t) = δn(0) e^(−t/τ)": (
        "nồng độ electron dư theo thời gian, giảm theo hàm mũ từ giá trị ban đầu, với hằng số thời gian là thời gian sống hạt tải",
        "",
    ),
    "τ_n0 = 1/(α_r p_0)": (
        "thời gian sống electron thiểu số, bằng nghịch đảo của tích hệ số tái hợp và nồng độ lỗ trống cân bằng",
        "",
    ),
    "τ": ("thời gian sống hạt tải", "thời gian sống"),
    "τ_p0 = 1/(α_r n_0)": (
        "thời gian sống lỗ trống thiểu số, bằng nghịch đảo của tích hệ số tái hợp và nồng độ electron cân bằng",
        "",
    ),
    "R′ = δn/τ": ("tốc độ tái hợp ròng, bằng nồng độ hạt dư chia thời gian sống", ""),
    "g′": ("tốc độ sinh hạt dư", "tốc độ sinh hạt dư"),
    "δn = g′τ": ("nồng độ hạt dư ổn định, bằng tốc độ sinh nhân thời gian sống", ""),
    "dx": ("bề dày lát mỏng", "bề dày lát mỏng"),
    "F(x)": ("dòng hạt đi vào lát", "dòng hạt đi vào"),
    "F(x+dx)": ("dòng hạt đi ra khỏi lát", "dòng hạt đi ra"),
    "∂p/∂t = −∂F/∂x + g − R": (
        "tốc độ thay đổi nồng độ lỗ trống theo thời gian, bằng trừ độ thay đổi dòng hạt theo vị trí, cộng tốc độ sinh, trừ tốc độ tái hợp",
        "",
    ),
    "E": ("điện trường", "điện trường"),
    "∂E/∂x = e(δp − δn)/ε": (
        "độ thay đổi điện trường theo vị trí, bằng điện tích nguyên tố, nhân độ chênh giữa lỗ trống dư và electron dư, chia độ điện thẩm của bán dẫn",
        "",
    ),
    "e/ε": ("tỉ số điện tích nguyên tố trên độ điện thẩm", "điện tích trên độ điện thẩm"),
    "δn ≈ δp": ("nồng độ electron dư xấp xỉ bằng nồng độ lỗ trống dư", ""),
    "μ_n n": ("tích độ linh động và nồng độ electron", "phần dẫn electron"),
    "μ_p p": ("tích độ linh động và nồng độ lỗ trống", "phần dẫn lỗ trống"),
    "D′": ("hệ số khuếch tán lưỡng cực", "hệ số khuếch tán lưỡng cực"),
    "μ′": ("độ linh động lưỡng cực", "độ linh động lưỡng cực"),
    "D′ ≈ D_n": ("hệ số khuếch tán lưỡng cực xấp xỉ hệ số khuếch tán electron", ""),
    "μ′ ≈ μ_n": ("độ linh động lưỡng cực xấp xỉ độ linh động electron", ""),
    "μ′ ≈ −μ_p": ("độ linh động lưỡng cực xấp xỉ trừ độ linh động lỗ trống", ""),
    "g′τ": ("tích tốc độ sinh và thời gian sống", "tích tốc độ sinh và thời gian sống"),
    "L = √(D_n τ_n0)": (
        "độ dài khuếch tán, bằng căn bậc hai của tích hệ số khuếch tán và thời gian sống electron thiểu số",
        "",
    ),
    "δn(x) = δn_0 e^(−x/L)": (
        "nồng độ electron dư theo vị trí, giảm theo hàm mũ từ giá trị tại bề mặt, theo khoảng cách chia độ dài khuếch tán",
        "",
    ),
    "N e^(−t/τ)": ("số lượng hạt giảm dần theo hàm mũ theo thời gian sống", ""),
    "τ_d = ε/σ": ("thời gian hồi phục điện môi, bằng độ điện thẩm chia độ dẫn điện", ""),
    "x − μ_p E t": ("vị trí trừ quãng đường trôi của lỗ trống", ""),
    "μ_p E": ("vận tốc trôi lỗ trống", "vận tốc trôi lỗ trống"),
    "t_0": ("thời gian trôi", "thời gian trôi"),
    "μ_p = d/(E t_0)": (
        "độ linh động lỗ trống, bằng khoảng cách giữa hai đầu dò, chia cho tích điện trường và thời gian trôi",
        "",
    ),
    "D_p = (μ_p E)² (Δt)² / (16 t_0)": (
        "hệ số khuếch tán lỗ trống, bằng bình phương vận tốc trôi, nhân bình phương bề rộng xung thời gian, chia mười sáu lần thời gian trôi",
        "",
    ),
    "τ = (t_02 − t_01)/ln(A_1/A_2)": (
        "thời gian sống, bằng hiệu hai thời gian trôi, chia cho lô-ga-rít tự nhiên của tỉ số hai diện tích xung",
        "",
    ),
    "n p ≠ n_i²": (
        "tích nồng độ electron và lỗ trống, không còn bằng bình phương nồng độ nội tại",
        "",
    ),
    "E_Fn": ("mức Fermi giả cho electron", "mức Fermi giả electron"),
    "E_Fp": ("mức Fermi giả cho lỗ trống", "mức Fermi giả lỗ trống"),
    "n p = n_i² e^((E_Fn − E_Fp)/kT)": (
        "tích nồng độ electron và lỗ trống, bằng bình phương nồng độ nội tại, nhân hàm mũ của hiệu hai mức Fermi giả, chia cho năng lượng nhiệt",
        "",
    ),

    # --- Bổ sung n-cues (Bài 5–8) & Bài 9: Tiếp giáp p-n ---
    "E_g/kT": ("tỉ số độ rộng vùng cấm trên năng lượng nhiệt", "tỉ số vùng cấm trên năng lượng nhiệt"),
    "e": ("điện tích nguyên tố", "điện tích nguyên tố"),
    "e^(−ΔE/kT)": ("hàm mũ của âm độ chênh năng lượng chia năng lượng nhiệt", ""),
    "n p = n_i²": ("tích nồng độ electron và lỗ trống, bằng bình phương nồng độ nội tại", ""),
    "ε/m*": ("tỉ số độ điện thẩm trên khối lượng hiệu dụng", "độ điện thẩm trên khối lượng hiệu dụng"),
    "ε²/m*": ("bình phương độ điện thẩm chia khối lượng hiệu dụng", "độ điện thẩm bình phương trên khối lượng hiệu dụng"),
    "a τ_c": ("gia tốc nhân thời gian giữa hai va chạm", "tích gia tốc và thời gian va chạm"),
    "σ² = 2Dt": ("bình phương độ lệch chuẩn vị trí, bằng hai lần hệ số khuếch tán nhân thời gian", ""),
    "D ≈ ℓ²/τ_c": ("hệ số khuếch tán, xấp xỉ bình phương quãng đường tự do trung bình chia thời gian giữa hai va chạm", ""),
    "σ²": ("bình phương độ lệch chuẩn", "phương sai vị trí"),
    "D / μ = kT / q": ("hệ thức Einstein: tỉ số hệ số khuếch tán trên độ linh động, bằng năng lượng nhiệt chia điện tích nguyên tố", ""),
    "L = √(Dτ)": ("độ dài khuếch tán, bằng căn bậc hai của tích hệ số khuếch tán và thời gian sống", ""),
    "V_bi": ("thế tiếp xúc nội tại", "thế tiếp xúc"),
    "V_t": ("điện áp nhiệt", "điện áp nhiệt"),
    "N_a": ("nồng độ acceptor", "nồng độ acceptor"),
    "V_bi = V_t ln(N_a N_d / n_i²)": (
        "thế tiếp xúc nội tại, bằng điện áp nhiệt, nhân lô-ga-rít tự nhiên của tích nồng độ acceptor và donor, chia bình phương nồng độ nội tại",
        "",
    ),
    "N_a x_p = N_d x_n": (
        "điều kiện trung hòa điện tích: tích nồng độ acceptor với bề rộng vùng nghèo phía p, bằng tích nồng độ donor với bề rộng vùng nghèo phía n",
        "",
    ),
    "x_p": ("bề rộng vùng nghèo phía p", "bề rộng vùng nghèo phía p"),
    "x_n": ("bề rộng vùng nghèo phía n", "bề rộng vùng nghèo phía n"),
    "E_max": ("cường độ điện trường cực đại", "điện trường cực đại"),
    "W": ("bề rộng vùng nghèo", "bề rộng vùng nghèo"),
    "N·W²": ("tích nồng độ pha tạp với bình phương bề rộng vùng nghèo", ""),
    "N": ("nồng độ pha tạp", "nồng độ pha tạp"),
    "W = √(2εV/eN)": (
        "bề rộng vùng nghèo, bằng căn bậc hai của hai lần độ điện thẩm nhân điện áp, chia cho tích điện tích nguyên tố và nồng độ pha tạp",
        "",
    ),
    "V_R": ("điện áp phân cực ngược", "điện áp ngược"),
    "V_bi + V_R": ("tổng thế tiếp xúc và điện áp ngược", "tổng thế tiếp xúc và điện áp ngược"),
    "C": ("điện dung tiếp giáp", "điện dung"),
    "W²": ("bình phương bề rộng vùng nghèo", "bình phương bề rộng vùng nghèo"),
    "V_B": ("điện áp đánh thủng", "điện áp đánh thủng"),
    "E_crit": ("điện trường tới hạn", "điện trường tới hạn"),
    "N_B": ("nồng độ pha tạp phía nhẹ", "nồng độ pha tạp phía nhẹ"),
    "V_B = εE_crit²/2eN": (
        "điện áp đánh thủng, bằng độ điện thẩm nhân bình phương điện trường tới hạn, chia cho hai lần điện tích nguyên tố nhân nồng độ pha tạp",
        "",
    ),
}

# Chuẩn hóa thêm các cách đọc ký hiệu từng chữ cái còn sót ở ngoài cặp {...}
PLAIN_REPL = [
    (r"\ben không\b", "nồng độ electron cân bằng"),
    (r"\bpê không\b", "nồng độ lỗ trống cân bằng"),
    (r"\ben xê\b", "mật độ trạng thái hiệu dụng dải dẫn"),
    (r"\ben vê\b", "mật độ trạng thái hiệu dụng dải hóa trị"),
    (r"\ben i\b", "nồng độ nội tại"),
    (r"\ben đê\b", "nồng độ donor"),
    (r"\ben a\b", "nồng độ acceptor"),
    (r"\bka tê\b", "năng lượng nhiệt"),
    (r"\be gờ\b", "năng lượng vùng cấm"),
    (r"\be ép i\b", "mức Fermi nội tại"),
    (r"\be ép en\b", "mức Fermi giả electron"),
    (r"\be ép pê\b", "mức Fermi giả lỗ trống"),
    (r"\be ép\b", "mức Fermi"),
    (r"\be xê\b", "đáy dải dẫn"),
    (r"\be vê\b", "đỉnh dải hóa trị"),
    (r"\bvê đê\b", "vận tốc trôi"),
    (r"\bmuy en\b", "độ linh động electron"),
    (r"\bmuy pê\b", "độ linh động lỗ trống"),
    (r"\bđê en\b", "hệ số khuếch tán electron"),
    (r"\bđê pê\b", "hệ số khuếch tán lỗ trống"),
    (r"\bxích ma\b", "độ dẫn điện"),
    (r"\btau en không\b", "thời gian sống electron"),
    (r"\btau pê không\b", "thời gian sống lỗ trống"),
    (r"\bđen ta en\b", "nồng độ electron dư"),
    (r"\bđen ta pê\b", "nồng độ lỗ trống dư"),
]


def clean_plain_text(s: str) -> str:
    out = s
    for pat, repl in PLAIN_REPL:
        out = re.sub(pat, repl, out)
    out = re.sub(r"\s+", " ", out).strip()
    return out


def build_cue_texts(raw0: str):
    """Tách cue gốc (có ⟪...⟫, [[...]], {...|...}) thành (spoken_text, sub_text_no_formula)."""
    no_mark = re.sub(r"⟪[^⟫]*⟫", "", raw0)

    def repl_say(m):
        formula = m.group(1)
        old_say = m.group(2)
        if formula in TOKEN_MAP:
            return f" {TOKEN_MAP[formula][0]} "
        return f" {old_say} "

    say = re.sub(r"\{([^|}]*)\|([^}]*)\}", repl_say, no_mark)
    say = say.replace("[[", "").replace("]]", "")
    # Ngắt nghỉ nhịp nhàng quanh dấu câu công thức
    say = clean_plain_text(say)
    say = say.replace("hàm Fermi–Dirac hàm phân bố Fermi", "hàm Fermi–Dirac")
    say = re.sub(r"\s+([,.;:?!])", r"\1", say)
    say = re.sub(r"\s{2,}", " ", say).strip()

    def repl_sub(m):
        formula = m.group(1)
        if formula in TOKEN_MAP:
            val = TOKEN_MAP[formula][1]
            return f" {val} " if val else " "
        return " "

    sub = re.sub(r"\s*\{([^|}]*)\|[^}]*\}\s*", repl_sub, no_mark)
    sub = sub.replace("hàm Fermi–Dirac hàm Fermi", "hàm Fermi–Dirac")
    sub = re.sub(r"\s+([,.;:?!])", r"\1", sub)
    sub = re.sub(r":\s*([.?!]|$)", r"\1", sub)
    sub = re.sub(r"\s{2,}", " ", sub).strip()
    return say, sub


def parse_cues_from_html(html_path: str):
    txt = open(html_path, encoding="utf-8").read()
    m = re.search(r"const CUES_SRC=\[\];.*?(?=/\* ===)", txt, re.S)
    if not m:
        raise RuntimeError(f"Không tìm thấy CUES_SRC trong {html_path}")
    cues = re.findall(r"\['([a-z0-9_]+)','(.*?)'\]", m.group(0))
    return cues


def patch_html_subtitles(lesson: int):
    """Cập nhật dòng tách phụ đề `sub` trong buoi-{n}-video.html để ẩn công thức thô và thay bằng tên tiếng Việt."""
    html_path = os.path.join(ROOT, f"bai{lesson}-video", f"buoi-{lesson}-video.html")
    txt = open(html_path, encoding="utf-8").read()

    sub_map = {k: v[1] for k, v in TOKEN_MAP.items() if v[1]}
    sub_map_js = json.dumps(sub_map, ensure_ascii=False)

    # Tìm đúng dòng fms/sub gốc hoặc dòng đã patch trước đó
    old_line = "const fms=[];const sub=raw.replace(/\\{([^|}]*)\\|[^}]*\\}/g,(m,f)=>'\\u0001'+(fms.push(f)-1)+'\\u0002');"
    marker_start = "/*BD_SUB_CLEAN*/"
    new_line = (
        f"{marker_start}const _SM={sub_map_js};"
        "const fms=[];const sub=raw.replace(/\\s*\\{([^|}]*)\\|[^}]*\\}\\s*/g,(m,f)=>_SM[f]?(' '+_SM[f]+' '):' ')"
        ".replace(/hàm Fermi–Dirac hàm Fermi/g,'hàm Fermi–Dirac')"
        ".replace(/\\s+([,.;:?!])/g,'$1').replace(/:\\s*([.?!]|$)/g,'$1').replace(/\\s{2,}/g,' ').trim();"
    )

    if marker_start in txt:
        txt_new = re.sub(rf"{re.escape(marker_start)}.*?\.trim\(\);", lambda _: new_line, txt, count=1, flags=re.S)
    elif old_line in txt:
        txt_new = txt.replace(old_line, new_line, 1)
    else:
        raise RuntimeError(f"Không tìm thấy dòng sub cần sửa trong {html_path}")

    if txt_new != txt:
        with open(html_path, "w", encoding="utf-8") as f:
            f.write(txt_new)
        print(f"Patched subtitles in {html_path}", flush=True)
    else:
        print(f"Subtitles already up to date in {html_path}", flush=True)


def wav_duration(wav_path: str) -> float:
    with wave.open(wav_path, "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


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


def main():
    from vieneu import Vieneu

    # Kiểm tra trước: không bỏ sót khóa nào trong TOKEN_MAP
    missing = set()
    for n in TARGET_LESSONS:
        html_path = os.path.join(ROOT, f"bai{n}-video", f"buoi-{n}-video.html")
        for cid, raw in parse_cues_from_html(html_path):
            for formula, _ in re.findall(r"\{([^|}]*)\|([^}]*)\}", raw):
                if formula not in TOKEN_MAP:
                    missing.add((n, cid, formula))
    if missing:
        print("CẢNH BÁO — Chưa ánh xạ công thức:")
        for item in sorted(missing):
            print(" ", item)

    # Patch phụ đề cả 4 file HTML
    for n in TARGET_LESSONS:
        patch_html_subtitles(n)

    if "--dry-run" in sys.argv:
        for n in TARGET_LESSONS:
            html_path = os.path.join(ROOT, f"bai{n}-video", f"buoi-{n}-video.html")
            cues = parse_cues_from_html(html_path)
            print(f"\n=== DRY RUN BAI {n} ({len(cues)} cues) ===")
            for cid, raw in cues[:4]:
                say, sub = build_cue_texts(raw)
                print(f"  [{cid}] SAY: {say}")
                print(f"  [{cid}] SUB: {sub}")
        return

    v = None
    voice = None
    def ensure_tts():
        nonlocal v, voice
        if v is None:
            v = Vieneu()
            voice = v.get_preset_voice("Hải Đăng")

    only_missing = "--only-missing" in sys.argv
    for n in TARGET_LESSONS:
        lesson_dir = os.path.join(ROOT, f"bai{n}-video")
        html_path = os.path.join(lesson_dir, f"buoi-{n}-video.html")
        audio_dir = os.path.join(lesson_dir, "audio", f"b{n}")
        os.makedirs(audio_dir, exist_ok=True)

        old_durs = {}
        tj_path = os.path.join(audio_dir, "timings.json")
        if only_missing and os.path.exists(tj_path):
            try:
                old_data = json.load(open(tj_path, encoding="utf-8"))
                for item in old_data.get("cues", []):
                    old_durs[item["id"]] = float(item["dur"])
            except Exception:
                pass

        cues = parse_cues_from_html(html_path)
        print(f"\n=== GENERATING BAI {n}: {len(cues)} cues (only_missing={only_missing}) -> {audio_dir} ===", flush=True)

        timings = []
        cursor = 0.0
        gen_count = 0
        for idx, (cid, raw) in enumerate(cues, 1):
            wav_path = os.path.join(audio_dir, f"{cid}.wav")
            mp3_name = f"{cid}.mp3"
            mp3_path = os.path.join(audio_dir, mp3_name)

            if only_missing and cid in old_durs and os.path.exists(mp3_path) and os.path.getsize(mp3_path) > 1024:
                dur = round(old_durs[cid], 2)
            else:
                ensure_tts()
                say, _ = build_cue_texts(raw)
                audio = v.infer(text=say, voice=voice)
                v.save(audio, wav_path)
                prepend_silence(wav_path, 250)
                dur = round(wav_duration(wav_path), 2)
                wav_to_mp3(wav_path, mp3_path)
                gen_count += 1
                if gen_count % 10 == 0 or idx == len(cues):
                    print(f"  [B{n} {idx}/{len(cues)}] +{gen_count} new: {cid} dur={dur:.2f}s", flush=True)

            start = round(cursor, 2)
            end = round(start + dur, 2)
            timings.append({"id": cid, "file": mp3_name, "start": start, "end": end, "dur": dur})
            cursor = end + GAP_SEC

        data = {"total": round(cursor + 1.2, 2), "cues": timings}
        with open(os.path.join(audio_dir, "timings.json"), "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
        with open(os.path.join(audio_dir, "timings.js"), "w", encoding="utf-8") as f:
            f.write(f"window.B{n}_TIMINGS=" + json.dumps(data, ensure_ascii=False) + ";\n")
        print(f"DONE BAI {n}: {len(timings)} total cues ({gen_count} new), total={data['total']}s", flush=True)


if __name__ == "__main__":
    main()

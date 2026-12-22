#!/usr/bin/env python3
"""Thu lại 79 clip diễn giải công thức lý thuyết Tuần 2–15 bằng giọng Hải Đăng (thuần tiếng Việt, không dính câu nhắc phím)."""
import json
import os
import subprocess
import wave

import imageio_ffmpeg

BASE = os.path.dirname(os.path.abspath(__file__))
AUDIO_DIR = os.path.join(BASE, "audio")
DATA_AUDIO = os.path.join(BASE, "data-audio.js")
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()

SCRIPTS = {
    # Tuần 2
    "2.1|theory|1": "Công thức tỷ lệ có điều kiện này dùng khi bạn chỉ xét riêng một nhóm con. Lấy số phần tử ở ô giao của cả hai điều kiện, chia cho tổng số phần tử của nhóm điều kiện đứng sau dấu gạch dọc. Tuyệt đối không chia cho tổng toàn bộ bảng.",
    "2.1|theory|3": "Khi gộp hai nhóm lại, tỷ lệ chung không phải cộng hai tỷ lệ rồi chia đôi. Bạn lấy cỡ nhóm thứ nhất nhân tỷ lệ nhóm thứ nhất, cộng cỡ nhóm thứ hai nhân tỷ lệ nhóm thứ hai, rồi chia cho tổng cỡ hai nhóm.",
    "2.2|theory|0": "Trung bình mẫu dùng cho dữ liệu số: cộng tất cả các giá trị lại rồi chia cho số lượng quan sát. Nếu dữ liệu có ngoại lai mạnh, hãy so sánh thêm với trung vị là giá trị đứng chính giữa sau khi sắp xếp tăng dần.",
    "2.2|theory|1": "Tổng bình phương độ lệch đo mức độ dữ liệu tản ra quanh trung bình. Cách tính tay: lấy từng số trừ đi trung bình, bình phương kết quả lên để không bị triệt tiêu dấu âm dương, rồi cộng hết lại.",
    "2.2|theory|2": "Phương sai mẫu lấy tổng bình phương độ lệch chia cho số quan sát trừ một, nhớ đơn vị bị bình phương. Muốn quay về đơn vị gốc thì lấy căn bậc hai để được độ lệch chuẩn.",
    "2.3|theory|0": "Khoảng tứ phân vị đo độ rộng của năm mươi phần trăm dữ liệu ở giữa. Bạn sắp xếp dãy tăng dần, chia làm hai nửa, lấy trung vị mỗi nửa để ra tứ phân vị thứ nhất và thứ ba, rồi lấy số lớn trừ số nhỏ.",
    "2.3|theory|1": "Công thức hàng rào trên dùng để phát hiện ngoại lai phía cao. Lấy tứ phân vị thứ ba cộng thêm một phẩy năm lần khoảng tứ phân vị. Giá trị nào lớn hơn mốc này được coi là ngoại lai.",
    "2.3|theory|3": "Khi đề hỏi tìm giá trị nhỏ nhất để trung bình đạt mốc yêu cầu, đừng thử từng số. Hãy nhân mốc trung bình với tổng số phần tử để ra tổng cần đạt, rồi trừ đi tổng các số đã biết.",
    # Tuần 3
    "3.1|theory|0": "Khi biểu đồ cột bị cắt trục tung ở một mức đáy dương, chiều cao nhìn thấy của mỗi cột chỉ còn là giá trị thật trừ đi mức đáy đó.",
    "3.1|theory|1": "Chính vì cùng trừ đi mức đáy dương nên cột nhỏ bị mất phần trăm chiều cao nhiều hơn cột lớn, làm tỷ số nhìn thấy bị phóng đại hơn hẳn tỷ số thật.",
    "3.2|theory|1": "Tọa độ điểm trung bình của một nhóm gồm hai con số: trung bình biến trên trục hoành và trung bình biến trên trục tung, tính riêng trong nội bộ nhóm đó.",
    "3.3|theory|1": "Tỷ lệ có điều kiện trong từng ô phải lấy số sự kiện xảy ra trong chính ô đó chia cho tổng số quan sát của chính ô đó, đừng nhầm sang tổng toàn bộ vùng hay toàn bộ bảng.",
    # Tuần 4
    "4.1|theory|0": "Để dựng đường hồi quy bằng tay, đầu tiên tính hai tổng: tổng bình phương độ lệch của hoành độ và tổng tích độ lệch giữa hoành độ với tung độ quanh giá trị trung bình của chúng.",
    "4.1|theory|1": "Hệ số góc bằng tổng tích độ lệch chia cho tổng bình phương độ lệch của hoành độ. Sau đó tìm hệ số chặn bằng cách lấy trung bình tung độ trừ đi tích hệ số góc với trung bình hoành độ. Đường thẳng luôn đi qua điểm trung bình.",
    "4.1|theory|2": "Phần dư tại mỗi điểm là sai lệch theo phương thẳng đứng, lấy giá trị thật trừ giá trị dự đoán trên đường thẳng. Bình phương tất cả phần dư rồi cộng lại sẽ được tổng bình phương phần dư.",
    "4.2|theory|1": "Khi ghép hai nhóm vào cùng một mô hình bằng biến chỉ báo bằng không hoặc một, hệ số của biến chỉ báo chính là khoảng cách song song theo chiều dọc giữa hai đường thẳng.",
    "4.2|theory|2": "Ba phương trình chuẩn này dùng để tìm các hệ số hồi quy tối ưu: tổng phần dư bằng không, tổng tích hoành độ với phần dư bằng không, và tổng phần dư của riêng nhóm được đánh dấu một cũng bằng không.",
    "4.3|theory|0": "Hệ số tương quan tuyến tính đo độ chặt của xu hướng đường thẳng, luôn nằm giữa trừ một và cộng một. Cách tính là lấy tổng tích độ lệch chia cho căn bậc hai của tích hai tổng bình phương độ lệch.",
    # Tuần 5
    "5.1|theory|0": "Quy tắc cộng dùng để tính xác suất có ít nhất một trong hai biến cố xảy ra. Cộng hai xác suất riêng lại rồi nhớ trừ đi phần giao để không bị đếm hai lần.",
    "5.1|theory|2": "Hai biến cố độc lập khi việc xảy ra biến cố này không làm thay đổi xác suất của biến cố kia. Để kiểm tra bằng số, chỉ cần xem xác suất giao có đúng bằng tích hai xác suất riêng hay không.",
    "5.2|theory|0": "Quy tắc nhân dùng trên cây xác suất: xác suất đi hết một nhánh gồm hai lượt bằng xác suất ở lượt đầu nhân với xác suất có điều kiện ở lượt sau.",
    "5.2|theory|3": "Khi tính xác suất có điều kiện, chỉ giữ lại đúng các nhánh thỏa mãn điều kiện đã biết làm mẫu số, còn tử số là nhánh thỏa mãn đồng thời cả hai.",
    "5.3|theory|0": "Công thức xác suất toàn phần dùng khi một kết quả có thể đến từ nhiều nguyên nhân khác nhau. Lấy xác suất mỗi nguyên nhân nhân xác suất ra kết quả từ nguyên nhân đó, rồi cộng hết lại.",
    "5.3|theory|1": "Công thức Bayes dùng để suy ngược lại nguyên nhân khi đã biết kết quả xảy ra. Tử số là đóng góp của nguyên nhân cần tìm, mẫu số là tổng đóng góp từ tất cả các nguyên nhân.",
    # Tuần 6
    "6.1|theory|0": "Hàm phân phối tích lũy tại một mốc được tính bằng cách cộng dồn tất cả xác suất từ giá trị nhỏ nhất cho đến đúng mốc đó.",
    "6.1|theory|1": "Muốn lấy ngược lại xác suất tại đúng một giá trị rời rạc, chỉ cần lấy giá trị tích lũy tại mốc đó trừ đi giá trị tích lũy ngay trước nó.",
    "6.1|theory|3": "Khi đã biết biến rời rạc không vượt quá một giới hạn, ta bỏ hết các giá trị bên ngoài và chia xác suất của giá trị đang hỏi cho tổng xác suất của phần còn lại.",
    "6.2|theory|0": "Phân phối nhị thức dùng khi có số lượt thử cố định, độc lập và xác suất thành công không đổi. Tính bằng tổ hợp nhân lũy thừa xác suất thành công và lũy thừa xác suất thất bại.",
    "6.2|theory|1": "Phân phối siêu bội dùng khi rút không hoàn lại từ một lô hữu hạn. Tử số là tích số cách chọn trong nhóm đặc biệt và nhóm còn lại; mẫu số là tổng số cách chọn từ cả lô.",
    "6.2|theory|2": "Phân phối Poisson dùng để đếm số sự kiện trong một khoảng thời gian hoặc không gian. Nhớ quy đổi tham số trung bình đúng theo độ dài khoảng quan sát trước khi thay vào công thức.",
    "6.2|theory|3": "Khi đề hỏi xác suất có ít nhất một lần xảy ra, luôn dùng biến cố bù: lấy một trừ đi xác suất không xảy ra lần nào cho nhanh và đỡ sai.",
    "6.3|theory|1": "Với biến Poisson đã có điều kiện như biết có ít nhất một hay ít nhất hai sự kiện, phải chia xác suất tại giá trị đang hỏi cho xác suất của đúng điều kiện đã biết đó.",
    # Tuần 7
    "7.1|theory|0": "Điều kiện chuẩn hóa của hàm mật độ là toàn bộ diện tích nằm dưới đường cong phải đúng bằng một. Thường dùng công thức này để tìm hằng số chưa biết.",
    "7.1|theory|1": "Hàm phân phối tích lũy là diện tích tính từ âm vô cùng tới mốc đang xét. Nhờ đó xác suất rơi vào một khoảng chỉ cần lấy hiệu giá trị tích lũy ở đầu phải trừ đầu trái.",
    "7.1|theory|2": "Kỳ vọng biến liên tục là tích phân của giá trị nhân mật độ. Phương sai lấy trung bình của bình phương trừ đi bình phương của kỳ vọng.",
    "7.2|theory|0": "Với phân phối đều trên một đoạn, xác suất rơi vào đoạn con chính là độ dài đoạn con chia cho tổng độ dài đoạn gốc.",
    "7.2|theory|1": "Để tính xác suất của phân phối chuẩn, bước đầu luôn là chuẩn hóa: lấy giá trị trừ đi trung bình rồi chia cho độ lệch chuẩn để đưa về chuẩn tắc.",
    "7.2|theory|2": "Xác suất trong một đoạn là hiệu hai giá trị hàm tích lũy chuẩn tắc. Xác suất đuôi phải bằng một trừ giá trị tích lũy tại mốc đó.",
    "7.3|theory|0": "Khi lấy trung bình của nhiều phép đo độc lập cùng phân phối, kỳ vọng vẫn giữ nguyên nhưng phương sai giảm đi đúng bằng số lượng phép đo.",
    "7.3|theory|1": "Bất đẳng thức Chebyshev cho cận trên của xác suất trung bình mẫu lệch xa kỳ vọng. Lấy phương sai một phép đo chia cho tích cỡ mẫu với bình phương độ lệch cho phép.",
    "7.3|theory|3": "Theo định lý giới hạn trung tâm, khi cỡ mẫu đủ lớn ta chuẩn hóa trung bình mẫu bằng sai số chuẩn, tức là độ lệch chuẩn chia căn bậc hai cỡ mẫu.",
    # Tuần 8
    "8.1|theory|1": "Khi tính xác suất thực nghiệm có điều kiện từ bảng tần số, mẫu số chỉ là số ngày thỏa mãn điều kiện đã cho, không phải toàn bộ bảng.",
    "8.2|theory|1": "Xác suất thật sự mang tình trạng khi có kết quả dương tính bằng số ca dương thật chia cho tổng số ca dương thật cộng dương giả. Khi tỷ lệ bệnh nền thấp, con số này thường thấp hơn bạn nghĩ.",
    "8.2|theory|2": "Tỷ lệ dương tính giả trong những người nhận kết quả dương bằng một trừ giá trị tiên đoán dương, khác với tỷ lệ dương giả tính riêng trên người khỏe.",
    "8.3|theory|0": "Với bài lợi nhuận, lập bảng các mức lãi lỗ và xác suất tương ứng. Kỳ vọng là tổng tích giá trị với xác suất; phương sai là tổng bình phương độ lệch nhân xác suất.",
    "8.3|theory|1": "Khi bán nhiều máy độc lập giống nhau, cả kỳ vọng và phương sai tổng lợi nhuận đều nhân lên đúng bằng số lượng máy.",
    # Tuần 9
    "9.1|theory|0": "Vì chưa biết phương sai tổng thể nên ta tính phương sai mẫu bằng cách chia tổng bình phương độ lệch cho cỡ mẫu trừ một.",
    "9.1|theory|1": "Khoảng tin cậy cho trung bình lấy trung bình mẫu cộng trừ giá trị tới hạn tê nhân sai số chuẩn. Nhớ dùng bậc tự do bằng cỡ mẫu trừ một.",
    "9.2|theory|0": "Trước khi dùng xấp xỉ chuẩn cho tỷ lệ, phải kiểm tra cả số trường hợp thành công lẫn số trường hợp thất bại trong mẫu đều lớn hơn hoặc bằng mười.",
    "9.2|theory|1": "Khoảng tin cậy cho tỷ lệ lấy tỷ lệ mẫu cộng trừ giá trị tới hạn z nhân căn bậc hai của tích tỷ lệ mẫu với phần bù chia cỡ mẫu.",
    "9.2|theory|2": "Khi tìm cỡ mẫu tối thiểu cho một biên sai số cho trước, nhớ luôn làm tròn lên số nguyên để bảo đảm biên sai số thực tế không vượt mức yêu cầu.",
    "9.3|theory|0": "Sai số chuẩn chỉ phụ thuộc tỷ lệ mẫu và cỡ mẫu. Biên sai số bằng giá trị tới hạn nhân sai số chuẩn nên phụ thuộc thêm cả mức tin cậy.",
    # Tuần 10
    "10.1|theory|1": "Vì mỗi mẫu bootstrap rút có hoàn lại từ các vị trí của mẫu gốc, tổng số dãy có thứ tự bằng cỡ mẫu lũy thừa chính nó. Hai vị trí trùng giá trị vẫn phải đếm riêng.",
    "10.3|theory|1": "Giá trị p một phía là xác suất ra kết quả cực đoan ít nhất như quan sát theo hướng đã đặt trước dưới giả thuyết không. Kiểm định hai phía nhân đôi phần đuôi nhỏ hơn.",
    # Tuần 11
    "11.1|theory|1": "Thống kê kiểm định tê đo xem trung bình mẫu cách mốc giả thuyết bao nhiêu sai số chuẩn. Lấy hiệu trung bình trừ mốc giả thuyết, chia cho độ lệch chuẩn mẫu chia căn bậc hai cỡ mẫu.",
    "11.2|theory|0": "Điều kiện xấp xỉ chuẩn cho kiểm định một tỷ lệ luôn phải nhân cỡ mẫu với tỷ lệ ở giả thuyết không, không dùng tỷ lệ mẫu.",
    "11.2|theory|1": "Điểm bẫy kinh điển: mẫu số của thống kê kiểm định z phải dùng sai số chuẩn tính từ tỷ lệ giả thuyết không, không phải tỷ lệ mẫu.",
    "11.2|theory|2": "Muốn tìm số thành công nhỏ nhất để bác bỏ giả thuyết không, giải bất phương trình để đưa số thành công sang một bên rồi lấy số nguyên đầu tiên lớn hơn mốc.",
    "11.3|theory|2": "Lực kiểm định bằng một trừ xác suất sai lầm loại hai, chính là khả năng phát hiện đúng lỗi khi lỗi thật sự tồn tại.",
    "11.3|theory|3": "Tổng tổn thất kỳ vọng bằng số ca báo động giả nhân chi phí báo giả, cộng với số ca bỏ sót nhân chi phí bỏ sót.",
    # Tuần 12
    "12.1|theory|1": "Tác động cá thể là hiệu giữa kết quả tiềm năng khi được xử lý và khi không được xử lý. Tác động trung bình chung luôn là trung bình có trọng số của nhóm điều trị và nhóm đối chứng.",
    # Tuần 13
    "13.2|theory|2": "Khi chuẩn hóa theo tuổi, nhân tỷ lệ khỏi của từng tầng tuổi với cùng một bộ trọng số chuẩn rồi cộng lại để so sánh công bằng hai phương pháp.",
    "13.3|theory|2": "Trong thí nghiệm phân khối, tính chênh lệch tác động riêng từng khối trước, sau đó lấy trung bình có trọng số theo tỷ trọng của quần thể đích.",
    "13.4|theory|0": "Trong thử nghiệm A B, chênh lệch tuyệt đối tính bằng hiệu hai tỷ lệ theo điểm phần trăm, còn mức tăng tương đối chia thêm cho tỷ lệ nhóm gốc.",
    "13.4|theory|1": "Vì giả thuyết không giả sử hai tỷ lệ bằng nhau, ta gộp chung tử số và mẫu số hai nhóm để ra tỷ lệ gộp, rồi dùng nó tính sai số chuẩn gộp.",
    "13.4|theory|2": "Thống kê z hai tỷ lệ lấy hiệu hai tỷ lệ mẫu chia cho sai số chuẩn gộp vừa tính.",
    "13.5|theory|2": "Tỷ số nguy cơ chia nguy cơ mắc bệnh ở nhóm phơi nhiễm cho nhóm không phơi nhiễm. Tỷ số odds dùng tích chéo hai đường chéo chính chia phụ trong bảng hai nhân hai.",
    # Tuần 14
    "14.1|theory|0": "Từ bảng tần số, cỡ mẫu phải là tổng cột tần số chứ không phải số hàng bảng. Hệ số tương quan Pearson lấy tổng tích độ lệch chia căn tích hai tổng bình phương độ lệch.",
    "14.1|theory|1": "Sau khi có các tổng độ lệch, tìm hệ số góc bằng cách chia tổng tích cho tổng bình phương hoành độ, rồi suy ra hệ số chặn từ hai giá trị trung bình.",
    "14.1|theory|2": "Kiểm định tương quan tổng thể dùng thống kê tê với bậc tự do là cỡ mẫu trừ hai, tính từ hệ số tương quan và cỡ mẫu.",
    "14.2|theory|0": "Tổng bình phương phần dư cộng bình phương sai lệch của mô hình so với thực tế. Tổng bình phương toàn phần cộng bình phương sai lệch của thực tế so với trung bình.",
    "14.2|theory|1": "Hệ số xác định bằng một trừ tỷ số phần dư trên toàn phần, cho biết mô hình giải thích được bao nhiêu phần trăm biến thiên so với đoán bằng trung bình.",
    "14.3|theory|0": "Sai số chuẩn phần dư lấy căn bậc hai của tổng bình phương phần dư chia cho cỡ mẫu trừ hai, giữ nguyên đơn vị gốc của biến kết quả.",
    # Tuần 15
    "15.1|theory|2": "Khi biết sai số dự đoán trung bình và số quan sát ngoài mẫu, lấy số quan sát nhân bình phương sai số đó để khôi phục tổng bình phương sai số.",
    "15.2|theory|0": "Trong hồi quy logistic, biểu thức tuyến tính biểu diễn log odds. Lấy hàm mũ lên sẽ thu được odds.",
    "15.2|theory|1": "Hàm sigmoid chuyển đổi log odds về xác suất nằm chặt giữa không và một, bằng một chia cho một cộng e mũ trừ log odds.",
    "15.2|theory|3": "Muốn xác suất đạt ít nhất không phẩy bảy lăm thì odds phải ít nhất bằng ba, tức là log odds phải lớn hơn hoặc bằng logarit tự nhiên của ba.",
    "15.3|theory|1": "Tỷ lệ sai cộng cả dương giả lẫn âm giả chia tổng mẫu. Precision là tỷ lệ đoán đúng trong các dự đoán dương, còn Recall là tỷ lệ phát hiện đúng trong các ca dương thật.",
    "15.3|theory|2": "Tổng tổn thất bằng số dương tính giả nhân chi phí báo giả, cộng số âm tính giả nhân chi phí bỏ sót.",
}


def main():
    from vieneu import Vieneu

    os.makedirs(AUDIO_DIR, exist_ok=True)
    raw = open(DATA_AUDIO, "r", encoding="utf-8").read()
    mapping = json.loads(raw[raw.index("{") : raw.rindex("}") + 1])

    v = Vieneu()
    voice = v.get_preset_voice("Hải Đăng")

    for i, (uid, text) in enumerate(SCRIPTS.items(), 1):
        base_name = uid.replace("|", "_").replace(".", "-")
        wav_path = os.path.join(AUDIO_DIR, base_name + ".wav")
        mp3_path = os.path.join(AUDIO_DIR, base_name + ".mp3")
        audio = v.infer(text=text, voice=voice)
        v.save(audio, wav_path)
        with wave.open(wav_path, "rb") as wf:
            params = wf.getparams()
            frames = wf.readframes(wf.getnframes())
        pad = int(params.framerate * 250 / 1000) * params.sampwidth * params.nchannels
        with wave.open(wav_path, "wb") as wf:
            wf.setparams(params)
            wf.writeframes(b"\x00" * pad + frames)
        subprocess.run(
            [FFMPEG, "-y", "-loglevel", "error", "-i", wav_path, "-ac", "1", "-ar", "24000", "-b:a", "64k", mp3_path],
            check=True,
        )
        os.remove(wav_path)
        mapping[uid] = "audio/" + base_name + ".mp3"
        if i % 10 == 0 or i == len(SCRIPTS):
            with open(DATA_AUDIO, "w", encoding="utf-8") as f:
                f.write("// Map giọng đọc VieNeu TTS (Hải Đăng, MP3 64kbps mono) theo uid của từng bước.\n")
                f.write("window.XSTK_AUDIO = " + json.dumps(mapping, ensure_ascii=False, indent=2) + ";\n")
            print(f"[{i}/{len(SCRIPTS)}] updated {base_name}.mp3", flush=True)

    print("ALL 79 FORMULA EXPLANATIONS (W2-W15) DONE!", flush=True)


if __name__ == "__main__":
    main()

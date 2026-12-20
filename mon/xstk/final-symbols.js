// ID trên thanh điều hướng là tuần.vị_trí. Luyện tiếp trong cùng dạng, từ e quay về a.
window.XSTK_SYMBOLS = new Map();
for (const { week, topic, lessonWeek, source, items } of window.XSTK_PORTAL) {
  const first = (topic - 1) * 5 + 1;
  items.forEach((_, index) => {
    const part = 'abcde'[index];
    const hint = part === 'e'
      ? 'Đọc mã trên giấy, không cần chạy Python.'
      : `Xem bài tập gốc trong problem_set_${lessonWeek.padStart(2, '0')}.pdf.`;
    window.XSTK_SYMBOLS.set(`${week}.${first + index}`, [{
      name: source,
      text: `Đối chiếu dạng ${week}.${topic}, ý ${part} trong giới hạn MAT1052. ${hint}`,
      practice: `${week}.${first + (index + 1) % items.length}`
    }]);
  });
}

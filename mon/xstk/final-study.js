// Bộ lọc Pandas và Python dùng chung các câu trong danh sách ôn tập.
window.XSTK_FINAL = window.XSTK_PORTAL.flatMap(group => {
  const { week, topic, title, lessonWeek, section, items } = group;
  const lesson = {
    id: lessonWeek, section,
    label: `Tuần ${lessonWeek} · Mục ${section} · ${title}`
  };
  return items.map(([question, value, ...steps], index) => {
    const part = 'abcde'[index];
    const code = part === 'e';
    const choices = Array.isArray(value) ? value : null;
    return {
      week, exercise: `Dạng ${week}.${topic}${part} · ${title}`,
      question, choices, answer: choices ? choices[0] : value, steps, lesson,
      code, priority: part === 'b' || part === 'c',
      pandas: code && /\b(df\.|pd\.|t\.loc)/.test(question),
      ...window.XSTK_GUIDES(group, part, choices)
    };
  });
});

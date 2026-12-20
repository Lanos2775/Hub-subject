// Công thức dùng chung trong một dạng, trừ những ý chỉ đếm số lượt đo.
window.XSTK_GUIDES = (group, part, choices) => {
  const countOnly = group.week === 1 && group.topic === 1 && 'abe'.includes(part);
  const formula = countOnly ? String.raw`N=\sum_i n_i` : group.formula;
  const legend = countOnly ? 'nᵢ đếm lượt đo của pin i. N là tổng số lượt.' : group.legend;
  let principle = countOnly ? 'Mỗi lượt đo được nhận diện trong phạm vi một pin.' : legend;
  if (part === 'e') {
    principle = 'Xác định dữ liệu đầu vào và đọc các phép toán theo thứ tự thực hiện.';
  }
  if (!formula) return { principle };
  const machine = choices
    ? 'Đọc dữ kiện và đối chiếu công thức bằng tay.'
    : 'MENU 1 → Tính toán · Có thể giữ phân số khi tính tay.';
  return { principle, formula, legend, machine };
};

// Bảng tính cho các ví dụ số nhỏ trong bài giảng và các bài tập tuần 4.
function bezoutRows(a, b) {
  const rows = [{ r: a, x: 1, y: 0 }, { r: b, x: 0, y: 1 }];
  while (rows.at(-1).r) {
    const u = rows.at(-2), v = rows.at(-1);
    const q = Math.floor(u.r / v.r);
    rows.push({ q, r: u.r - q * v.r, x: u.x - q * v.x, y: u.y - q * v.y });
  }
  return rows;
}

function bezoutTable(a, b) {
  const rows = bezoutRows(a, b);
  const last = rows.at(-2);
  const inverse = ((last.y % a) + a) % a;
  const signed = n => n < 0 ? '(' + n + ')' : String(n);
  const body = rows.map(({ r, x, y, q }, i) =>
    `<tr${r === last.r && i === rows.length - 2 ? ' class="trr-gcd"' : ''}>
      <td>${i}</td><td>${q ?? '—'}</td><td>${r}</td><td>${x}</td><td>${y}</td>
      <td>${a} × ${signed(x)} + ${b} × ${signed(y)} = ${r}</td></tr>`).join('');
  return `<div class="trr-calc">
    <b>rᵢ = a·xᵢ + b·yᵢ với a = ${a}, b = ${b}</b>
    <div class="trr-scroll" tabindex="0"><table><thead><tr><th>i</th><th>qᵢ</th><th>rᵢ</th><th>xᵢ</th><th>yᵢ</th><th>Kiểm tra a·xᵢ + b·yᵢ</th></tr></thead><tbody>${body}</tbody></table></div>
    Dòng i = ${rows.length - 2} là dòng cuối có số dư khác 0.
    Ta có ${last.r} = ${a} × ${signed(last.x)} + ${b} × ${signed(last.y)}.
    ${last.r === 1 ? `Lấy hai vế modulo ${a}, hạng chứa ${a} mất đi.
      Hệ số của ${b} là yᵢ = ${last.y}. Vậy nghịch đảo của ${b} modulo ${a} là <b>${inverse}</b>${last.y < 0 ? ' vì ' + last.y + ' + ' + a + ' = ' + inverse : ''}.
      Kiểm tra được ${b} × ${inverse} = ${(b * inverse - 1) / a} × ${a} + 1.`
      : `Ước chung lớn nhất là ${last.r}, nên ${b} không có nghịch đảo modulo ${a}.`}
    <details><summary>Vì sao có các cột này?</summary>
      Hai dòng đầu viết a = a·1 + b·0 và b = a·0 + b·1.
      Từ i = 2, lấy phần nguyên của rᵢ₋₂ / rᵢ₋₁ làm thương qᵢ.
      Với từng cột r, x, y, lấy số cách hai dòng trừ qᵢ lần số ngay phía trên.
      Làm cùng một phép trừ ở cả ba cột giữ nguyên đẳng thức rᵢ = a·xᵢ + b·yᵢ.
      <br>Dòng 2 có q₂ = ${rows[2].q}, r₂ = ${a} − ${rows[2].q} × ${b} = ${rows[2].r},
      x₂ = 1 − ${rows[2].q} × 0 = 1 và y₂ = 0 − ${rows[2].q} × 1 = ${rows[2].y}.
    </details></div>`;
}

function powerTable(base, exponent, modulus) {
  const bits = exponent.toString(2).split('').reverse();
  let x = 1, power = base % modulus;
  const body = bits.map((bit, i) => {
    const prev = x, before = power;
    if (bit === '1') x = x * power % modulus;
    power = power * power % modulus;
    return `<tr><td>${i}</td><td>${bit}</td><td>${before}</td>
      <td>${bit === '1' ? prev + ' × ' + before + ' → ' + x : 'Giữ ' + x}</td>
      <td>${before}² → ${power}</td></tr>`;
  }).join('');
  return `<details class="trr-calc"><summary>${base}<sup>${exponent}</sup> mod ${modulus} = ${x} · Xem bảng từng bit</summary>
    Viết ${exponent} = (${exponent.toString(2)})₂. Đọc từ phải sang trái. Khởi tạo x = 1, power = ${base % modulus}.
    Nếu aᵢ = 1 thì nhân x với power. Sau đó bình phương power cho lượt sau. Mỗi mũi tên chỉ kết quả lấy dư cho ${modulus}.
    <div class="trr-scroll" tabindex="0"><table><thead><tr><th>i</th><th>aᵢ</th><th>power</th><th>x sau bước i</th><th>power kế</th></tr></thead><tbody>${body}</tbody></table></div>
    Đọc cột x ở dòng cuối được <b>${x}</b>.</details>`;
}

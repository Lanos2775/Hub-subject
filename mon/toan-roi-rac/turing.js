// Mỗi luật (s, x, s′, x′, d) dùng số thứ tự của trạng thái.
const turingRules = {
  pair: [[0,0,0,0,'R'],[0,1,1,1,'R'],[0,'B',3,'B','R'],[1,0,0,0,'R'],[1,1,2,0,'L'],[1,'B',3,'B','R'],[2,1,3,0,'R']],
  odd: [[0,0,0,0,'R'],[0,1,1,0,'R'],[0,'B',2,'B','R'],[1,0,1,0,'R'],[1,1,0,1,'R'],[1,'B',2,'B','R']],
  first: [[0,0,0,0,'R'],[0,1,1,1,'R'],[0,'B',2,'B','R'],[1,0,1,0,'R'],[1,1,1,0,'R'],[1,'B',2,'B','R']],
  even: [[0,0,0,0,'R'],[0,1,1,1,'R'],[1,0,1,0,'R'],[1,1,0,1,'R'],[0,'B',2,'B','R']],
  subtract: [[0,1,1,'B','R'],[1,'B',4,1,'R'],[1,1,2,'B','R'],[2,'B',4,1,'R'],[2,1,3,'B','R'],[3,'B',4,1,'R'],[3,1,4,1,'R']],
  restore: [[0,1,1,0,'R'],[1,1,1,1,'R'],[1,0,2,0,'R'],[2,0,3,1,'L'],[2,1,2,1,'R'],[3,1,3,1,'L'],[3,0,4,0,'L'],[4,1,4,1,'L'],[4,0,0,1,'R']],
  zero: [[0,1,0,1,'R'],[0,0,1,1,'R'],[0,'B',1,'B','R']],
  suffix: [[0,0,1,0,'R'],[0,1,0,1,'R'],[1,0,1,0,'R'],[1,1,0,1,'R'],[1,'B',2,'B','R']],
  second: [[0,0,1,0,'R'],[0,1,1,1,'R'],[1,0,2,0,'R'],[1,1,3,1,'R'],[2,0,2,0,'R'],[0,'B',2,0,'R'],[1,'B',2,0,'R']],
  match: [[0,0,1,'M','R'],[1,0,1,0,'R'],[1,1,1,1,'R'],[1,'M',2,'M','L'],[1,'B',2,'B','L'],[2,1,3,'M','L'],
          [3,1,3,1,'L'],[3,0,4,0,'L'],[3,'M',5,'M','R'],[4,0,4,0,'L'],[4,'M',0,'M','R'],[5,'M',6,'M','R']],
  sum: [[0,1,1,'B','R'],[1,'*',3,'B','R'],[1,1,2,'B','R'],[2,1,2,1,'R'],[2,'*',3,1,'R']]
};
const turingFinal = { even: 2, suffix: 2, second: 3, match: 6 };

function tapeTrace(kind, input) {
  const cells = [...input];
  const frames = [];
  let head = 0, state = 0;
  // Các ví dụ cố định chỉ di chuyển bên phải biên trái của xâu.
  for (;;) {
    const read = cells[head] ?? 'B';
    const rule = turingRules[kind].find(([s,x]) => s === state && String(x) === read);
    frames.push({ cells: [...cells], head, state, read, rule });
    if (!rule) return frames;
    cells[head] = String(rule[3]);
    state = rule[2];
    head += rule[4] === 'R' ? 1 : -1;
  }
}

customElements.define('trr-tape', class extends HTMLElement {
  connectedCallback() {
    if (this.childElementCount) return;
    const { kind, input } = this.dataset;
    const frames = tapeTrace(kind, input);
    const last = frames.length - 1;
    const stateName = n => 's' + '₀₁₂₃₄₅₆'[n];
    this.innerHTML = `
      <div class="tm-paper" role="img"></div>
      <div class="tm-info" aria-live="polite" aria-atomic="true"></div>
      <div class="tm-nav">
        <button type="button">Đầu</button><button type="button">Trước</button>
        <strong></strong>
        <button type="button">Tiếp</button><button type="button">Cuối</button>
      </div>`;
    const paper = this.querySelector('.tm-paper');
    const info = this.querySelector('.tm-info');
    const [start, back, next, end] = this.querySelectorAll('button');
    let index = 0;
    const count = this.querySelector('strong');
    function render(i) {
      count.textContent = i + ' / ' + last;
      index = i;
      const { cells, head, state, read, rule } = frames[i];
      const s = stateName(state);
      const tape = cells.join('').replace(/^B+|B+$/g, '') || 'λ';
      paper.replaceChildren();
      paper.setAttribute('aria-label', `Băng ${tape}, ${s} đọc ${read} tại ô ${head}, đánh số từ 0`);
      for (let j = -3; j <= input.length + 2; j++) {
        const cell = document.createElement('span');
        cell.textContent = j === -3 || j === input.length + 2 ? '…' : cells[j] ?? 'B';
        if (j === head) cell.dataset.state = s;
        paper.append(cell);
      }
      let message;
      if (rule) {
        const [,,to,write,dir] = rule;
        message = `(${s}, ${read}, ${stateName(to)}, ${write}, ${dir}) · Ghi ${write}, sang ${dir === 'R' ? 'phải' : 'trái'}`;
      } else {
        const result = kind in turingFinal ? (state === turingFinal[kind] ? 'Chấp nhận' : 'Từ chối') : 'Dừng';
        message = `${result} tại ${s} · Băng còn ${tape}`;
      }
      info.textContent = (i ? '' : 'Vị trí bắt đầu · ') + message;
      start.disabled = back.disabled = !i;
      next.disabled = end.disabled = i === last;
    }
    start.onclick = () => render(0);
    back.onclick = () => render(index - 1);
    next.onclick = () => render(index + 1);
    end.onclick = () => render(last);
    render(0);
  }
});

function turingExample(kind, input) {
  const example = document.createElement('trr-tape');
  Object.assign(example.dataset, { kind, input });
  return example;
}

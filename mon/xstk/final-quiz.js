(() => {
  const bank = window.XSTK_FINAL;
  const byId = id => document.getElementById(id);
  function shuffle(items) {
    const list = items.slice();
    for (let i = list.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [list[i], list[j]] = [list[j], list[i]];
    }
    return list;
  }

  function parseAnswer(raw) {
    const match = raw.trim().replaceAll(',', '.').replaceAll('−', '-')
      .match(/^([+-]?(?:\d+(?:\.\d*)?|\.\d+))(?:\s*\/\s*(\d+(?:\.\d*)?|\.\d+))?\s*(%)?$/);
    if (!match) return NaN;
    return Number(match[1]) / Number(match[2] ?? 1) / (match[3] ? 100 : 1);
  }

  function postVbar(state) {
    if (window.parent !== window) {
      try { window.parent.postMessage({ hubVbar: state }, '*'); } catch {}
    }
  }

  function jumpToLesson(lesson) {
    if (!lesson?.id) return;
    if (dialog.open) dialog.close();
    byId('lesson-picker')?.remove();
    if (typeof window.loadLesson === 'function') window.loadLesson(String(lesson.id));
    if (typeof window.renderLS === 'function') window.renderLS(String(lesson.id));
    const scrollTarget = () => {
      const root = byId('app-content');
      if (!root) return;
      const needle = (lesson.heading || '').replace(/\s+/g, ' ').trim().toLowerCase();
      const heads = [...root.querySelectorAll('h2, h3')];
      const match = lesson.section
        ? heads.find(el => el.tagName === 'H2' && el.textContent.trim().startsWith(lesson.section + '.'))
        : needle && heads.find(el => el.textContent.replace(/\s+/g, ' ').trim().toLowerCase().includes(needle));
      const target = match ? (match.tagName === 'H2' ? (match.closest('.card, section') || match) : match) : root;
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
      const flashEl = match || target;
      flashEl.classList.remove('fq-jump-flash');
      void flashEl.offsetWidth;
      flashEl.classList.add('fq-jump-flash');
      setTimeout(() => flashEl.classList.remove('fq-jump-flash'), 2400);
    };
    requestAnimationFrame(() => requestAnimationFrame(() => {
      scrollTarget();
      const root = byId('app-content');
      if (window.MathJax?.typesetPromise && root) {
        MathJax.typesetPromise([root]).then(() => requestAnimationFrame(scrollTarget)).catch(() => {});
      }
    }));
  }

  const dialog = byId('final-quiz');
  const body = byId('final-body');
  const page = byId('fq-page');
  const rail = byId('fq-rail');
  const tabs = byId('fq-tabs');
  const kind = byId('final-kind');
  const filter = byId('fq-filter');
  const storageKey = 'xstk-final-portal-47-v1';
  // Saved progress drives the score and filters. Only this attempt may reveal answers.
  const submitted = new Set();
  let answers = {};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) answers = saved;
  } catch {}
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(answers)); } catch {}
  }

  const weeks = [...new Set(bank.map(q => q.week))];
  const questions = new Map();
  let mode = 'list'; // 'list' (Bài 0) | 'popup' (phím M giống THHT)
  let topic = 'all';
  let selectedWeek = null;
  let currentId = null;
  let popupId = null;
  const topics = {
    all: q => !q.extra,
    focus: q => q.week >= 9 && q.week <= 11,
    priority: q => q.priority,
    code: q => q.code && !q.extra,
    extra: q => q.pandas
  };
  const inTopic = q => topics[topic] ? topics[topic](q) : !q.extra && q.week === +topic;
  const matchesKind = q => !kind.value || kind.value === (q.choices ? 'choice' : 'number');
  const inGroup = q => inTopic(q) && matchesKind(q) && (!selectedWeek || q.week === selectedWeek);
  const mainIds = [];
  function syncRailVisibility() {
    const visibleWeeks = new Set();
    for (const q of questions.values()) {
      // Keep other weeks accessible in the rail while reading one week.
      const inRail = topics[topic] ? inTopic(q) : !q.extra;
      q.jump.hidden = mode === 'popup' ? !!q.extra : !inRail || !matchesKind(q);
      if (!q.jump.hidden) visibleWeeks.add(q.week);
    }
    for (const label of rail.querySelectorAll('small')) {
      label.hidden = !visibleWeeks.has(Number(label.dataset.week));
    }
  }

  function syncRailButton(id) {
    const q = questions.get(id);
    if (!q) return;
    const result = answers[id];
    const status = !result ? '' : result.correct ? 'ok' : 'bad';
    q.jump.className = status + (id === currentId ? (status ? ' cur' : 'cur') : '');
    q.jump.title = 'Câu ' + id + (q.priority ? ' · Trọng tâm dự kiến' : '') + (result ? result.correct ? ' · Đúng' : ' · Sai' : '');
  }

  function setCurrent(id) {
    const prev = currentId;
    currentId = id;
    if (prev && prev !== id) syncRailButton(prev);
    if (id) syncRailButton(id);
  }

  function updateScore() {
    let total = 0, done = 0, right = 0;
    for (const [id, q] of questions) {
      if (!inGroup(q)) continue;
      total++;
      if (answers[id]) done++;
      if (answers[id]?.correct) right++;
    }
    byId('fq-score').textContent = right + ' đúng · ' + done + '/' + total;
  }

  function applyFilters(resetScroll = true) {
    dialog.dataset.mode = mode;
    syncRailVisibility();
    if (mode === 'popup') {
      if (!popupId || !questions.has(popupId)) {
        popupId = mainIds.find(id => !answers[id]) || mainIds[0];
      }
      const activeQ = questions.get(popupId);
      const targetWeek = activeQ.week;
      for (const q of questions.values()) {
        q.card.hidden = q.extra || q.week !== targetWeek;
      }
      byId('fq-empty').hidden = true;
      setCurrent(popupId);
      activeQ.jump.scrollIntoView({ block: 'nearest' });
      updateScore();
      if (resetScroll) {
        if (popupId.endsWith('.1')) page.scrollTop = 0;
        else activeQ.card.scrollIntoView({ block: 'start' });
      }
      return;
    }
    tabs.querySelector('[value="selected-week"]')?.remove();
    if (selectedWeek && topics[topic]) {
      const label = tabs.querySelector('[value="' + topic + '"]').textContent;
      tabs.add(new Option(label + ' · Tuần ' + selectedWeek, 'selected-week', false, true));
    } else {
      tabs.value = topic;
    }
    let count = 0;
    for (const [id, q] of questions) {
      q.card.hidden = !inGroup(q) || (filter.ariaPressed === 'true' && answers[id]?.correct);
      if (!q.card.hidden) count++;
    }
    byId('fq-empty').hidden = !!count;
    updateScore();
    if (resetScroll) page.scrollTop = 0;
  }

  // Keep the original card and any unsubmitted input in the DOM.
  const trail = [];
  const back = byId('fq-back');
  function updateBack() {
    back.hidden = !trail.length;
    back.textContent = trail.length ? '← Quay lại câu ' + trail.at(-1).id : '';
  }
  function practice(id, target, button) {
    const q = questions.get(target);
    trail.push({ id, button, topic, selectedWeek, kind: kind.value, filter: filter.ariaPressed,
      popupId, scroll: page.scrollTop, railScroll: rail.scrollTop });
    updateBack();
    if (mode === 'popup') popupId = target;
    else {
      topic = String(q.week);
      kind.value = '';
      filter.ariaPressed = 'false';
    }
    q.jump.click();
    setCurrent(target);
    q.jump.scrollIntoView({ block: 'nearest' });
    q.card.focus({ preventScroll: true });
  }
  function restore(previous) {
    topic = previous.topic;
    selectedWeek = previous.selectedWeek;
    kind.value = previous.kind;
    filter.ariaPressed = previous.filter;
    popupId = mode === 'popup' ? previous.id : previous.popupId;
    updateBack();
    applyFilters(false);
    setCurrent(previous.id);
    page.scrollTop = previous.scroll;
    rail.scrollTop = previous.railScroll;
    previous.button.focus({ preventScroll: true });
  }
  back.onclick = () => restore(trail.pop());

  // Match complete expressions before individual symbols. Keep the original
  // answer strings intact for grading and restoring previously saved choices.
  const inlineMath = new Map(String.raw`
Σ(xᵢ − x̄)²/(n − 1)  \frac{\displaystyle\sum_{i=1}^n(x_i-\bar x)^2}{n-1}
Σᵢ xᵢ  \sum_{i=1}^n x_i
∑|xᵢ − c|  \sum_{i=1}^n|x_i-c|
Σ(xᵢ−c)²  \sum_{i=1}^n(x_i-c)^2
∑ eᵢ  \sum_{i=1}^n e_i
Σeᵢ²  \sum_{i=1}^n e_i^2
Σeᵢ  \sum_{i=1}^n e_i
∑ xᵢeᵢ  \sum_{i=1}^n x_i e_i
Σxᵢeᵢ  \sum_{i=1}^n x_i e_i
∑ Wᵢeᵢ  \sum_{i=1}^n W_i e_i
∑ P(Y = y)  \sum_y P(Y=y)
Σ k·P(X = k)  \sum_k k\cdot P(X=k)
Σ(Oᵢ − Eᵢ)²/Eᵢ  \sum_i\frac{(O_i-E_i)^2}{E_i}
Σ(O − E)²/E  \sum_i\frac{(O_i-E_i)^2}{E_i}
Σ(Oᵢⱼ − Eᵢⱼ)²/Eᵢⱼ  \sum_{i,j}\frac{(O_{ij}-E_{ij})^2}{E_{ij}}
(Oᵢⱼ − Eᵢⱼ)²/Eᵢⱼ  \frac{(O_{ij}-E_{ij})^2}{E_{ij}}
(1/n)Σ|yᵢ − ŷᵢ|  \frac1n\sum_{i=1}^n|y_i-\hat y_i|
(x₁ + … + xₙ)/n  \frac{x_1+\cdots+x_n}{n}
đơn vị y / đơn vị x  \frac{\text{đơn vị }y}{\text{đơn vị }x}
số kết quả thuận lợi / tổng số kết quả  \frac{\text{số kết quả thuận lợi}}{\text{tổng số kết quả}}
độ dài phần giao / (b − a)  \frac{\text{độ dài phần giao}}{b-a}
tổng hàng × tổng cột / n  \frac{\text{tổng hàng}\times\text{tổng cột}}{n}
(tổng hàng i × tổng cột j)/n  \frac{\text{tổng hàng }i\times\text{tổng cột }j}{n}
z₁₋α/₂  z_{1-\frac{\alpha}{2}}
z₍₁₊C₎/₂  z_{\frac{1+C}{2}}
z₁₋α  z_{1-\alpha}
∫₀¹  \int_0^1
∫ x f(x) dx  \int x f(x)\,dx
n(T ∩ C)/n(C)  \frac{n(T\cap C)}{n(C)}
P(A ∩ B)/P(B)  \frac{P(A\cap B)}{P(B)}
P(N | A)P(A)/P(N)  \frac{P(N\mid A)P(A)}{P(N)}
|A|/|Ω|  \frac{|A|}{|\Omega|}
n!/(k!(n − k)!)  \frac{n!}{k!(n-k)!}
n!/(n − k)!  \frac{n!}{(n-k)!}
e^(−λ)·λᵏ/k!  \frac{e^{-\lambda}\lambda^k}{k!}
e^(−t/μ)  e^{-\frac{t}{\mu}}
e^(−t/8)  e^{-\frac{t}{8}}
e^(bⱼΔx)  e^{b_j\Delta x}
e^bⱼ  e^{b_j}
1/(1 + e^−0,4)  \frac{1}{1+e^{-0{,}4}}
1/(1 + e^−η)  \frac{1}{1+e^{-\eta}}
√(RSS/(n − p − 1))  \sqrt{\frac{RSS}{n-p-1}}
[RSS/(n − p − 1)] / [TSS/(n − 1)]  \frac{\frac{RSS}{n-p-1}}{\frac{TSS}{n-1}}
√(s₁²/n₁ + s₂²/n₂)  \sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}
[(n₁ − 1)s₁² + (n₂ − 1)s₂²]/(n₁ + n₂ − 2)  \frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}
√(0,2625 × 0,7375 × (1/200 + 1/600))  \sqrt{0{,}2625\times0{,}7375\left(\frac1{200}+\frac1{600}\right)}
√(1/10+1/15)  \sqrt{\frac1{10}+\frac1{15}}
√(p(1 − p)/n)  \sqrt{\frac{p(1-p)}n}
√Var(X)  \sqrt{\mathrm{Var}(X)}
√VIF  \sqrt{\mathrm{VIF}}
√s²  \sqrt{s^2}
d̄/(sd/√12)  \frac{\bar d}{\frac{s_d}{\sqrt{12}}}
3/√(2,5/5)  \frac3{\sqrt{\frac{2{,}5}5}}
r√(n − 2)/√(1 − r²)  \frac{r\sqrt{n-2}}{\sqrt{1-r^2}}
Sₓᵧ/√(SₓₓSᵧᵧ)  \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}
Sxy/Sxx  \frac{S_{xy}}{S_{xx}}
z*²p₀(1 − p₀)/E²  \frac{(z^*)^2p_0(1-p_0)}{E^2}
z*σ/E  \frac{z^*\sigma}{E}
E√n/t*  \frac{E\sqrt n}{t^*}
2z*σ/√n  \frac{2z^*\sigma}{\sqrt n}
z*σ/√n  \frac{z^*\sigma}{\sqrt n}
z*s/√n  \frac{z^*s}{\sqrt n}
t*s/√n  \frac{t^*s}{\sqrt n}
p̂(1 − p̂)/n  \frac{\hat p(1-\hat p)}n
(p̂B − p̂A)/p̂A  \frac{\hat p_B-\hat p_A}{\hat p_A}
cov(X′,Y)/(sX′ sY)  \frac{\mathrm{cov}(X',Y)}{s_{X'}s_Y}
Var(X̄ₙ)/0,2²  \frac{\mathrm{Var}(\bar X_n)}{0{,}2^2}
Var(Z)/ε²  \frac{\mathrm{Var}(Z)}{\epsilon^2}
[m² − (m − 1)²]/36  \frac{m^2-(m-1)^2}{36}
7p/[4(1−p)]  \frac{7p}{4(1-p)}
(1 × 1/3)/(3/4)  \frac{1\times\frac13}{\frac34}
(1 + 1/2 + 3/4)/3  \frac{1+\frac12+\frac34}{3}
4/(1/4+1/8)  \frac4{\frac14+\frac18}
(1/n)/0,04  \frac{\frac1n}{0{,}04}
(tổng hàng × tổng cột)/100  \frac{\text{tổng hàng}\times\text{tổng cột}}{100}
2/(19/3)  \frac{2}{\frac{19}3}
cov(X,Y)/10  \frac{\mathrm{cov}(X,Y)}{10}
b₁/SE(b₁)  \frac{b_1}{\mathrm{SE}(b_1)}
1/b(y|x)  \frac1{b(y\mid x)}
exp(−1,5)/exp(−1)  \frac{\exp(-1{,}5)}{\exp(-1)}
ln(0,05)/ln(0,8)  \frac{\ln(0{,}05)}{\ln(0{,}8)}
pB/pA  \frac{p_B}{p_A}
sX/10  \frac{s_X}{10}
sₓ/sᵧ  \frac{s_x}{s_y}
sᵧ/sₓ  \frac{s_y}{s_x}
nₖ/n  \frac{n_k}n
K*/5  \frac{K^*}5
RSS_D/36  \frac{RSS_D}{36}
2x³/3  \frac{2x^3}3
1,96² × 0,25 / 0,04²  \frac{1{,}96^2\times0{,}25}{0{,}04^2}
3,8416 × 0,25 / 0,0016  \frac{3{,}8416\times0{,}25}{0{,}0016}
1,96² × 0,2 × 0,8 / 0,03²  \frac{1{,}96^2\times0{,}2\times0{,}8}{0{,}03^2}
0,6 × 0,4 / 5  \frac{0{,}6\times0{,}4}5
8 × 7 × 6 / 3!  \frac{8\times7\times6}{3!}
−t/10  -\frac{t}{10}
z*√(p̂(1 − p̂)/n)  z^*\sqrt{\frac{\hat p(1-\hat p)}n}
S_A/3  \frac{S_A}3
b/a  \frac ba
e^b  e^b
χ²₁₋α,df  \chi^2_{1-\alpha,\mathrm{df}}
z₀,₉₇₅  z_{0{,}975}
z₀,₉₅  z_{0{,}95}
p̂_pool  \hat p_{\mathrm{pool}}
s_p²  s_p^2
s_d²  s_d^2
s_d  s_d
p̂₁  \hat p_1
p̂₂  \hat p_2
p̂*  \hat p^*
X̄ₙ  \bar X_n
X̄₁₀₀  \bar X_{100}
ŷ₀  \hat y_0
ŷ₁  \hat y_1
ŷᵢ  \hat y_i
ȳ₁  \bar y_1
ȳ₀  \bar y_0
x̄_A  \bar x_A
x̄_B  \bar x_B
S_A  S_A
T_obs  T_{\mathrm{obs}}
t_obs  t_{\mathrm{obs}}
RSS_D  RSS_D
c_FN  c_{FN}
c_FP  c_{FP}
Δ_can thiệp  \Delta_{\text{can thiệp}}
Δ_đối chứng  \Delta_{\text{đối chứng}}
(1/4)⁸  \left(\frac14\right)^8
(3/4)¹²  \left(\frac34\right)^{12}
(5/6)⁴  \left(\frac56\right)^4
(4/5)⁵  \left(\frac45\right)^5
C(n,k)·pᵏ(1 − p)ⁿ⁻ᵏ  \binom nk p^k(1-p)^{n-k}
tₙ₋₁  t_{n-1}
t*₂₀; 0,025  t^*_{20;\,0{,}025}
t*₂₅; 0,025  t^*_{25;\,0{,}025}
B̂  \hat B
e⁻λ  e^{-\lambda}
sₚ²  s_p^2
sₚ  s_p
Đ₁  \mathrm{Đ}_1
Đ₂  \mathrm{Đ}_2
Sxx  S_{xx}
Sxy  S_{xy}
Syy  S_{yy}
x̄  \bar x
X̄  \bar X
ȳ  \bar y
d̄  \bar d
p̂  \hat p
θ̂  \hat\theta
ŷ  \hat y
`.trim().split('\n').map(line => line.split('  ')));

  const literal = [...inlineMath.keys()].sort((a,b) => b.length-a.length)
    .map(key => key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const number = String.raw`\d+(?:[.,]\d+)*`;
  const atom = `(?:${number}|RSS|TSS|SE|TP|TN|2TP|2PR|odds|[sσλnpαXKmcx])(?:[₀₁₂₃²³¹!]+)?`;
  const group = String.raw`\([0-9.,+×− /a-zA-Z_μ₀₁₂₃²]+\)²?`;
  const ratio = `(?:${group}|${atom})/√?(?:${group}|${atom}|[abBN])`;
  const token = new RegExp([
    literal, `(?<![\\p{L}])${ratio}(?![\\p{L}])`, `√(?:${group}|${atom})`, `e\\^${number}`,
    `(?:${number}|e)[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+`,
    '[a-zA-Zα-ωΔθχ][₀-₉ᵢⱼₖₙₓᵧ]+[²³]?', '[a-zA-Zα-ωΔθχ][²³]', '[zt]\\*'
  ].join('|'), 'gu');

  function asTex(value) {
    if (inlineMath.has(value)) return inlineMath.get(value);
    if (value.startsWith('√')) return '\\sqrt{' + asTex(value.slice(1)) + '}';
    // A slash inside parentheses belongs to the nested fraction.
    let depth = 0, slash = -1;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === '(') depth++;
      if (value[i] === ')') depth--;
      if (value[i] === '/' && !depth) {
        slash = i;
        break;
      }
    }
    if (slash > 0) return '\\frac{' + asTex(value.slice(0,slash)) + '}{' + asTex(value.slice(slash+1)) + '}';
    if (value.startsWith('(') && value.endsWith(')')) return asTex(value.slice(1, -1));
    return value.replace(/^e\^(.+)$/, 'e^{$1}').replaceAll(',', '{,}')
      .replace(/[₀-₉ᵢⱼₖₙₓᵧ]+/gu, sub => '_{' + sub.normalize('NFKC') + '}')
      .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+/gu, sup => '^{' + sup.normalize('NFKC') + '}')
      .replaceAll('*', '^*');
  }

  function writePlainMath(node, text) {
    let start = 0;
    for (const match of text.matchAll(token)) {
      const part = match[0];
      if (part === '0/1' || part === '1/0') continue;
      const inline = document.createElement('span');
      inline.className = 'fq-inline';
      temml.render('\\displaystyle ' + asTex(part), inline, { throwOnError: false });
      node.append(text.slice(start, match.index), inline);
      start = match.index + part.length;
    }
    node.append(text.slice(start));
  }

  function writeMathText(node, text) {
    text = String(text ?? '').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
    node.replaceChildren();
    if (!text.includes('$')) {
      writePlainMath(node, text);
      return;
    }
    const parts = text.split(/\$([^$]+)\$/g);
    parts.forEach((part, idx) => {
      if (!part) return;
      if (idx % 2 === 1) {
        const inline = document.createElement('span');
        inline.className = 'fq-inline';
        temml.render(part, inline, { throwOnError: false });
        node.append(inline);
      } else {
        writePlainMath(node, part);
      }
    });
  }

  function renderFormula(rule, formula) {
    for (const tex of formula.split(';')) {
      const line = document.createElement('div');
      temml.render(tex, line, { displayMode: true, throwOnError: false });
      rule.append(line);
    }
  }

  function renderQuestion(id) {
    const { card, choices, answer, exercise, hint, principle, lesson, steps, question, priority, formula, legend, machine } = questions.get(id);
    const result = submitted.has(id) ? answers[id] : null;
    const status = !result ? '' : result.correct ? 'ok' : 'bad';
    syncRailButton(id);
    const options = choices;
    const fields = options ? options.map((option, i) => {
      const mark = !result ? '' : option === answer ? 'ok' : option === result.value ? 'bad' : '';
      return `<button type="button" class="${mark}" ${result ? 'disabled' : ''}></button>`;
    }).join('') : `<input aria-label="Đáp số câu ${id}" placeholder="Nhập đáp số" autocomplete="off" inputmode="decimal" ${result ? 'disabled' : ''}>
      ${result ? '' : '<button type="button" class="fq-primary">Kiểm tra</button><small>Số, phân số hoặc %. Làm tròn đến 4 chữ số thập phân nếu cần.</small>'}`;
    const display = choices ? answer : answer.toLocaleString('vi-VN', {maximumFractionDigits:4, useGrouping:false});
    const feedback = result ? `<div class="fq-feedback" role="status" tabindex="-1"><b class="${status}">${result.correct ? '✓ Đúng' : '✗ Chưa đúng'}</b> · Đáp án <b></b></div>` : '';
    const refBtn = lesson
      ? `<button type="button" class="fq-lesson-link" data-jump-lesson>📖 Xem bài học: ${lesson.label} →</button>`
      : '';
    const notes = window.XSTK_SYMBOLS?.get(id);
    const richEx = window.XSTK_EXPLANATIONS?.get(id);
    const exPrinciple = richEx?.principle || principle;
    const exSteps = richEx?.steps || steps;
    const notesOpen = !result && card.querySelector('.fq-notes')?.open;
    const keepOpen = !result && card.querySelector('.fq-formula')?.open;
    const label = typeof exercise === 'number' || /^\d/.test(exercise) ? 'Bài ' + exercise : exercise;
    card.innerHTML = `
      <div class="fq-caption"><b>${id}</b> ${label}
        ${priority ? '<span class="fq-tag" title="Ý b hoặc c trong bộ luyện tập">Trọng tâm</span>' : ''}
        <button type="button" class="fq-reset" title="Làm lại câu ${id}" aria-label="Làm lại câu ${id}">↻</button></div>
      <div class="fq-stem"></div>
      <div class="${choices ? 'fq-options' : 'fq-number'}" data-controls>
        ${fields}
        ${feedback}
      </div>
      <div class="fq-error" role="alert"></div>
      ${formula ? `<details class="fq-formula" ${keepOpen ? 'open' : ''}>
        <summary>Công thức <span>· Casio fx-580VN X</span></summary>
        <div class="fq-rule"></div>
        <p class="fq-notation"><strong>Chú thích</strong> <span></span></p>
        <div class="fq-casio">
          <strong>Casio</strong> <span></span>
        </div>
      </details>` : ''}
      ${notes?.length ? `<details class="fq-notes" ${notesOpen ? 'open' : ''}>
        <summary>Ghi chú ký hiệu</summary>
      </details>` : ''}
      ${result ? `<details class="fq-ex">
        <summary>Giải thích</summary>
        <div class="fq-principle"></div>
        <ol>${exSteps.map(() => '<li></li>').join('')}</ol>
        ${refBtn}
      </details>` : ''}`;
    const writePrompt = questions.get(id).code ? ((node, value) => node.textContent = value) : writeMathText;
    writePrompt(card.querySelector('.fq-stem'), question);
    card.querySelectorAll('.fq-options button').forEach((button, i) => {
      writePrompt(button, 'ABCD'[i] + '. ' + options[i]);
    });
    if (result) {
      writePrompt(card.querySelector('.fq-feedback b:last-child'), display);
      const solution = card.querySelector('.fq-ex');
      writeMathText(solution.querySelector('.fq-principle'), exPrinciple);
      solution.querySelectorAll('li').forEach((li, i) => {
        const step = exSteps[i];
        const [reason, equation] = Array.isArray(step) ? step : [step];
        writeMathText(li, reason);
        if (equation) {
          const rule = document.createElement('div');
          rule.className = 'fq-rule';
          renderFormula(rule, equation);
          li.append(rule);
        }
      });
    }
    if (formula) {
      const panel = card.querySelector('.fq-formula');
      const rule = panel.querySelector('.fq-rule');
      const typeset = () => {
        if (!panel.open || rule.childElementCount) return;
        renderFormula(rule, formula);
      };
      panel.addEventListener('toggle', typeset);
      typeset();
      writeMathText(panel.querySelector('.fq-notation span'), legend);
      writeMathText(panel.querySelector('.fq-casio span'), machine);
    }
    const notePanel = card.querySelector('.fq-notes');
    if (notePanel) {
      const showNotes = () => {
        if (!notePanel.open || notePanel.childElementCount > 1) return;
        const intro = document.createElement('section');
        intro.className = 'fq-purpose';
        const heading = document.createElement('strong');
        heading.textContent = hint.title;
        intro.append(heading);
        if (hint.lines) {
          const terms = document.createElement('dl');
          for (const [expression, meaning] of hint.lines) {
            const term = document.createElement('dt');
            const code = document.createElement('code');
            code.textContent = expression;
            term.append(code);
            const definition = document.createElement('dd');
            definition.textContent = meaning;
            terms.append(term, definition);
          }
          intro.append(terms);
        } else {
          const purpose = document.createElement('p');
          writeMathText(purpose, hint.text);
          intro.append(purpose);
        }
        notePanel.append(intro);
        for (const note of notes) {
          const item = document.createElement('div');
          if (note.tex) {
            const symbol = document.createElement('span');
            temml.render(note.tex, symbol, { throwOnError: false });
            item.append(symbol);
          }
          const title = document.createElement('strong');
          title.textContent = note.name;
          const explanation = document.createElement('p');
          writeMathText(explanation, note.text);
          item.append(title, explanation);
          for (const formula of note.formulas || []) {
            const rule = document.createElement('div');
            rule.className = 'fq-rule';
            renderFormula(rule, formula);
            item.append(rule);
          }
          const target = note.lesson || lesson;
          if (target) {
            const link = document.createElement('button');
            link.type = 'button';
            link.className = 'fq-lesson-link';
            writeMathText(link, target.label + ' →');
            link.onclick = () => jumpToLesson(target);
            item.append(link);
          }
          if (note.practice) {
            const exercise = document.createElement('button');
            exercise.type = 'button';
            exercise.className = 'fq-practice';
            const targetWeek = note.practice.split('.')[0];
            exercise.textContent = targetWeek !== id.split('.')[0]
              ? `Luyện câu ${note.practice} · Tuần ${targetWeek} →`
              : `Luyện câu ${note.practice} →`;
            exercise.title = questions.get(note.practice).question;
            exercise.onclick = () => practice(id, note.practice, exercise);
            item.append(exercise);
          }
          notePanel.append(item);
        }
      };
      notePanel.addEventListener('toggle', showNotes);
      showNotes();
    }
    const jumpLessonBtn = card.querySelector('[data-jump-lesson]');
    if (jumpLessonBtn && lesson) jumpLessonBtn.onclick = () => jumpToLesson(lesson);
    const controls = card.querySelector('[data-controls]');
    const input = controls.querySelector('input');
    const errEl = card.querySelector('.fq-error');
    if (input && result) input.value = result.value;
    card.querySelector('.fq-reset').onclick = () => {
      submitted.delete(id);
      delete answers[id];
      save();
      renderQuestion(id);
      updateScore();
      card.querySelector('[data-controls] input, [data-controls] button')?.focus({preventScroll:true});
    };
    if (result) return;
    function grade(value, correct) {
      submitted.add(id);
      answers[id] = {value, correct};
      save();
      renderQuestion(id);
      updateScore();
      card.querySelector('.fq-feedback')?.focus({preventScroll:true});
    }
    if (options) {
      controls.querySelectorAll('button').forEach((button, i) => {
        button.onclick = () => grade(options[i], options[i] === answer);
      });
    } else {
      const submitNumeric = () => {
        const value = parseAnswer(input.value);
        if (!Number.isFinite(value)) {
          input.classList.add('fq-invalid');
          errEl.textContent = 'Nhập số, phần trăm hoặc phân số có mẫu khác 0.';
          input.focus();
          return;
        }
        grade(input.value, Math.abs(value - answer) <= 0.00005 + 1e-12);
      };
      input.oninput = () => {
        input.classList.remove('fq-invalid');
        errEl.textContent = '';
      };
      input.addEventListener('keydown', event => {
        if (event.key === 'Enter' && !event.isComposing) {
          event.preventDefault();
          submitNumeric();
        }
      });
      controls.querySelector('.fq-primary').onclick = submitNumeric;
    }
  }

  function setMenu(open) {
    rail.classList.toggle('open', open);
    byId('fq-menu').setAttribute('aria-expanded', open);
    byId('fq-pop-menu')?.setAttribute('aria-expanded', open);
  }
  function build() {
    tabs.innerHTML = `<option value="all">Ôn cuối kỳ</option>
      <option value="focus">Tuần 9–11 · Ưu tiên</option>
      <option value="priority">Trọng tâm dự kiến</option>
      <option value="code">Code · Python</option>
      <option value="extra">Ôn thêm · Pandas</option>`;
    rail.insertAdjacentHTML('afterbegin', '<div class="fq-legend" title="Luyện nhanh các ý b và c của mỗi dạng">* Trọng tâm</div>');
    for (const week of weeks) {
      const title = XSTK_LESSONS.find(l => l.id === String(week)).title.replace(/^Tuần \d+: /, '');
      tabs.insertAdjacentHTML('beforeend', `<option value="${week}">${week}. ${title}</option>`);
      rail.insertAdjacentHTML('beforeend', `<small data-week="${week}">Tuần ${week}</small>`);
      bank.filter(q => q.week === week).forEach((q, index) => {
        const id = week + '.' + (index + 1);
        const card = document.createElement('article');
        card.tabIndex = -1;
        body.append(card);
        const jump = document.createElement('button');
        jump.type = 'button';
        jump.textContent = index + 1;
        jump.setAttribute('aria-label', 'Câu ' + id + (q.priority ? ' · Trọng tâm' : ''));
        if (q.priority) {
          jump.dataset.priority = 'true';
          card.classList.add('fq-priority');
        }
        rail.append(jump);
        questions.set(id, {...q, choices: q.choices && shuffle(q.choices), card, jump});
        if (!q.extra) mainIds.push(id);
        renderQuestion(id);
        jump.onclick = () => {
          if (mode === 'popup') {
            popupId = id;
            setMenu(false);
            applyFilters(true);
            return;
          }
          setCurrent(id);
          selectedWeek = week;
          if (!q.extra && (topic === 'all' || !topics[topic])) topic = String(week);
          if (filter.ariaPressed === 'true' && answers[id]?.correct) {
            filter.ariaPressed = 'false';
          }
          applyFilters(false);
          setMenu(false);
          card.focus({preventScroll:true});
          jump.scrollIntoView({block:'nearest'});
          card.scrollIntoView({block:'start'});
        };
      });
    }
  }

  tabs.onchange = () => {
    selectedWeek = null;
    topic = tabs.value;
    rail.scrollTop = 0;
    applyFilters();
  };
  kind.onchange = applyFilters;
  filter.onclick = () => {
    filter.ariaPressed = String(filter.ariaPressed !== 'true');
    applyFilters();
  };
  byId('fq-clear').onclick = () => {
    if (!confirm('Xóa kết quả và câu đang nhập của toàn bộ quiz cuối kỳ?')) return;
    submitted.clear();
    answers = {};
    currentId = null;
    popupId = null;
    save();
    for (const id of questions.keys()) renderQuestion(id);
    applyFilters();
  };
  byId('fq-menu').onclick = () => setMenu(!rail.classList.contains('open'));
  byId('fq-pop-menu').onclick = () => setMenu(!rail.classList.contains('open'));
  page.addEventListener('click', () => setMenu(false));
  function openMode(targetMode) {
    mode = targetMode;
    if (byId('quiz-overlay')?.open) window.closeQuiz();
    if (!byId('video-modal-overlay').hidden) closeVideo();
    if (!questions.size) build();
    if (targetMode === 'popup') rail.scrollTop = 0;
    if (!dialog.open) {
      const previous = [...submitted];
      submitted.clear();
      for (const id of previous) renderQuestion(id);
      dialog.showModal();
    }
    applyFilters();
    postVbar('hide');
    byId(mode === 'popup' ? 'fq-pop-close' : 'final-close')?.focus();
  }
  function togglePopup() {
    if (dialog.open) return dialog.close();
    openMode('popup');
  }
  window.XstkFinalQuiz = {
    openList: () => openMode('list'),
    openPopup: () => openMode('popup'),
    close: () => { if (dialog.open) dialog.close(); },
  };
  dialog.addEventListener('close', () => {
    if (trail.length) {
      const [original] = trail.splice(0);
      restore(original);
    }
    setMenu(false);
    postVbar('show');
  });
  function openLinkedTopic() {
    const target = location.hash.match(/^#quiz-m-(focus|priority|code|extra|[1-9]|1[0-5])$/)?.[1];
    if (!target) return;
    selectedWeek = null;
    topic = target;
    kind.value = '';
    filter.ariaPressed = 'false';
    rail.scrollTop = 0;
    openMode('list');
  }
  window.addEventListener('hashchange', openLinkedTopic);
  openLinkedTopic();
  byId('tb-final').onclick = togglePopup;
  byId('pick-final').onclick = () => openMode('list');
  byId('final-close').onclick = () => dialog.close();
  byId('fq-pop-close').onclick = () => dialog.close();
  document.addEventListener('keydown', event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    const typing = !!event.target.closest?.('input,textarea,select,[contenteditable]');
    if (!typing && event.key.toLowerCase() === 'm') {
      event.preventDefault();
      if (!event.repeat) togglePopup();
      return;
    }
    if (!dialog.open || mode !== 'popup' || typing) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const idx = Math.max(0, mainIds.indexOf(popupId));
      popupId = mainIds[(idx + (event.key === 'ArrowRight' ? 1 : -1) + mainIds.length) % mainIds.length];
      applyFilters();
    } else if (/^[1-4]$/.test(event.key) && !event.repeat) {
      const q = questions.get(popupId);
      if (q?.choices && !submitted.has(popupId)) {
        event.preventDefault();
        q.card.querySelectorAll('[data-controls] button')[Number(event.key) - 1]?.click();
      }
    }
  });
})();

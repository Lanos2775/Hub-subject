/* quiz.js — giao diện quiz: trang "Bài 0", popup nhanh (phím M), thanh danh sách câu.
   Dữ liệu câu hỏi nằm ở quiz/quiz-data.js, giao diện ở quiz/quiz.css.
   Tiến độ làm bài lưu trong localStorage (khoá 'nhch5'). */
window.QZ = (() => {
    const isOpen = () => { const p = g('qzPop'); return !!p && p.classList.contains('open'); };
    let D, T, IMG, S = {}, tmp = {}, cur = 0, flt = false, pi = -1, inited = false, pageOn = false, sel = null;
    let exOn = true; try { exOn = localStorage.getItem('nhch5ex') !== '0'; } catch (e) {}
    const wide = () => window.matchMedia ? matchMedia('(min-width:1100px)').matches : true;
    const K = 'nhch5', g = id => document.getElementById(id);
    const lab = q => q.t + '.' + q.n, byId = id => D.find(x => x.id == id);
    const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch (e) {} };
    let mjObs = null;
    function typesetVisible(container) {
        if (!container) return;
        if (mjObs) { mjObs.disconnect(); mjObs = null; }
        const cards = [...container.querySelectorAll('.qz-q')];
        if (!cards.length) return;
        if (cards.length <= 4 || typeof IntersectionObserver === 'undefined') { typeset(cards); return; }
        mjObs = new IntersectionObserver(entries => {
            for (const ent of entries) {
                if (ent.isIntersecting) { mjObs?.unobserve(ent.target); typeset(ent.target); }
            }
        }, { rootMargin: '400px 0px' });
        cards.forEach(c => mjObs.observe(c));
    }
    function typeset(els) {
        if (window.MathJax && window.MathJax.typesetPromise) {
            const list = (Array.isArray(els) ? els : [els]).filter(Boolean);
            if (list.length) window.MathJax.typesetPromise(list).catch(() => {});
        }
    }
    function init() {
        if (inited) return; inited = true;
        const j = window.QUIZ_DATA;                     // quiz/quiz-data.js
        D = j.questions.map(x => ({ ...x, e: x.e.trim() })); T = j.topics; IMG = j.imgDir || 'quiz/img/';
        buildDom();
        try { S = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) {}
        clearWrongExcept(null);
    }
    function clearWrongExcept(keepId) {
        let changed = false;
        const cleared = [];
        for (const id of Object.keys(S)) {
            if (id !== keepId && S[id] && !S[id].ok) {
                const q = byId(id);
                const kept = q && q.k === 'multi' && Array.isArray(S[id].v)
                    ? S[id].v.filter(i => q.a.includes(i))
                    : [];
                delete S[id];
                if (kept.length) tmp[id] = kept;
                else delete tmp[id];
                cleared.push(id);
                changed = true;
            }
        }
        if (changed) {
            save();
            cleared.forEach(id => {
                const q = byId(id);
                if (!q) return;
                [['qz', false], ['qp', true]].forEach(([p, m]) => {
                    const e = g(p + id);
                    if (e) { e.outerHTML = art(q, m); typeset(g(p + id)); }
                });
                if (pageOn && wide() && sel == id) side(null);
            });
            railsUpd();
        }
    }
    function ctrl(q) {
        const s = S[q.id]; let h = '';
        if (q.k == 'mc' || q.k == 'yn') {
            const L = q.k == 'mc' ? Array.from({ length: q.c }, (_, i) => i + 1) : ['Có', 'Không'];
            L.forEach((x, i) => { const n = i + 1, c = s ? (n == q.a ? 'qok' : n == s.v ? 'qbad' : '') : ''; h += `<button class="qo ${c}" data-i="${n}" ${s ? 'disabled' : ''}>${x}</button>`; });
        } else if (q.k == 'multi') {
            q.l.forEach((x, i) => {
                let c = ''; if (s) { const A = q.a.includes(i), P = s.v.includes(i); c = A ? (P ? 'qok' : 'qmiss') : (P ? 'qbad' : ''); } else if ((tmp[q.id] || []).includes(i)) c = 'qon';
                h += `<button class="qo ${c}" data-i="${i}" ${s ? 'disabled' : ''}>${x}</button>`;
            });
            if (!s) h += `<button class="qgo" data-go>Kiểm tra</button>`;
        } else {
            h += `<input class="qnum" inputmode="decimal" placeholder="Nhập đáp số" value="${s ? s.v : ''}" ${s ? 'disabled' : ''}>`;
            if (!s) h += `<button class="qgo" data-go>Kiểm tra</button><span class="qnum-keys" aria-label="Chèn ký tự nhanh"><button type="button" data-qkey="-">−</button><button type="button" data-qkey="/">/</button><button type="button" data-qkey=",">,</button></span>`;
        }
        if (s && (q.k == 'num' || q.k == 'yn')) h += `<span class="qv ${s.ok ? 'qok' : 'qbad'}">${s.ok ? '✓ Đúng' : '✗ Đáp án: ' + q.d}</span>`;
        else if (s && q.k == 'multi') h += `<span class="qv ${s.ok ? 'qok' : 'qbad'}">${s.ok ? '✓ Đúng' : '✗ Sai'}</span>`;
        if (s) h += `<button class="qo qex ${exOn ? 'qon' : ''}" data-ex title="Bật/tắt giải thích">Giải thích</button>`;
        return h;
    }
    // Ảnh đề: có width/height để trình duyệt giữ chỗ trước khi ảnh tải (lazy-load không làm trang nhảy)
    const img = (u, q) => `<img src="${IMG}${u[0]}" ${u[2] ? `width="${u[1]}" height="${u[2]}" ` : ''}style="width:${u[1]}px" loading="lazy" decoding="async" alt="Câu ${lab(q)}">`;
    function art(q, mini) {
        const s = S[q.id];
        const tools = s ? '<button class="qrs" data-re title="Làm lại">↺</button>' : '';
        const inl = (mini || !wide()) && s && exOn;
        return `<article class="qz-q" id="${mini ? 'qp' : 'qz'}${q.id}" data-id="${q.id}"><div class="qh"><b>${lab(q)}</b><span>${tools}</span></div>${q.im.map(u => img(u, q)).join('')}<div class="qa">${ctrl(q)}</div>${inl ? `<div class="qzx qpx" id="qpx${q.id}">${q.e}</div>` : ''}</article>`;
    }
    function railHTML(L, act) {
        let h = '', gr = -1;
        L.forEach(q => {
            if (q.t != gr) { if (gr != -1) h += '</div>'; gr = q.t; h += `<div class="qrg">Chương ${gr}</div><div class="qr4">`; }
            const s = S[q.id];
            h += `<button class="qrb ${s ? (s.ok ? 'qok' : 'qbad') : ''}${q.id == act ? ' qcur' : ''}" data-r="${q.id}" title="Câu ${lab(q)}">${q.n}</button>`;
        });
        return h + '</div>';
    }
    function railsUpd() {
        const v = Object.values(S);
        if (pageOn) {
            const st = g('qzSt'); if (st) st.innerHTML = `<b>${v.filter(x => x.ok).length}</b>/${v.length} · ${D.length}`;
            g('qzRail').innerHTML = railHTML(D.filter(q => !cur || q.t == cur));
        }
        if (g('qzPop').classList.contains('open') && pi >= 0) g('qzpRail').innerHTML = railHTML(D, D[pi].id);
    }
    function afterChange(id) {
        const q = byId(id);
        [['qz', false], ['qp', true]].forEach(([p, m]) => {
            const e = g(p + id);
            if (e) {
                e.outerHTML = art(q, m);
                typeset(g(p + id));
            }
        });
        if (pageOn && wide()) { if (S[id]) { if (exOn) side(q); } else if (sel == id) side(null); }
        const x = g('qpx' + id);
        if (x && S[id]) {
            x.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            typeset(x);
        }
        railsUpd();
    }
    function side(q) {
        const el = g('qzSide'); if (!el) return;
        el.innerHTML = q ? `<h4><span>Câu ${lab(q)}</span><button type="button" class="qex-x" data-side-close title="Đóng giải thích" aria-label="Đóng giải thích">✕</button></h4>${q.e}` : '';
        sel = q ? q.id : null; el.scrollTop = 0;
        if (q) {
            const xBtn = el.querySelector('[data-side-close]');
            if (xBtn) xBtn.onclick = () => toggleEx(q);
            typeset(el);
        }
    }
    const parse = x => { x = x.trim().replace(',', '.'); if (/^-?\d+(\.\d+)?\/\d+(\.\d+)?$/.test(x)) { const [a, b] = x.split('/'); return a / b; } return x === '' ? NaN : Number(x); };
    function check(q, el) {
        let v, ok;
        if (q.k == 'multi') { v = tmp[q.id] || []; ok = v.length == q.a.length && q.a.every(i => v.includes(i)); }
        else { const inp = el.querySelector('.qnum'), r = parse(inp.value); if (isNaN(r)) return; v = inp.value; ok = Math.abs(r - q.a) <= (q.a % 1 ? 0.011 : 1e-9); }
        clearWrongExcept(q.id);
        S[q.id] = { v, ok }; save(); afterChange(q.id);
    }
    function toggleEx(q) {
        exOn = !exOn; try { localStorage.setItem('nhch5ex', exOn ? '1' : '0'); } catch (e) {}
        document.querySelectorAll('.qex').forEach(b => b.classList.toggle('qon', exOn));
        if (pageOn) { if (wide()) side(exOn && S[q.id] ? q : null); else pageRender(); }
        if (isOpen() && pi >= 0) popRender();
    }
    function act(e, mini) {
        const b = e.target.closest('button'); if (!b) return false;
        const a = b.closest('.qz-q'); if (!a) return false;
        const q = byId(a.dataset.id);
        if ('qkey' in b.dataset) {
            const inp = a.querySelector('.qnum');
            if (inp && !inp.disabled) {
                const start = inp.selectionStart ?? inp.value.length;
                const end = inp.selectionEnd ?? inp.value.length;
                const tok = b.dataset.qkey;
                inp.value = inp.value.slice(0, start) + tok + inp.value.slice(end);
                const pos = start + tok.length;
                try { inp.setSelectionRange(pos, pos); } catch (err) {}
                inp.focus();
            }
            return true;
        }
        if ('re' in b.dataset) { delete S[q.id]; delete tmp[q.id]; save(); afterChange(q.id); return true; }
        if ('ex' in b.dataset) { toggleEx(q); return true; }
        if ('go' in b.dataset) { check(q, a); return true; }
        if (b.dataset.i === undefined) return false;
        const i = +b.dataset.i;
        if (q.k == 'multi') { const t = tmp[q.id] = tmp[q.id] || [], p = t.indexOf(i); p < 0 ? t.push(i) : t.splice(p, 1); afterChange(q.id); }
        else { clearWrongExcept(q.id); S[q.id] = { v: i, ok: i == q.a }; save(); afterChange(q.id); }
        return true;
    }
    // ----- trang Bài 10
    function pageRender() {
        const L = D.filter(q => (!cur || q.t == cur) && (!flt || !(S[q.id] && S[q.id].ok)));
        g('qzList').innerHTML = L.length ? L.map(q => art(q)).join('') : '<div class="qz-empty">Không còn câu nào ✓</div>';
        g('qzTabs').innerHTML = [{ id: 0, name: 'Tất cả' }].concat(T).map(t => `<option value="${t.id}" ${t.id == cur ? "selected" : ""}>${t.id ? t.id + '. ' + t.name : t.name}</option>`).join('');
        g('qzFl').classList.toggle('on', flt); railsUpd();
        typesetVisible(g('qzList'));
    }
    function mount(c) {
        init(); pageOn = true; sel = null;
        c.innerHTML = '<div class="qz-bar"><button class="qtab" id="qzRt" title="Danh sách câu">☷</button><select id="qzTabs" class="qtab" aria-label="Chủ đề"></select><span class="qz-st" id="qzSt"></span><button class="qtab" id="qzFl" title="Chỉ hiện câu chưa làm / làm sai">Chưa đúng</button><button class="qtab" id="qzRs" title="Xoá kết quả">↺ Xoá</button></div><div class="qz-wrap"><div id="qzList" class="qz-list"></div><aside id="qzSide" class="qz-side qzx"></aside></div>';
        g('qzTabs').onchange = e => { clearWrongExcept(null); cur = +e.target.value; pageRender(); scrollTo(0, 0); };
        c.onpointerdown = e => { if (e.target.closest('[data-qkey]')) e.preventDefault(); };
        c.onclick = e => {
            const b = e.target.closest('button'); if (!b) return;
            if (b.id == 'qzFl') { flt = !flt; pageRender(); return; }
            if (b.id == 'qzRt') { g('qzRail').classList.toggle('open'); return; }
            if (b.id == 'qzRs') { if (confirm('Xoá toàn bộ kết quả?')) { S = {}; tmp = {}; save(); pageRender(); if (pi >= 0 && g('qzPop').classList.contains('open')) popRender(); } return; }
            act(e, false);
        };
        c.onkeydown = e => { if (e.key == 'Enter' && e.target.classList.contains('qnum')) { const a = e.target.closest('.qz-q'); check(byId(a.dataset.id), a); } };
        pageRender();
    }
    function unmount() { clearWrongExcept(null); pageOn = false; g('qzRail').classList.remove('open'); }
    function goto(id) {
        clearWrongExcept(id);
        g('qzRail').classList.remove('open');
        if (!g('qz' + id)) { flt = false; const q = byId(id); if (cur && q.t != cur) cur = 0; pageRender(); }
        g('qz' + id).scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // ----- popup rút gọn (phím M)
    function popRender() {
        const q = D[pi];
        clearWrongExcept(q ? q.id : null);
        g('qzpMain').innerHTML = art(q, true); g('qzpRail').innerHTML = railHTML(D, q.id);
        const pos = g('qzpPos'); if (pos) pos.textContent = `${pi + 1} / ${D.length}`;
        const c = g('qzpRail').querySelector('.qcur'); if (c) c.scrollIntoView({ block: 'nearest' });
        g('qzpMain').scrollTop = 0;
        typeset(g('qzpMain'));
    }
    function toggle(f) {
        const open = f === undefined ? !isOpen() : f;
        if (open) { init(); if (pi < 0) { pi = D.findIndex(q => !S[q.id]); if (pi < 0) pi = 0; } popRender(); }
        else { clearWrongExcept(null); }
        const p = g('qzPop'); if (!p) return;
        if (!open && p.contains(document.activeElement)) document.activeElement.blur();
        p.classList.toggle('open', open);
        p.setAttribute('aria-hidden', String(!open));
    }
    function key(e) {
        const q = D[pi];
        if (e.key == 'ArrowRight' || e.key == 'ArrowLeft') { pi = (pi + (e.key == 'ArrowRight' ? 1 : -1) + D.length) % D.length; popRender(); e.preventDefault(); return; }
        if (S[q.id]) return;
        if (/^[1-9]$/.test(e.key)) {
            const n = +e.key;
            if ((q.k == 'mc' && n <= q.c) || (q.k == 'yn' && n <= 2)) { clearWrongExcept(q.id); S[q.id] = { v: n, ok: n == q.a }; save(); afterChange(q.id); }
            else if (q.k == 'multi' && n <= q.l.length) { const t = tmp[q.id] = tmp[q.id] || [], p = t.indexOf(n - 1); p < 0 ? t.push(n - 1) : t.splice(p, 1); afterChange(q.id); }
        } else if (e.key == 'Enter' && q.k == 'multi') check(q, g('qp' + q.id));
    }
    // Popup (phím M) và thanh danh sách câu được tạo ở đây, nên tin-hieu.html không cần chứa markup quiz
    function buildDom() {
        document.body.insertAdjacentHTML('beforeend', `
<div id="qzPop" role="dialog" aria-modal="true" aria-label="Quiz trắc nghiệm" aria-hidden="true">
  <div class="qzp-box">
    <button type="button" class="qzp-close" id="qzpClose" aria-label="Đóng quiz (Esc)">✕</button>
    <div class="qzp-rail" id="qzpRail"></div>
    <div class="qzp-body">
      <div class="qzp-main" id="qzpMain"></div>
      <div class="qzp-thumb-bar" role="navigation" aria-label="Điều hướng nhanh">
        <button type="button" id="qzpPrev">← Trước</button>
        <button type="button" id="qzpRailBtn" title="Mở danh sách câu"><span id="qzpPos"></span></button>
        <button type="button" id="qzpFormula" title="Mở bảng tra công thức Fourier (H)">Σ Công thức</button>
        <button type="button" id="qzpNext" class="qzp-primary">Sau →</button>
      </div>
    </div>
  </div>
</div>
<div class="qz-rail" id="qzRail"></div>`);
        g('qzRail').onclick = e => { const b = e.target.closest('[data-r]'); if (b) goto(b.dataset.r); };
        g('qzPop').onpointerdown = e => { if (e.target.closest('[data-qkey]')) e.preventDefault(); };
        g('qzPop').onclick = e => {
            if (e.target === g('qzPop') || e.target.closest('#qzpClose')) { toggle(false); return; }
            if (e.target.closest('#qzpPrev')) { pi = (pi - 1 + D.length) % D.length; popRender(); return; }
            if (e.target.closest('#qzpNext')) { pi = (pi + 1) % D.length; popRender(); return; }
            if (e.target.closest('#qzpRailBtn')) { g('qzpRail').classList.toggle('open'); return; }
            if (e.target.closest('#qzpFormula')) { window.FORMULAS?.toggle(true); return; }
            const r = e.target.closest('[data-r]'); if (r) { pi = D.findIndex(q => q.id == r.dataset.r); g('qzpRail').classList.remove('open'); popRender(); return; }
            if (g('qzpRail').classList.contains('open') && !e.target.closest('#qzpRail')) g('qzpRail').classList.remove('open');
            act(e, true);
        };
        g('qzPop').onkeydown = e => { if (e.key == 'Enter' && e.target.classList.contains('qnum')) { const a = e.target.closest('.qz-q'); check(byId(a.dataset.id), a); } };

        // Vuốt trái/phải mượt để đổi câu trong popup M
        const main = g('qzpMain');
        let sx = 0, sy = 0, locked = null, cardEl = null;
        const inHScroll = el => {
            for (let n = el; n && n !== main; n = n.parentElement) {
                if (n.scrollWidth > n.clientWidth + 4) {
                    const ov = getComputedStyle(n).overflowX;
                    if (ov === 'auto' || ov === 'scroll') return true;
                }
            }
            return false;
        };
        const resetCard = () => {
            if (!cardEl) return;
            cardEl.style.transition = 'transform .18s ease, opacity .18s ease';
            cardEl.style.transform = '';
            cardEl.style.opacity = '';
            cardEl = null;
        };
        main.addEventListener('touchstart', e => {
            if (e.touches.length !== 1 || g('qzpRail').classList.contains('open')) return;
            if (e.target.closest?.('input,textarea,select,[contenteditable]')) return;
            const x = e.touches[0].clientX;
            if (x < 24 || x > window.innerWidth - 24) return;
            if (inHScroll(e.target)) return;
            sx = x; sy = e.touches[0].clientY; locked = null;
            cardEl = main.querySelector('.qz-q');
            if (cardEl) cardEl.style.transition = 'none';
        }, { passive: true });
        main.addEventListener('touchmove', e => {
            if (!sx || e.touches.length !== 1 || !cardEl) return;
            const dx = e.touches[0].clientX - sx;
            const dy = e.touches[0].clientY - sy;
            if (locked === null) {
                if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
                locked = Math.abs(dx) > Math.abs(dy) * 1.35 ? 'h' : 'v';
            }
            if (locked !== 'h') return;
            const shift = Math.max(-130, Math.min(130, dx * 0.65));
            cardEl.style.transform = `translateX(${shift}px)`;
            cardEl.style.opacity = String(Math.max(0.55, 1 - Math.abs(shift) / 340));
        }, { passive: true });
        main.addEventListener('touchend', e => {
            if (!sx || e.changedTouches.length !== 1) return;
            const dx = e.changedTouches[0].clientX - sx;
            const dy = e.changedTouches[0].clientY - sy;
            const wasH = locked === 'h';
            sx = 0; sy = 0; locked = null;
            if (wasH && Math.abs(dx) >= 54 && Math.abs(dx) > Math.abs(dy) * 1.35) {
                cardEl = null;
                pi = (pi + (dx < 0 ? 1 : -1) + D.length) % D.length;
                popRender();
            } else {
                resetCard();
            }
        }, { passive: true });
        main.addEventListener('touchcancel', () => { sx = 0; sy = 0; locked = null; resetCard(); }, { passive: true });
    }
    return { mount, unmount, toggle, isOpen, key };
})();
